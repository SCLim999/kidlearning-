-- Brain Island 脑力岛 — accounts, classes, results and reports (Phase 4).
-- Run once in the Supabase dashboard → SQL Editor (the same project as Momo; every object starts with bi_ so Momo is untouched),
-- then run seed.sql. Safe to run again: everything is "if not exists" / "or replace".
--
-- Who is who
--   parent  : signs in by email code; owns child profiles (nickname + avatar + age band only); sees only their own children.
--   teacher : signs in by email code; creates classes with a join code; sees only children whose parent joined that class.
--   admin   : set by hand (see SETUP.md); sees system numbers, can change roles and switch games on/off.
--   child   : no login and no email. Plays on a device where a parent signed in once.
-- Scores are never written directly: the app calls bi_submit_result(), which checks the round is possible and works out the stars.

-- gen_random_uuid() is built in (Postgres 13+); no extension needed.

-- ---------- world (read by everyone; seeded by seed.sql) ----------
create table if not exists public.bi_islands (id text primary key, sort int not null, unlock_stars int not null default 0);
create table if not exists public.bi_games (
  id text primary key, island_id text not null references public.bi_islands(id), phase int not null default 2,
  kind text not null default 'mcq' check (kind in ('mcq','memory','sequence','bridge')), enabled boolean not null default true
);
create table if not exists public.bi_game_levels (game_id text references public.bi_games(id) on delete cascade, level text check (level in ('easy','medium','hard')), primary key (game_id, level));
create table if not exists public.bi_achievements (id text primary key, icon text not null, gems int not null default 2);
-- authored questions for later phases (today's questions are generated in the app); one row per question, text per language
create table if not exists public.bi_questions (
  id bigserial primary key, game_id text not null references public.bi_games(id) on delete cascade, level text not null check (level in ('easy','medium','hard')),
  age_band text check (age_band in ('6-8','9-10','11-12')), answer text not null, options jsonb not null default '[]', active boolean not null default true, created_at timestamptz not null default now()
);
create table if not exists public.bi_question_translations (
  question_id bigint references public.bi_questions(id) on delete cascade, lang text check (lang in ('zh','en','ms')),
  prompt text not null check (char_length(prompt) <= 500), explanation text check (char_length(explanation) <= 500), primary key (question_id, lang)
);

-- ---------- people ----------
create table if not exists public.bi_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  role text not null check (role in ('parent','teacher','admin')),
  display_name text not null default '' check (char_length(display_name) <= 40),
  created_at timestamptz not null default now()
);
create table if not exists public.bi_students (
  id uuid primary key default gen_random_uuid(),
  parent_id uuid not null references auth.users(id) on delete cascade,
  nickname text not null check (char_length(nickname) between 1 and 12),
  avatar text not null default '🐼' check (char_length(avatar) <= 8),
  age_band text not null default '6-8' check (age_band in ('6-8','9-10','11-12')),
  consent_at timestamptz not null default now(),          -- the parent ticked "I am this child's parent or guardian"
  created_at timestamptz not null default now()
);
create index if not exists bi_students_parent on public.bi_students(parent_id);
-- the child's whole device save (stars, rewards, island) so it can be moved to another device; 200 kB at most
create table if not exists public.bi_progress (
  student_id uuid primary key references public.bi_students(id) on delete cascade,
  data jsonb not null check (pg_column_size(data) < 200000),
  updated_at timestamptz not null default now()
);

-- ---------- classes ----------
create table if not exists public.bi_classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references auth.users(id) on delete cascade,
  name text not null check (char_length(name) between 1 and 40),
  code text not null unique check (code ~ '^[A-Z2-9]{6}$'),
  created_at timestamptz not null default now()
);
create table if not exists public.bi_class_members (
  class_id uuid references public.bi_classes(id) on delete cascade,
  student_id uuid references public.bi_students(id) on delete cascade,
  joined_at timestamptz not null default now(), primary key (class_id, student_id)
);
create index if not exists bi_members_student on public.bi_class_members(student_id);
create table if not exists public.bi_assignments (
  id bigserial primary key,
  class_id uuid not null references public.bi_classes(id) on delete cascade,
  game_id text not null references public.bi_games(id),
  level text not null check (level in ('easy','medium','hard')),
  due_on date, note text not null default '' check (char_length(note) <= 200),
  created_at timestamptz not null default now()
);
create index if not exists bi_assign_class on public.bi_assignments(class_id);

-- ---------- results ----------
create table if not exists public.bi_game_sessions (            -- one row per finished round (the session the result belongs to)
  id bigserial primary key,
  student_id uuid not null references public.bi_students(id) on delete cascade,
  game_id text not null references public.bi_games(id),
  level text not null check (level in ('easy','medium','hard')),
  seconds int not null check (seconds between 1 and 7200),
  played_at timestamptz not null default now()
);
create index if not exists bi_sessions_student on public.bi_game_sessions(student_id, played_at desc);
create table if not exists public.bi_game_results (
  session_id bigint primary key references public.bi_game_sessions(id) on delete cascade,
  student_id uuid not null references public.bi_students(id) on delete cascade,
  game_id text not null references public.bi_games(id),
  level text not null check (level in ('easy','medium','hard')),
  correct int not null check (correct >= 0), total int not null check (total between 1 and 60),
  stars int not null check (stars between 1 and 3),
  played_at timestamptz not null default now()
);
create index if not exists bi_results_student on public.bi_game_results(student_id, played_at desc);
create index if not exists bi_results_game on public.bi_game_results(game_id, played_at desc);
create table if not exists public.bi_student_progress (          -- best stars per game and level (kept by bi_submit_result)
  student_id uuid references public.bi_students(id) on delete cascade, game_id text references public.bi_games(id), level text check (level in ('easy','medium','hard')),
  best_stars int not null default 0 check (best_stars between 0 and 3), plays int not null default 0, updated_at timestamptz not null default now(),
  primary key (student_id, game_id, level)
);
create table if not exists public.bi_student_rewards (           -- badges a child has earned
  student_id uuid references public.bi_students(id) on delete cascade, achievement_id text references public.bi_achievements(id),
  earned_at timestamptz not null default now(), primary key (student_id, achievement_id)
);

-- ---------- helpers (security definer, fixed search_path) ----------
create or replace function public.bi_role() returns text language sql stable security definer set search_path = '' as
$$ select role from public.bi_profiles where user_id = auth.uid() $$;
create or replace function public.bi_is_admin() returns boolean language sql stable security definer set search_path = '' as
$$ select coalesce((select role = 'admin' from public.bi_profiles where user_id = auth.uid()), false) $$;
create or replace function public.bi_owns_student(s uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.bi_students where id = s and parent_id = auth.uid()) $$;
create or replace function public.bi_teaches_student(s uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.bi_class_members m join public.bi_classes c on c.id = m.class_id where m.student_id = s and c.teacher_id = auth.uid()) $$;
create or replace function public.bi_parent_in_class(c uuid) returns boolean language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.bi_class_members m join public.bi_students s on s.id = m.student_id where m.class_id = c and s.parent_id = auth.uid()) $$;

-- ---------- row-level security ----------
alter table public.bi_islands enable row level security;
alter table public.bi_games enable row level security;
alter table public.bi_game_levels enable row level security;
alter table public.bi_achievements enable row level security;
alter table public.bi_questions enable row level security;
alter table public.bi_question_translations enable row level security;
alter table public.bi_profiles enable row level security;
alter table public.bi_students enable row level security;
alter table public.bi_progress enable row level security;
alter table public.bi_classes enable row level security;
alter table public.bi_class_members enable row level security;
alter table public.bi_assignments enable row level security;
alter table public.bi_game_sessions enable row level security;
alter table public.bi_game_results enable row level security;
alter table public.bi_student_progress enable row level security;
alter table public.bi_student_rewards enable row level security;

do $$ declare t text; begin
  -- drop old policies so this file can be run again
  for t in select tablename from pg_tables where schemaname = 'public' and tablename like 'bi\_%' loop
    execute (select coalesce(string_agg(format('drop policy if exists %I on public.%I;', policyname, t), ' '), '') from pg_policies where schemaname = 'public' and tablename = t);
  end loop;
end $$;

create policy "world read" on public.bi_islands for select using (true);
create policy "world read" on public.bi_games for select using (true);
create policy "admin games" on public.bi_games for update to authenticated using (public.bi_is_admin()) with check (public.bi_is_admin());
create policy "world read" on public.bi_game_levels for select using (true);
create policy "world read" on public.bi_achievements for select using (true);
create policy "questions read" on public.bi_questions for select using (active or public.bi_is_admin());
create policy "questions admin" on public.bi_questions for all to authenticated using (public.bi_is_admin()) with check (public.bi_is_admin());
create policy "translations read" on public.bi_question_translations for select using (true);
create policy "translations admin" on public.bi_question_translations for all to authenticated using (public.bi_is_admin()) with check (public.bi_is_admin());

-- profiles: read your own (admins read all); created only through bi_set_role(); roles changed only by an admin
create policy "own profile" on public.bi_profiles for select to authenticated using (user_id = auth.uid() or public.bi_is_admin());
create policy "own name" on public.bi_profiles for update to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid() and role = public.bi_role());

-- children: the parent does everything; a teacher only sees children in their classes (nickname, avatar, age band)
create policy "parent children" on public.bi_students for all to authenticated
  using (parent_id = auth.uid()) with check (parent_id = auth.uid() and public.bi_role() = 'parent');
create policy "teacher sees class" on public.bi_students for select to authenticated using (public.bi_teaches_student(id) or public.bi_is_admin());
create policy "parent progress" on public.bi_progress for all to authenticated using (public.bi_owns_student(student_id)) with check (public.bi_owns_student(student_id));

create policy "teacher classes" on public.bi_classes for all to authenticated using (teacher_id = auth.uid()) with check (teacher_id = auth.uid() and public.bi_role() = 'teacher');
create policy "parent sees class" on public.bi_classes for select to authenticated using (public.bi_parent_in_class(id) or public.bi_is_admin());
create policy "members read" on public.bi_class_members for select to authenticated
  using (public.bi_owns_student(student_id) or exists (select 1 from public.bi_classes c where c.id = class_id and c.teacher_id = auth.uid()) or public.bi_is_admin());
create policy "members leave" on public.bi_class_members for delete to authenticated
  using (public.bi_owns_student(student_id) or exists (select 1 from public.bi_classes c where c.id = class_id and c.teacher_id = auth.uid()));
create policy "teacher assignments" on public.bi_assignments for all to authenticated
  using (exists (select 1 from public.bi_classes c where c.id = class_id and c.teacher_id = auth.uid()))
  with check (exists (select 1 from public.bi_classes c where c.id = class_id and c.teacher_id = auth.uid()));
create policy "parent assignments" on public.bi_assignments for select to authenticated using (public.bi_parent_in_class(class_id));

-- results: read by the parent, the child's teachers and admins; written only by bi_submit_result()
create policy "read sessions" on public.bi_game_sessions for select to authenticated using (public.bi_owns_student(student_id) or public.bi_teaches_student(student_id) or public.bi_is_admin());
create policy "read results" on public.bi_game_results for select to authenticated using (public.bi_owns_student(student_id) or public.bi_teaches_student(student_id) or public.bi_is_admin());
create policy "read best" on public.bi_student_progress for select to authenticated using (public.bi_owns_student(student_id) or public.bi_teaches_student(student_id) or public.bi_is_admin());
create policy "read rewards" on public.bi_student_rewards for select to authenticated using (public.bi_owns_student(student_id) or public.bi_teaches_student(student_id) or public.bi_is_admin());
create policy "parent rewards" on public.bi_student_rewards for insert to authenticated with check (public.bi_owns_student(student_id));

-- nobody signed out can reach people or results
revoke all on public.bi_profiles, public.bi_students, public.bi_progress, public.bi_classes, public.bi_class_members, public.bi_assignments,
  public.bi_game_sessions, public.bi_game_results, public.bi_student_progress, public.bi_student_rewards from anon;
grant select on public.bi_islands, public.bi_games, public.bi_game_levels, public.bi_achievements, public.bi_questions, public.bi_question_translations to anon, authenticated;
grant select, insert, update, delete on public.bi_profiles, public.bi_students, public.bi_progress, public.bi_classes, public.bi_class_members, public.bi_assignments,
  public.bi_game_sessions, public.bi_game_results, public.bi_student_progress, public.bi_student_rewards, public.bi_questions, public.bi_question_translations to authenticated;
grant update on public.bi_games to authenticated;
grant usage, select on all sequences in schema public to authenticated;
-- direct writes that must go through the functions below
revoke insert, update, delete on public.bi_game_sessions, public.bi_game_results, public.bi_student_progress, public.bi_class_members from authenticated;
grant delete on public.bi_class_members to authenticated;
revoke insert on public.bi_profiles from authenticated;

-- ---------- actions ----------
-- first sign-in: choose parent or teacher (once). Admin can never be chosen here.
create or replace function public.bi_set_role(p_role text, p_name text default '') returns text language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if p_role not in ('parent','teacher') then raise exception 'role not allowed'; end if;
  insert into public.bi_profiles (user_id, role, display_name) values (auth.uid(), p_role, left(coalesce(p_name,''), 40))
    on conflict (user_id) do nothing;
  return (select role from public.bi_profiles where user_id = auth.uid());
end $$;

-- a finished round. Checks: the caller is the child's parent, the game is on, the numbers are possible, the time is plausible,
-- and at most one round every 3 seconds per child. Stars are worked out here, not taken from the app.
create or replace function public.bi_submit_result(p_student uuid, p_game text, p_level text, p_correct int, p_total int, p_seconds int)
returns int language plpgsql security definer set search_path = '' as $$
declare k text; st int; sid bigint; r numeric;
begin
  if not public.bi_owns_student(p_student) then raise exception 'not your child'; end if;
  select kind into k from public.bi_games where id = p_game and enabled and phase <= 2;
  if k is null then raise exception 'game not available'; end if;
  if p_level not in ('easy','medium','hard') then raise exception 'bad level'; end if;
  if p_total is null or p_correct is null or p_total < 1 or p_total > 60 or p_correct < 0 then raise exception 'bad numbers'; end if;
  if k = 'memory' then if p_correct < 2 or p_correct > 12 or p_total < p_correct then raise exception 'bad numbers'; end if;   -- pairs / moves
  elsif p_correct > p_total then raise exception 'bad numbers'; end if;
  if p_seconds is null or p_seconds < greatest(2, case k when 'mcq' then p_total * 2 when 'sequence' then p_total * 3 else p_total end) or p_seconds > 7200 then raise exception 'time not plausible'; end if;
  if exists (select 1 from public.bi_game_sessions where student_id = p_student and played_at > now() - interval '3 seconds') then raise exception 'too fast'; end if;
  if k = 'memory' then r := p_total::numeric / p_correct; st := case when r <= 1.6 then 3 when r <= 2.3 then 2 else 1 end;
  else r := p_correct::numeric / p_total; st := case when r >= 0.9 then 3 when r >= 0.7 then 2 else 1 end; end if;
  insert into public.bi_game_sessions (student_id, game_id, level, seconds) values (p_student, p_game, p_level, p_seconds) returning id into sid;
  insert into public.bi_game_results (session_id, student_id, game_id, level, correct, total, stars) values (sid, p_student, p_game, p_level, p_correct, p_total, st);
  insert into public.bi_student_progress (student_id, game_id, level, best_stars, plays) values (p_student, p_game, p_level, st, 1)
    on conflict (student_id, game_id, level) do update set best_stars = greatest(public.bi_student_progress.best_stars, excluded.best_stars), plays = public.bi_student_progress.plays + 1, updated_at = now();
  return st;
end $$;

-- teacher: new class with a fresh 6-letter code (no 0/O/1/I so it is easy to read out)
create or replace function public.bi_create_class(p_name text) returns public.bi_classes language plpgsql security definer set search_path = '' as $$
declare c text; row public.bi_classes; tries int := 0;
begin
  if public.bi_role() is distinct from 'teacher' then raise exception 'teachers only'; end if;
  if (select count(*) from public.bi_classes where teacher_id = auth.uid()) >= 30 then raise exception 'too many classes'; end if;
  loop
    c := (select string_agg(substr('ABCDEFGHJKLMNPQRSTUVWXYZ23456789', 1 + (get_byte(b, i) % 32), 1), '') from (select uuid_send(gen_random_uuid()) b) r, generate_series(0, 5) i);
    exit when not exists (select 1 from public.bi_classes where code = c); tries := tries + 1; if tries > 20 then raise exception 'try again'; end if;
  end loop;
  insert into public.bi_classes (teacher_id, name, code) values (auth.uid(), left(trim(p_name), 40), c) returning * into row;
  return row;
end $$;

-- parent: put their child into a class with the teacher's code (this is the parent's consent for that teacher to see the child's results)
create or replace function public.bi_join_class(p_code text, p_student uuid) returns text language plpgsql security definer set search_path = '' as $$
declare cid uuid; cname text;
begin
  if not public.bi_owns_student(p_student) then raise exception 'not your child'; end if;
  select id, name into cid, cname from public.bi_classes where code = upper(trim(p_code));
  if cid is null then raise exception 'no such class'; end if;
  insert into public.bi_class_members (class_id, student_id) values (cid, p_student) on conflict do nothing;
  return cname;
end $$;

-- admin: system numbers, the list of accounts, change a role, switch a game on or off
create or replace function public.bi_admin_stats() returns jsonb language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.bi_is_admin() then raise exception 'admins only'; end if;
  return jsonb_build_object(
    'parents', (select count(*) from public.bi_profiles where role = 'parent'), 'teachers', (select count(*) from public.bi_profiles where role = 'teacher'),
    'admins', (select count(*) from public.bi_profiles where role = 'admin'), 'students', (select count(*) from public.bi_students),
    'classes', (select count(*) from public.bi_classes), 'rounds', (select count(*) from public.bi_game_results),
    'rounds7', (select count(*) from public.bi_game_results where played_at > now() - interval '7 days'),
    'byGame', coalesce((select jsonb_object_agg(game_id, n) from (select game_id, count(*) n from public.bi_game_results where played_at > now() - interval '30 days' group by game_id) x), '{}'::jsonb),
    'byDay', coalesce((select jsonb_object_agg(d, n) from (select to_char(played_at, 'YYYY-MM-DD') d, count(*) n from public.bi_game_results where played_at > now() - interval '14 days' group by 1) y), '{}'::jsonb));
end $$;
create or replace function public.bi_admin_users() returns table (user_id uuid, role text, display_name text, created_at timestamptz, students bigint, classes bigint)
language plpgsql stable security definer set search_path = '' as $$
begin
  if not public.bi_is_admin() then raise exception 'admins only'; end if;
  return query select p.user_id, p.role, p.display_name, p.created_at,
    (select count(*) from public.bi_students s where s.parent_id = p.user_id), (select count(*) from public.bi_classes c where c.teacher_id = p.user_id)
    from public.bi_profiles p order by p.created_at desc limit 500;
end $$;
create or replace function public.bi_admin_set_role(p_user uuid, p_role text) returns void language plpgsql security definer set search_path = '' as $$
begin
  if not public.bi_is_admin() then raise exception 'admins only'; end if;
  if p_role not in ('parent','teacher','admin') then raise exception 'bad role'; end if;
  if p_user = auth.uid() and p_role <> 'admin' and (select count(*) from public.bi_profiles where role = 'admin') <= 1 then raise exception 'keep one admin'; end if;
  update public.bi_profiles set role = p_role where user_id = p_user;
end $$;

-- delete my Brain Island data: children (with all their results), classes and my profile. Momo's data is not touched.
create or replace function public.bi_delete_me() returns void language plpgsql security definer set search_path = '' as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from public.bi_students where parent_id = auth.uid();
  delete from public.bi_classes where teacher_id = auth.uid();
  delete from public.bi_profiles where user_id = auth.uid();
end $$;

revoke all on function public.bi_set_role(text, text), public.bi_submit_result(uuid, text, text, int, int, int), public.bi_create_class(text), public.bi_join_class(text, uuid),
  public.bi_admin_stats(), public.bi_admin_users(), public.bi_admin_set_role(uuid, text), public.bi_delete_me() from public, anon;
grant execute on function public.bi_set_role(text, text), public.bi_submit_result(uuid, text, text, int, int, int), public.bi_create_class(text), public.bi_join_class(text, uuid),
  public.bi_admin_stats(), public.bi_admin_users(), public.bi_admin_set_role(uuid, text), public.bi_delete_me() to authenticated;
