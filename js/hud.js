G.drawHud = function (ctx) {
  const s = G.state;
  ctx.fillStyle = '#10131c'; ctx.fillRect(0, 0, G.W, G.TOP);
  ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 19px system-ui'; ctx.textAlign = 'left';
  ctx.fillText('Hidden Passage', 16, 28);
  ctx.font = '15px system-ui'; ctx.fillStyle = '#aeb8d8';
  ctx.fillText(s.def.name, 16, 54);
  ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 17px system-ui';
  ctx.fillText('Score ' + s.score, 330, 30);
  ctx.fillText('Time ' + G.formatTime(Math.max(0, s.timeLeft)), 470, 30);
  ctx.fillText('Energy ' + Math.ceil(s.energy), 590, 30);
  ctx.fillStyle = s.energy < 25 ? '#ff6b6b' : '#2ec4b6';
  ctx.fillRect(590, 40, Math.max(0, s.energy) * 1.4, 9);
  ctx.strokeStyle = '#39415e'; ctx.strokeRect(590, 40, 140, 9);
  ctx.fillStyle = '#aeb8d8'; ctx.font = '15px system-ui';
  ctx.fillText(G.objective(), 330, 54);
  ctx.fillText('WASD move · P pause · R restart · 1/2 level', 650, 68);
  if (s.messageTime > 0 && s.mode === 'playing') {
    ctx.fillStyle = 'rgba(16,19,28,0.85)';
    ctx.fillRect(180, G.H - 44, 600, 32);
    ctx.fillStyle = '#ffe9a8'; ctx.font = '16px system-ui'; ctx.textAlign = 'center';
    ctx.fillText(s.message, G.W / 2, G.H - 22);
    ctx.textAlign = 'left';
  }
};
