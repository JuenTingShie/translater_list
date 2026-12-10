// Checks the keep lists: every regex compiles the way the add-on compiles it,
// matches what each example sentence says it keeps, and leaves the
// ordinary sentences in "nonMatches" alone.
// Run: npm test
import { readdirSync, readFileSync } from 'node:fs';

const here = new URL('.', import.meta.url);
const problems = [];

/** Longest pattern the add-on accepts (MAX_REGEX_LENGTH in translater's term-rules.ts). */
const MAX_REGEX_LENGTH = 200;
/** Texts the add-on tries a pattern on: one that matches nothing in any of them would be skipped. */
const EMPTY_MATCH_PROBES = ['', 'a', ' ', '中', '1'];

const files = readdirSync(here).filter((f) => f.endsWith('.json') && f !== 'package.json');
let count = 0;
for (const file of files) {
  const list = JSON.parse(readFileSync(new URL(file, here), 'utf8'));
  if (list.from !== 'any' || list.to !== 'keep') problems.push(`${file}: needs "from": "any" and "to": "keep"`);
  count += list.entries.length;
  for (const [i, e] of list.entries.entries()) {
    const at = `${file} entry ${i + 1} (${e.note ?? e.source})`;
    if (!e.source) {
      problems.push(`${at}: needs source`);
      continue;
    }
    if (!e.regex) {
      // Plain terms match whole words, any case; only the example sentence is checked.
      if (!e.example?.toLowerCase().includes(e.source.toLowerCase())) problems.push(`${at}: example must contain source`);
      continue;
    }
    if (e.source.length > MAX_REGEX_LENGTH) problems.push(`${at}: pattern is ${e.source.length} characters, the add-on takes ${MAX_REGEX_LENGTH}`);
    let re;
    try {
      // The add-on's flags: case-sensitive, Unicode.
      re = new RegExp(e.source, 'gu');
    } catch (err) {
      problems.push(`${at}: bad regex (${err.message})`);
      continue;
    }
    if (EMPTY_MATCH_PROBES.some((s) => new RegExp(e.source, 'u').exec(s)?.[0] === '')) problems.push(`${at}: matches empty text`);
    const sentences = e.sentences ?? [];
    if (!sentences.length || sentences.length !== e.matches?.length) problems.push(`${at}: needs sentences and one "matches" text for each`);
    for (const [j, sentence] of sentences.entries()) {
      const got = [...sentence.matchAll(re)].map((m) => m[0]);
      if (got.join(' | ') !== e.matches?.[j]) problems.push(`${at}: "${sentence}" keeps "${got.join(' | ')}", expected "${e.matches?.[j]}"`);
    }
    for (const sentence of e.nonMatches ?? []) {
      const got = [...sentence.matchAll(re)].map((m) => m[0]);
      if (got.length) problems.push(`${at}: "${sentence}" should keep nothing, keeps "${got.join(' | ')}"`);
    }
  }
}

for (const p of problems) console.error(p);
const status = problems.length ? `${problems.length} problems` : 'ok';
console.log(`${files.length} lists ${count} entries: ${status}`);
process.exit(problems.length ? 1 : 0);
