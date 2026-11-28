-- Brain Island world data: run after schema.sql (safe to run again). Mirrors js/data/islands.js.
insert into public.bi_islands (id, sort, unlock_stars) values
  ('math', 1, 0), ('memory', 2, 0), ('logic', 3, 6), ('visual', 4, 12), ('focus', 5, 18), ('creative', 6, 24)
on conflict (id) do update set sort = excluded.sort, unlock_stars = excluded.unlock_stars;

insert into public.bi_games (id, island_id, phase, kind) values
  ('numberQuest', 'math', 2, 'mcq'), ('mathAdventure', 'math', 2, 'mcq'),
  ('memoryFlip', 'memory', 2, 'memory'), ('sequenceHero', 'memory', 2, 'sequence'),
  ('patternDetective', 'logic', 2, 'mcq'), ('logicBridge', 'logic', 2, 'bridge'),
  ('shapeMaster', 'visual', 5, 'mcq'), ('puzzleExplorer', 'visual', 5, 'mcq'),
  ('hiddenTreasure', 'focus', 5, 'mcq'), ('colorRush', 'focus', 5, 'mcq'),
  ('storyBuilder', 'creative', 5, 'mcq'), ('designIsland', 'creative', 5, 'mcq')
on conflict (id) do update set island_id = excluded.island_id, phase = excluded.phase, kind = excluded.kind;

insert into public.bi_game_levels (game_id, level) select g.id, l from public.bi_games g cross join (values ('easy'), ('medium'), ('hard')) v(l) on conflict do nothing;

insert into public.bi_achievements (id, icon) values
  ('firstStep', '👣'), ('star10', '⭐'), ('star50', '🌟'), ('logicOpen', '🦉'), ('allIslands', '🗺️'), ('perfect', '💯'),
  ('allSix', '🎮'), ('hardOne', '🏔️'), ('trophy', '🏆'), ('gold', '🥇'), ('stylish', '🎩'), ('builder', '🏝️'), ('level5', '🚀'), ('treasure', '🗝️')
on conflict (id) do update set icon = excluded.icon;
