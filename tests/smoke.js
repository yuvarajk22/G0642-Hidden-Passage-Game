// Smoke test: every file referenced by index.html exists and every
// referenced script parses. Run with: node tests/smoke.js
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const root = path.join(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const refs = [...html.matchAll(/(?:src|href)="([^"]+)"/g)]
  .map(m => m[1])
  .filter(r => !/^(https?:|data:|#)/.test(r));

let failed = false;
for (const ref of refs) {
  const file = path.join(root, ref);
  if (!fs.existsSync(file)) {
    console.error('MISSING', ref);
    failed = true;
    continue;
  }
  if (ref.endsWith('.js')) {
    try {
      new vm.Script(fs.readFileSync(file, 'utf8'), { filename: ref });
      console.log('OK', ref);
    } catch (e) {
      console.error('SYNTAX ERROR', ref, e.message);
      failed = true;
    }
  } else {
    console.log('OK', ref);
  }
}
if (failed) process.exit(1);
console.log('All checks passed');
