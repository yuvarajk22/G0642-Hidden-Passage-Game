G.drawScreens = function (ctx) {
  const s = G.state;
  if (s.mode === 'playing') return;
  ctx.fillStyle = 'rgba(10,12,20,0.78)';
  ctx.fillRect(0, G.TOP, G.W, G.H - G.TOP);
  ctx.textAlign = 'center';
  ctx.fillStyle = '#e8ecf8'; ctx.font = 'bold 42px system-ui';
  const title = { menu: 'Hidden Passage', paused: 'Paused', won: 'Passage Found!', lost: 'Lost in the Walls' }[s.mode];
  ctx.fillText(title, G.W / 2, 250);
  ctx.font = '19px system-ui'; ctx.fillStyle = '#c6cfe8';
  const lines = s.mode === 'menu' ? G.tutorialLines()
    : s.mode === 'paused' ? ['Press P to resume, R to restart.']
    : s.mode === 'won' ? [
        s.levelIdx === 0 ? 'Level 1 cleared. Level 2 adds switches and an energy cap.' : 'Both levels cleared. You read every pattern.',
        'Score: ' + s.score,
        s.levelIdx === 0 ? 'Press Enter or click for Level 2.' : 'Press Enter or click to play again.']
    : [s.loseReason || 'Try again.', 'Score: ' + s.score, 'Press Enter or click to retry.'];
  lines.forEach((line, i) => ctx.fillText(line, G.W / 2, 300 + i * 32));
  ctx.textAlign = 'left';
};
