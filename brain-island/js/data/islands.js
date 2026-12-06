/* The world: six islands, their games and badges. Names and descriptions are i18n keys (island.<id>.name …), never text.
   unlock = total stars needed to open the island (Math Island, Memory Forest and Logic Island are open from the start; Logic Island's games also have all three levels open, see FREE_ISLANDS).
   pos = where the island sits on the map: L for the wide (landscape) map 1180×620, P for the tall (portrait) map 600×1040. */
/* islands whose games let the child pick any level straight away (levelOpen) */
const FREE_ISLANDS = ['logic'];
const ISLANDS = [
  { id: 'math', icon: '🔢', guide: '🦊', unlock: 0, skill: 'skill.math', games: ['numberQuest', 'mathAdventure'], decor: 'tower', L: [140, 430], P: [170, 920] },
  { id: 'memory', icon: '🧠', guide: '🐘', unlock: 0, skill: 'skill.memory', games: ['memoryFlip', 'sequenceHero'], decor: 'forest', L: [320, 190], P: [430, 760] },
  { id: 'logic', icon: '🧩', guide: '🦉', unlock: 0, skill: 'skill.logic', games: ['patternDetective', 'logicBridge'], decor: 'castle', L: [500, 430], P: [170, 590] },
  { id: 'visual', icon: '🔷', guide: '🐙', unlock: 12, skill: 'skill.visual', games: ['shapeMaster', 'puzzleExplorer'], decor: 'pyramids', L: [680, 190], P: [430, 420] },
  { id: 'focus', icon: '🔍', guide: '🦅', unlock: 18, skill: 'skill.focus', games: ['hiddenTreasure', 'colorRush'], decor: 'lighthouse', L: [860, 430], P: [170, 250] },
  { id: 'creative', icon: '🎨', guide: '🦜', unlock: 24, skill: 'skill.creative', games: ['storyBuilder', 'designIsland'], decor: 'rainbow', L: [1040, 190], P: [430, 95] }
];
/* bridges between islands, in the order of the adventure */
const BRIDGES = [['math', 'memory'], ['memory', 'logic'], ['logic', 'visual'], ['visual', 'focus'], ['focus', 'creative']];
/* phase = development phase in which the game becomes playable (docs/PLAN.md) */
const GAMES = [
  { id: 'numberQuest', island: 'math', icon: '🔢', phase: 2, skills: ['skill.number', 'skill.sequence'] },
  { id: 'mathAdventure', island: 'math', icon: '➕', phase: 2, skills: ['skill.arith', 'skill.word'] },
  { id: 'memoryFlip', island: 'memory', icon: '🃏', phase: 2, skills: ['skill.memory', 'skill.focus'] },
  { id: 'sequenceHero', island: 'memory', icon: '🔁', phase: 2, skills: ['skill.memory', 'skill.sequence'] },
  { id: 'patternDetective', island: 'logic', icon: '🕵️', phase: 2, skills: ['skill.pattern', 'skill.logic'] },
  { id: 'logicBridge', island: 'logic', icon: '🌉', phase: 2, skills: ['skill.logic', 'skill.plan'] },
  { id: 'shapeMaster', island: 'visual', icon: '🔺', phase: 5, skills: ['skill.visual'] },
  { id: 'puzzleExplorer', island: 'visual', icon: '🧩', phase: 5, skills: ['skill.visual', 'skill.plan'] },
  { id: 'hiddenTreasure', island: 'focus', icon: '💰', phase: 5, skills: ['skill.focus'] },
  { id: 'colorRush', island: 'focus', icon: '🌈', phase: 5, skills: ['skill.focus', 'skill.speed'] },
  { id: 'storyBuilder', island: 'creative', icon: '📖', phase: 5, skills: ['skill.creative', 'skill.language'] },
  { id: 'designIsland', island: 'creative', icon: '🏝️', phase: 5, skills: ['skill.creative', 'skill.visual'] }
];
/* badges: id, icon, rule (checked on the save) — earned in Phase 3; listed now so the gallery shows what there is to find */
const BADGES = [
  { id: 'firstStep', icon: '👣', rule: s => Object.values(s.games).some(g => g.plays > 0) },
  { id: 'star10', icon: '⭐', rule: s => s.stars >= 10 },
  { id: 'star50', icon: '🌟', rule: s => s.stars >= 50 },
  { id: 'logicOpen', icon: '🦉', rule: s => s.stars >= 6 },
  { id: 'allIslands', icon: '🗺️', rule: s => s.stars >= 24 },
  { id: 'perfect', icon: '💯', rule: s => Object.values(s.games).some(g => g.best.easy === 3 || g.best.medium === 3 || g.best.hard === 3) },
  { id: 'allSix', icon: '🎮', rule: s => GAMES.filter(g => g.phase <= 2).every(g => s.games[g.id] && s.games[g.id].plays > 0) },
  { id: 'hardOne', icon: '🏔️', rule: s => Object.values(s.games).some(g => g.best.hard > 0) },
  { id: 'trophy', icon: '🏆', rule: s => ISLANDS.some(is => islandTrophy(is, s) > 0) },
  { id: 'gold', icon: '🥇', rule: s => ISLANDS.some(is => islandTrophy(is, s) === 3) },
  { id: 'stylish', icon: '🎩', rule: s => s.owned.some(id => ACCESSORIES.some(a => a.id === id)) },
  { id: 'builder', icon: '🏝️', rule: s => s.myIsland.some(Boolean) },
  { id: 'level5', icon: '🚀', rule: s => levelOf(s.xp) >= 5 },
  { id: 'treasure', icon: '🗝️', rule: s => Object.values(s.hunts || {}).some(h => h.f && h.f.length >= 3) }
];
const islandById = id => ISLANDS.find(x => x.id === id);
const gameById = id => GAMES.find(x => x.id === id);
