# Testing

- `node tests/playthrough.js` — loads the real game scripts in a VM, simulates keyboard input, pathfinds to every clue, switch and orb, and must win both levels.
- `node tests/smoke.js` — verifies every file referenced by `index.html` exists and every script parses.
- Manual check: open `index.html`, press Enter, walk into a faint ◆ diamond wall tile in Level 1 and confirm it reveals; walk into a ✕ decoy and confirm it stays solid.
