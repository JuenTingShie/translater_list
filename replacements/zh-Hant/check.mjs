// Checks the lists that are edited by hand or generated: every entry has what
// the add-on needs, and every Taiwan wording example shows its rule.
// Run: npm test
import { readFileSync } from 'node:fs';

const read = (path) => JSON.parse(readFileSync(new URL(path, import.meta.url), 'utf8'));
const problems = [];

const terms = read('terms.json');
for (const [i, e] of terms.entries.entries()) {
  const at = `terms.json entry ${i + 1} (${e.find})`;
  if (!e.find || typeof e.replace !== 'string') problems.push(`${at}: needs find and replace`);
  if (!e.example?.includes(e.find)) problems.push(`${at}: example must contain find`);
  if (!e.expected?.includes(e.replace)) problems.push(`${at}: expected must contain replace`);
}

const it = read('it-terms.json');
for (const [i, e] of it.entries.entries()) {
  if (!e.find || !e.replace || !e.when) problems.push(`it-terms.json entry ${i + 1}: needs find, replace and when`);
}

for (const p of problems) console.error(p);
console.log(`terms.json ${terms.entries.length}, it-terms.json ${it.entries.length} entries: ${problems.length ? `${problems.length} problems` : 'ok'}`);
process.exit(problems.length ? 1 : 0);
