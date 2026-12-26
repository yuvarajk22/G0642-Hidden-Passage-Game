G.lose = function (reason) {
  const s = G.state;
  if (s.mode !== 'playing') return;
  s.mode = 'lost';
  s.loseReason = reason;
  G.beep(220);
};
G.objective = function () {
  const s = G.state;
  const parts = ['Clues ' + (s.clues.length - G.cluesLeft()) + '/' + s.clues.length,
    'Revealed ' + s.revealed + '/' + s.hidden.size];
  if (s.switches.length) parts.push('Switches ' + s.switches.filter(x => x.on).length + '/' + s.switches.length);
  return parts.join('   ');
};
