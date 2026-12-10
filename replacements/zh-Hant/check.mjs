// Checks the lists that are edited by hand or generated: every entry has what
// the add-on needs, and every Taiwan wording example shows its rule.
// Run: npm test
import { readdirSync, readFileSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const read = (path) => JSON.parse(readFileSync(new URL(path, here), 'utf8'));
const problems = [];

// The hand-edited lists: every .json file here except the npm ones.
const handLists = readdirSync(here).filter((f) => f.endsWith('.json') && !f.startsWith('package'));
let handCount = 0;
for (const file of handLists) {
  const list = read(file);
  handCount += list.entries.length;
  for (const [i, e] of list.entries.entries()) {
    const at = `${file} entry ${i + 1} (${e.find})`;
    if (!e.find || typeof e.replace !== 'string') problems.push(`${at}: needs find and replace`);
    if (!e.example?.includes(e.find)) problems.push(`${at}: example must contain find`);
    if (!e.expected?.includes(e.replace)) problems.push(`${at}: expected must contain replace`);
  }
}

// The lists in cgroup/ are generated from Wikipedia's conversion groups and carry a source condition.
const generated = readdirSync(new URL('cgroup/', here)).filter((f) => f.endsWith('.json'));
let generatedCount = 0;
for (const file of generated) {
  const list = read(`cgroup/${file}`);
  generatedCount += list.entries.length;
  for (const [i, e] of list.entries.entries()) {
    if (!e.find || !e.replace || !e.when) problems.push(`${file} entry ${i + 1}: needs find, replace and when`);
  }
}

for (const p of problems) console.error(p);
console.log(`${handLists.length} hand-edited lists ${handCount} entries, ${generated.length} generated lists ${generatedCount} entries: ${problems.length ? `${problems.length} problems` : 'ok'}`);
process.exit(problems.length ? 1 : 0);
