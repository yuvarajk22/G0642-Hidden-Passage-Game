G.updateResources = function (dt) {
  const s = G.state;
  if (s.def.drain) s.energy -= G.CFG.energyDrain * dt;
  for (const o of s.orbs) {
    if (!o.taken && Math.hypot(s.player.x - o.x, s.player.y - o.y) < 24) {
      o.taken = true;
      s.energy = Math.min(100, s.energy + G.CFG.orbEnergy);
      s.message = 'Energy orb +' + G.CFG.orbEnergy;
      s.messageTime = 2;
      G.burst(o.x, o.y, '#8ecae6');
      G.beep(740);
    }
  }
  if (s.energy <= 0) { s.energy = 0; G.lose('Your light ran out of energy.'); }
};
