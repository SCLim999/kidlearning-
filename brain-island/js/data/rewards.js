/* Phase 3 rewards: things to buy with gems (avatar accessories, island decorations) and island trophies.
   Gems are only ever earned by playing (new best stars, trophies, badges); nothing can be bought with money, there are no
   random boxes, and nothing is ever lost or taken away. Names are i18n keys: acc.<id>, decor.<id>, trophy.<n>. */
const ACCESSORIES = [
  { id: 'bow', slot: 'hat', e: '🎀', price: 2 }, { id: 'cap', slot: 'hat', e: '🧢', price: 3 }, { id: 'tophat', slot: 'hat', e: '🎩', price: 5 }, { id: 'crown', slot: 'hat', e: '👑', price: 9 },
  { id: 'glasses', slot: 'face', e: '👓', price: 3 }, { id: 'shades', slot: 'face', e: '🕶️', price: 4 },
  { id: 'balloon', slot: 'hand', e: '🎈', price: 2 }, { id: 'wand', slot: 'hand', e: '🪄', price: 5 }, { id: 'star', slot: 'hand', e: '🌟', price: 7 }
];
const ACC_SLOTS = ['hat', 'face', 'hand'];
const DECOR = [
  { id: 'palm', e: '🌴', price: 2 }, { id: 'sunflower', e: '🌻', price: 2 }, { id: 'tent', e: '⛺', price: 3 }, { id: 'fish', e: '🐠', price: 3 },
  { id: 'flamingo', e: '🦩', price: 4 }, { id: 'house', e: '🏠', price: 5 }, { id: 'fountain', e: '⛲', price: 6 }, { id: 'statue', e: '🗿', price: 6 },
  { id: 'circus', e: '🎪', price: 7 }, { id: 'wheel', e: '🎡', price: 8 }, { id: 'rainbow', e: '🌈', price: 8 }, { id: 'castle', e: '🏰', price: 10 }
];
const MY_SLOTS = 9;
/* island trophies: 1 bronze = every game of the island finished on easy, 2 silver = on medium, 3 gold = on hard.
   Only islands whose games can be played count (Phase 2 games). Each new trophy gives gems once. */
const TROPHY = [null, { e: '🥉', gems: 3 }, { e: '🥈', gems: 5 }, { e: '🥇', gems: 8 }];
function islandTrophy(is, s) {
  s = s || BI.save; if (!is.games.every(id => gameById(id).phase <= 2)) return 0;
  let t = 0; for (const [i, l] of ['easy', 'medium', 'hard'].entries()) if (is.games.every(id => s.games[id] && s.games[id].best[l] > 0)) t = i + 1; else break;
  return t;
}
const BADGE_GEMS = 2;
