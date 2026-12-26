G.buildMap = function (marks) {
  const grid = Array.from({ length: G.ROWS }, (_, ty) =>
    Array.from({ length: G.COLS }, (_, tx) =>
      (tx === 0 || ty === 0 || tx === G.COLS - 1 || ty === G.ROWS - 1) ? '#' : '.'));
  for (const [ch, tx, ty] of marks) grid[ty][tx] = ch;
  return grid.map(r => r.join(''));
};
G.vWall = function (tx, except) {
  const marks = [];
  for (let ty = 1; ty < G.ROWS - 1; ty++) if (!except[ty]) marks.push(['#', tx, ty]);
  for (const [ty, ch] of Object.entries(except)) marks.push([ch, tx, Number(ty)]);
  return marks;
};
G.levels[0] = {
  name: 'Level 1: Guided Passage', time: 120, energy: 100, drain: false,
  intro: 'Diamond patterns hide real passages. Crosses are decoys.',
  map: G.buildMap([
    ...G.vWall(7, { 4: 'H', 8: 'D' }),
    ...G.vWall(15, { 8: 'H', 3: 'D' }),
    ['S', 1, 1], ['*', 3, 2], ['*', 11, 6], ['*', 19, 3], ['E', 22, 11],
    ['#', 3, 6], ['#', 4, 6], ['#', 11, 2], ['#', 12, 2], ['#', 19, 8], ['#', 20, 8],
  ]),
};
