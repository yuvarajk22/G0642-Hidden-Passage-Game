G.updateExit = function () {
  const s = G.state;
  if (!s.exit || s.mode !== 'playing') return;
  if (Math.hypot(s.player.x - s.exit.x, s.player.y - s.exit.y) < 26) {
    if (G.cluesLeft() > 0) {
      s.message = 'The exit is sealed - collect every pattern clue first.';
      s.messageTime = 2;
      return;
    }
    s.score += Math.round(s.timeLeft) * 5;
    s.mode = 'won';
    G.beep(990);
  }
};
G.drawExit = function (ctx) {
  const s = G.state, e = s.exit;
  if (!e) return;
  const open = G.cluesLeft() === 0;
  ctx.fillStyle = open ? '#2ec4b6' : '#5a627a';
  ctx.beginPath(); ctx.arc(e.x, e.y, 16 + Math.sin(s.time * 4) * 2, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#10131c'; ctx.font = 'bold 15px system-ui'; ctx.textAlign = 'center';
  ctx.fillText(open ? 'EXIT' : '🔒', e.x, e.y + 5);
};
