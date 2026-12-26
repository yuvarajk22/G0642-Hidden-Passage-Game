G.levels[1] = {
  name: 'Level 2: Switches & Scarcity', time: 95, energy: 70, drain: true,
  intro: 'Energy is capped. Flip both switches, spend reveals wisely.',
  map: G.buildMap([
    ...G.vWall(6, { 3: 'H', 9: 'D' }),
    ...G.vWall(12, { 6: 'G', 2: 'D' }),
    ...G.vWall(18, { 6: 'G', 10: 'D' }),
    ['#', 13, 3], ['#', 14, 3], ['H', 15, 3], ['#', 16, 3], ['#', 17, 3],
    ['S', 1, 1], ['*', 3, 10], ['o', 4, 2],
    ['T', 9, 11], ['*', 9, 2], ['o', 11, 10],
    ['T', 15, 11], ['*', 15, 1], ['o', 17, 8],
    ['*', 20, 2], ['E', 22, 11],
  ]),
};
