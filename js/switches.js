G.updateSwitches = function () {
  const s = G.state;
  s.switches.forEach((sw, i) => {
    if (!sw.on && Math.hypot(s.player.x - sw.x, s.player.y - sw.y) < 24) {
      sw.on = true;
      if (s.gates[i]) s.gates[i].open = true;
      s.score += G.CFG.switchScore;
      s.message = 'Switch flipped - a gate opened! +' + G.CFG.switchScore;
      s.messageTime = 2.5;
      G.burst(sw.x, sw.y, '#8ecae6');
      G.beep(520);
    }
  });
};
