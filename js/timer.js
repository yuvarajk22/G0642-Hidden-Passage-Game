G.updateTimer = function (dt) {
  const s = G.state;
  s.timeLeft -= dt;
  if (s.timeLeft <= 0) { s.timeLeft = 0; G.lose('Time ran out.'); }
};
G.formatTime = (t) => Math.floor(t / 60) + ':' + String(Math.floor(t % 60)).padStart(2, '0');
