# Brain Island: cloud set-up (parents, teachers, admin)

Brain Island uses the **same Supabase project as Momo**. Every table and function starts with `bi_`, so Momo's data is not touched. The app works fully without this step: children's progress then stays on the device only.

## 1. Create the tables (once)

1. Open the Supabase dashboard, go to **SQL Editor** and choose **New query**.
2. Paste all of `brain-island/supabase/schema.sql` and choose **Run**. It should show "Success". The file is safe to run again after an update.
3. Run a new query with `brain-island/supabase/seed.sql`. This adds the islands, games, levels and badges.

The email sign-in, SMTP settings and URL Configuration you already set up for Momo are reused. Add `https://sclim999.github.io/kidlearning-/brain-island/` to **Authentication › URL Configuration › Redirect URLs**.

## 2. Make yourself the admin (once)

1. In Brain Island, open **🔐 Grown-ups** (top right), sign in with your email and choose **Parent** or **Teacher**.
2. In the SQL Editor, run this with your own email in place of the example:

```sql
update public.bi_profiles set role = 'admin'
where user_id = (select id from auth.users where email = 'you@example.com');
```

3. Reload Brain Island. The grown-ups area now shows **Admin**.

After that, an admin can change other people's roles from the Admin page. Nobody can make themselves an admin from the app.

## What is stored

| Table | What |
|---|---|
| `bi_profiles` | role (parent / teacher / admin) and an optional display name |
| `bi_students` | the child's **nickname, animal avatar and age band only**, plus when the parent agreed |
| `bi_progress` | the child's game save (stars, gems, rewards, island), so it can move to another device |
| `bi_game_sessions`, `bi_game_results`, `bi_student_progress` | each finished round (game, level, right answers, total, seconds, stars) and best stars |
| `bi_classes`, `bi_class_members`, `bi_assignments` | a teacher's classes (with a join code), the children whose parent joined, and games set as homework |
| `bi_student_rewards`, `bi_achievements`, `bi_islands`, `bi_games`, `bi_game_levels`, `bi_questions`, `bi_question_translations` | badges earned, and the world data |

There are no real names, birthdays, photos, voice recordings or messages, and there is no way for users to contact each other.

## Who can see what (enforced by the database, not just the app)

| Person | Can see and do |
|---|---|
| Parent | Their own children, those children's results, and the classes those children are in (name, homework) |
| Teacher | Their own classes, and only children whose parent typed that class's code (the parent's consent); nickname, avatar, age band and results |
| Admin | Totals, the list of accounts with their roles, switching games on or off. Admins can't see children's saves |
| Signed out | Nothing about people; only the world data (islands, games) |

Scores are written only by `bi_submit_result()`. It checks:
- the caller is the child's parent;
- the game is switched on;
- the numbers are possible;
- the time is plausible;
- at most one round arrives every 3 seconds.

It also works out the stars itself.

## Deleting

- **A child:** in **Parent › child › Delete**. All of that child's results go with it.
- **Everything:** in **Grown-ups › Delete my Brain Island data**. Momo's data stays.
