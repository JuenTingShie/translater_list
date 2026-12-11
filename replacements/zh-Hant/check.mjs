// Checks the lists that are edited by hand or generated: every entry has what
// the add-on needs, and every Taiwan wording example shows its rule. Also checks
// the index files: what they name exists, and every generated list is in both.
// Run: npm test
import { existsSync, readdirSync, readFileSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const read = (path) => JSON.parse(readFileSync(new URL(path, here), 'utf8'));
const problems = [];
/** Index files: subscribing one subscribes every list it names. */
const INDEXES = ['index.json', 'cgroup/index.json'];
/** Most lists an index may name; the add-on refuses more (MAX_INDEX_LISTS). */
const MAX_INDEX_LISTS = 50;
const isList = (f) => f.endsWith('.json') && !f.startsWith('package') && f !== 'index.json';

// The hand-edited lists: every .json file here except the npm ones and the index.
const handLists = readdirSync(here).filter(isList);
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
const generated = readdirSync(new URL('cgroup/', here)).filter(isList);
let generatedCount = 0;
for (const file of generated) {
  const list = read(`cgroup/${file}`);
  generatedCount += list.entries.length;
  for (const [i, e] of list.entries.entries()) {
    if (!e.find || !e.replace || !e.when) problems.push(`${file} entry ${i + 1}: needs find, replace and when`);
  }
}

// Each index names lists by a path relative to itself, so the same file works from a fork or another branch.
const named = new Map();
for (const index of INDEXES) {
  if (!existsSync(new URL(index, here))) {
    problems.push(`${index}: missing`);
    continue;
  }
  const { lists } = read(index);
  if (!Array.isArray(lists) || lists.length > MAX_INDEX_LISTS) problems.push(`${index}: needs a lists array of at most ${MAX_INDEX_LISTS}`);
  const paths = new Set();
  for (const item of lists ?? []) {
    const url = new URL(item, new URL(index, here));
    const path = url.href.slice(here.href.length);
    if (/^[a-z]+:/i.test(item) || item.startsWith('/')) problems.push(`${index}: ${item} must be a relative path`);
    else if (!existsSync(url)) problems.push(`${index}: ${item} does not exist`);
    else if (read(path).lists) problems.push(`${index}: ${item} is an index; indexes cannot be nested`);
    paths.add(path);
  }
  named.set(index, paths);
}
for (const file of generated) {
  for (const [index, paths] of named) if (!paths.has(`cgroup/${file}`)) problems.push(`${index}: cgroup/${file} is not listed`);
}
for (const file of handLists) if (named.has('index.json') && !named.get('index.json').has(file)) problems.push(`index.json: ${file} is not listed`);

for (const p of problems) console.error(p);
console.log(`${handLists.length} hand-edited lists ${handCount} entries, ${generated.length} generated lists ${generatedCount} entries: ${problems.length ? `${problems.length} problems` : 'ok'}`);
process.exit(problems.length ? 1 : 0);
