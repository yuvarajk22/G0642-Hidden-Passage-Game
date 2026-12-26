const G = {
  W: 960, H: 600, TOP: 80, TILE: 40, COLS: 24, ROWS: 13,
  levels: [], state: null,
  input: { keys: {}, pressed: {}, mouse: null },
};
G.CFG = {
  playerSpeed: 195, playerR: 14,
  revealScore: 100, clueScore: 150, switchScore: 75,
  revealCost: 8, energyDrain: 1.1, orbEnergy: 25,
};
G.clamp = (v, a, b) => Math.max(a, Math.min(b, v));
G.tileCenter = (tx, ty) => ({ x: tx * G.TILE + G.TILE / 2, y: G.TOP + ty * G.TILE + G.TILE / 2 });
G.tileAt = (x, y) => ({ tx: Math.floor(x / G.TILE), ty: Math.floor((y - G.TOP) / G.TILE) });
