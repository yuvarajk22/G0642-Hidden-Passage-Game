// Headless playthrough: loads the real game scripts, then drives the
// player with simulated keys along BFS paths to every clue, switch
// and the exit, on both levels. Run: node tests/playthrough.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const files = [...html.matchAll(/<script[^>]+src="([^"]+)"/g)].map(m => m[1]);
const ctx = vm.createContext({});
vm.runInContext(files.map(f => fs.readFileSync(path.join(root, f), 'utf8')).join('\n') + '\nthis.G = G;', ctx);
const G = ctx.G, DT = 1 / 60;

function bfsPath(s, target) {
  const start = G.tileAt(s.player.x, s.player.y);
  const key = (x, y) => x + ',' + y;
  const prev = new Map([[key(start.tx, start.ty), null]]);
  const queue = [start];
  while (queue.length) {
    const cur = queue.shift();
    if (cur.tx === target.tx && cur.ty === target.ty) {
      const pathTiles = [];
      let k = key(cur.tx, cur.ty);
      while (k) { const [x, y] = k.split(',').map(Number); pathTiles.unshift({ tx: x, ty: y }); k = prev.get(k); }
      return pathTiles;
    }
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cur.tx + dx, ny = cur.ty + dy, k = key(nx, ny);
      if (prev.has(k) || G.isSolidTile(nx, ny)) continue;
      prev.set(k, key(cur.tx, cur.ty));
      queue.push({ tx: nx, ty: ny });
    }
  }
  return null;
}

function goTo(s, target, label) {
  const tiles = bfsPath(s, target);
  if (!tiles) throw new Error('No path to ' + label);
  for (const tile of tiles.slice(1)) {
    const c = G.tileCenter(tile.tx, tile.ty);
    for (let step = 0; step < 240; step++) {
      const dx = c.x - s.player.x, dy = c.y - s.player.y;
      if (Math.hypot(dx, dy) < 4) break;
      G.input.keys = {};
      if (Math.abs(dx) > 3) G.input.keys[dx > 0 ? 'KeyD' : 'KeyA'] = true;
      if (Math.abs(dy) > 3) G.input.keys[dy > 0 ? 'KeyS' : 'KeyW'] = true;
      G.update(DT);
      if (s.mode !== 'playing') return;
    }
  }
  G.input.keys = {};
  G.update(DT);
}

function play(levelIdx) {
  G.state = null;
  const s = G.startLevel(levelIdx);
  for (let guard = 0; guard < 40 && s.mode === 'playing'; guard++) {
    const targets = [
      ...s.clues.filter(c => !c.taken).map(c => ({ ...c, label: 'clue' })),
      ...s.switches.filter(x => !x.on).map(x => ({ ...x, label: 'switch' })),
      ...s.orbs.filter(o => !o.taken).map(o => ({ ...o, label: 'orb' })),
    ].filter(t => bfsPath(s, t));
    if (!targets.length) break;
    targets.sort((a, b) => bfsPath(s, a).length - bfsPath(s, b).length);
    goTo(s, targets[0], targets[0].label);
  }
  goTo(s, s.exit, 'exit');
  console.log('Level ' + (levelIdx + 1) + ': ' + s.def.name + ' -> ' + s.mode +
    ' score=' + s.score + ' revealed=' + s.revealed + '/' + s.hidden.size +
    ' clues=' + (s.clues.length - G.cluesLeft()) + '/' + s.clues.length +
    ' timeLeft=' + s.timeLeft.toFixed(1) + ' energy=' + s.energy.toFixed(1));
  if (s.mode !== 'won') throw new Error('Level ' + (levelIdx + 1) + ' not won: ' + s.mode);
}

play(0);
play(1);
console.log('All checks passed');
