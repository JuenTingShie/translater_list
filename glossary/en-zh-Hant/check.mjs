// Checks the hand-edited glossaries: every entry has what the add-on needs,
// and every regex entry turns its example into the expected text.
// Run: npm test
import { readdirSync, readFileSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const problems = [];

// Node has no (?i:...) group; a wrapper around the whole pattern becomes the i flag.
function compile(source) {
  const m = source.match(/^\(\?i:(.*)\)$/s);
  return new RegExp(m ? m[1] : source, m ? 'i' : '');
}

const files = readdirSync(here).filter((f) => f.endsWith('.json') && f !== 'package.json');
let count = 0;
for (const file of files) {
  const list = JSON.parse(readFileSync(new URL(file, here), 'utf8'));
  if (!list.from || !list.to) problems.push(`${file}: needs from and to`);
  count += list.entries.length;
  for (const [i, e] of list.entries.entries()) {
    const at = `${file} entry ${i + 1} (${e.source})`;
    if (!e.source || typeof e.target !== 'string') {
      problems.push(`${at}: needs source and target`);
      continue;
    }
    if (!e.regex) continue;
    let re;
    try {
      re = compile(e.source);
    } catch (err) {
      problems.push(`${at}: bad regex (${err.message})`);
      continue;
    }
    if (!e.example || !re.test(e.example)) problems.push(`${at}: example must match source`);
    else if (e.example.replace(re, e.target) !== e.expected) {
      problems.push(`${at}: example becomes "${e.example.replace(re, e.target)}", expected "${e.expected}"`);
    }
  }
}

for (const p of problems) console.error(p);
const status = problems.length ? `${problems.length} problems` : 'ok';
console.log(`${files.length} glossaries ${count} entries: ${status}`);
process.exit(problems.length ? 1 : 0);
