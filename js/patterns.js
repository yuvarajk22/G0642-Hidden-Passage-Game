G.updatePatterns = function () {
  const s = G.state, t = G.tileAt(s.player.x, s.player.y);
  const h = s.hidden.get(t.tx + ',' + t.ty);
  if (h && !h.revealed) {
    h.revealed = true;
    s.revealed++;
    s.score += G.CFG.revealScore;
    if (s.def.drain) s.energy -= G.CFG.revealCost;
    s.message = 'Hidden passage revealed! +' + G.CFG.revealScore;
    s.messageTime = 2.5;
    G.burst(s.player.x, s.player.y, '#7bf1a8');
    G.beep(660);
  }
  for (const c of s.clues) {
    if (!c.taken && Math.hypot(s.player.x - c.x, s.player.y - c.y) < 26) {
      c.taken = true;
      s.score += G.CFG.clueScore;
      s.message = 'Pattern clue collected! +' + G.CFG.clueScore;
      s.messageTime = 2.5;
      G.burst(c.x, c.y, '#ffd166');
      G.beep(880);
    }
  }
};
G.cluesLeft = () => G.state.clues.filter(c => !c.taken).length;
