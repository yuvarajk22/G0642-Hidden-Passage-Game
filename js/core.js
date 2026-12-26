G.startLevel = function (idx) {
  const def = G.levels[idx];
  const s = {
    levelIdx: idx, def, mode: 'playing', time: 0,
    timeLeft: def.time, energy: def.energy, score: (G.state && G.state.carryScore) || 0,
    message: def.intro, messageTime: 4,
    walls: new Set(), hidden: new Map(), decoys: new Set(),
    clues: [], switches: [], gates: [], orbs: [], particles: [],
    player: { x: 60, y: G.TOP + 60, r: G.CFG.playerR, face: 1 },
    exit: null, revealed: 0,
  };
  def.map.forEach((row, ty) => {
    [...row].forEach((ch, tx) => {
      const key = tx + ',' + ty;
      if (ch === '#') s.walls.add(key);
      else if (ch === 'H') s.hidden.set(key, { tx, ty, revealed: false });
      else if (ch === 'D') { s.walls.add(key); s.decoys.add(key); }
      else if (ch === 'S') Object.assign(s.player, G.tileCenter(tx, ty));
      else if (ch === 'E') s.exit = { tx, ty, ...G.tileCenter(tx, ty) };
      else if (ch === '*') s.clues.push({ tx, ty, ...G.tileCenter(tx, ty), taken: false });
      else if (ch === 'T') s.switches.push({ tx, ty, ...G.tileCenter(tx, ty), on: false });
      else if (ch === 'G') s.gates.push({ tx, ty, open: false });
      else if (ch === 'o') s.orbs.push({ tx, ty, ...G.tileCenter(tx, ty), taken: false });
    });
  });
  G.state = s;
  return s;
};
G.update = function (dt) {
  const s = G.state;
  if (!s) return;
  if (G.input.pressed.KeyR) { const keep = s.levelIdx; G.state.carryScore = 0; G.startLevel(keep); return; }
  if (G.input.pressed.Digit1) { G.state.carryScore = 0; G.startLevel(0); return; }
  if (G.input.pressed.Digit2) { G.state.carryScore = 0; G.startLevel(1); return; }
  if (s.mode === 'menu' || s.mode === 'won' || s.mode === 'lost') {
    if (G.input.pressed.Enter || G.input.mouse) {
      if (s.mode === 'won' && s.levelIdx === 0) { G.state.carryScore = s.score; G.startLevel(1); }
      else { G.state.carryScore = 0; G.startLevel(s.mode === 'menu' ? s.levelIdx : 0); }
    }
    return;
  }
  if (G.input.pressed.KeyP) s.mode = s.mode === 'paused' ? 'playing' : 'paused';
  if (s.mode !== 'playing') return;
  s.time += dt;
  if (s.messageTime > 0) s.messageTime -= dt;
  G.updatePlayer(dt);
  G.updatePatterns(dt);
  G.updateSwitches(dt);
  G.updateResources(dt);
  G.updateTimer(dt);
  G.updateExit(dt);
  G.updateParticles(dt);
};
G.draw = function (ctx) {
  G.drawBackdrop(ctx);
  const s = G.state;
  if (s) {
    G.drawTiles(ctx);
    G.drawPickups(ctx);
    G.drawExit(ctx);
    G.drawPlayer(ctx);
    G.drawParticles(ctx);
    G.drawHud(ctx);
    G.drawScreens(ctx);
  }
};
G.boot = function () {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  G.canvas = canvas;
  G.startLevel(0);
  G.state.mode = 'menu';
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    G.update(dt);
    G.draw(ctx);
    G.input.pressed = {};
    G.input.mouse = null;
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
};
if (typeof document !== 'undefined' && document.getElementById) {
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', G.boot);
  else if (typeof window !== 'undefined') window.addEventListener('load', G.boot);
}
