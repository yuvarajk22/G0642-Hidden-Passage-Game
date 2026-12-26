# Hidden Passage (G0642)

A 2D adventure puzzle built with HTML5 Canvas and plain JavaScript. No build step: open `index.html`.

## Goal
Identify subtle visual patterns that reveal secret paths. A faint ◆ diamond pattern marks a hidden passage you can walk through; a faint ✕ cross is a decoy wall. Collect every pattern clue to unseal the exit, then reach it before time runs out.

## Controls
| Action | Input |
|---|---|
| Move | WASD / arrow keys |
| Pause / restart | P / R |
| Pick level | 1 / 2 |
| Start / continue | Enter or click |

## Levels
- **Level 1: Guided Passage** — two hidden passages, two decoys, three clues, generous timer.
- **Level 2: Switches & Scarcity** — floor switches open gates, revealing passages costs energy, energy drains over time and is capped; grab ⚡ orbs to refuel.

## Scoring
Reveal a passage +100 · clue +150 · switch +75 · time bonus +5 per second left.

## Test
`node tests/playthrough.js` plays both levels headlessly to a win.
`node tests/smoke.js` checks every referenced file exists and parses.
