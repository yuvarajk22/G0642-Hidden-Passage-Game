G.burst = function (x, y, color) {
  const s = G.state;
  if (!s) return;
  for (let i = 0; i < 16; i++) {
    const a = Math.random() * Math.PI * 2, v = 40 + Math.random() * 110;
    s.particles.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 0.55, color });
  }
};
G.updateParticles = function (dt) {
  const s = G.state;
  s.particles = s.particles.filter(p => (p.life -= dt) > 0);
  for (const p of s.particles) { p.x += p.vx * dt; p.y += p.vy * dt; }
};
G.drawParticles = function (ctx) {
  for (const p of G.state.particles) {
    ctx.globalAlpha = Math.max(0, p.life * 1.6);
    ctx.fillStyle = p.color;
    ctx.fillRect(p.x - 3, p.y - 3, 6, 6);
  }
  ctx.globalAlpha = 1;
};
