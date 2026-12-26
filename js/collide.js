G.isSolidTile = function (tx, ty) {
  const s = G.state, key = tx + ',' + ty;
  if (tx < 0 || ty < 0 || tx >= G.COLS || ty >= G.ROWS) return true;
  if (s.walls.has(key)) return true;
  return s.gates.some(g => g.tx === tx && g.ty === ty && !g.open);
};
G.collides = function (x, y, r) {
  const min = G.tileAt(x - r, y - r), max = G.tileAt(x + r, y + r);
  for (let ty = min.ty; ty <= max.ty; ty++) for (let tx = min.tx; tx <= max.tx; tx++) {
    if (!G.isSolidTile(tx, ty)) continue;
    const nx = G.clamp(x, tx * G.TILE, tx * G.TILE + G.TILE);
    const ny = G.clamp(y, G.TOP + ty * G.TILE, G.TOP + ty * G.TILE + G.TILE);
    if ((x - nx) ** 2 + (y - ny) ** 2 < r * r) return true;
  }
  return false;
};
G.moveAxis = function (dx, dy) {
  const p = G.state.player;
  if (!G.collides(p.x + dx, p.y + dy, p.r)) { p.x += dx; p.y += dy; }
};
