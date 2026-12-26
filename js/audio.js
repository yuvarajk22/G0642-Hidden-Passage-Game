G.audioCtx = null;
G.beep = function (freq) {
  try {
    if (typeof window === 'undefined' || !window.AudioContext) return;
    G.audioCtx = G.audioCtx || new window.AudioContext();
    const ctx = G.audioCtx, osc = ctx.createOscillator(), gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.18);
    osc.connect(gain); gain.connect(ctx.destination);
    osc.start(); osc.stop(ctx.currentTime + 0.2);
  } catch (e) { /* audio is optional */ }
};
