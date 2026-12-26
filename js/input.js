if (typeof document !== 'undefined' && document.addEventListener) {
  document.addEventListener('keydown', (e) => {
    if (!G.input.keys[e.code]) G.input.pressed[e.code] = true;
    G.input.keys[e.code] = true;
    if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault();
  });
  document.addEventListener('keyup', (e) => { G.input.keys[e.code] = false; });
  document.addEventListener('click', (e) => { G.input.mouse = { x: e.clientX, y: e.clientY }; });
}
G.axis = function () {
  const k = G.input.keys;
  return {
    x: (k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0),
    y: (k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0),
  };
};
