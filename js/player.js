G.updatePlayer = function (dt) {
  const s = G.state, p = s.player, a = G.axis();
  const len = Math.hypot(a.x, a.y) || 1;
  const vx = a.x / len * G.CFG.playerSpeed, vy = a.y / len * G.CFG.playerSpeed;
  if (a.x) p.face = Math.sign(a.x);
  G.moveAxis(vx * dt, 0);
  G.moveAxis(0, vy * dt);
};
G.drawPlayer = function (ctx) {
  const p = G.state.player;
  ctx.fillStyle = '#ffd166';
  ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#20263a';
  ctx.beginPath(); ctx.arc(p.x + p.face * 5, p.y - 3, 3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#fff3c4'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(p.x, p.y, p.r + 3, 0, Math.PI * 2); ctx.stroke();
};
