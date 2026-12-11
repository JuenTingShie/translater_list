// Writes <module>.json here from any of Chinese Wikipedia's conversion groups
// (Module:CGroup/*, CC BY-SA 4.0): mainland → Taiwan terms that OpenCC's phrase
// table misses. Each rule carries its entry's English term as `when`, so the
// add-on applies it only where the source text uses that term.
// Run: npm run update-cgroup-terms -- Math Physics   (module names, fetched as Module:CGroup/<name>)
//      npm run update-cgroup-terms                   (no names: refresh the lists already here)
import { existsSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import * as OpenCC from 'opencc-js';

const PAGE_PREFIX = 'Module:CGroup/';
const API = 'https://zh.wikipedia.org/w/api.php?action=query&prop=revisions&rvprop=ids|content&rvslots=main&format=json&formatversion=2&titles=';
/** A module that only forwards to another one: `return require('Module:CGroup/Medicine')`. */
const FORWARD = /require\s*\(?\s*(?:\[\[|['"])\s*(?:Module|模块|模組):CGroup\/([^\]'"]+)/;
/** How many forwards to follow before giving up on a loop. */
const MAX_FORWARDS = 3;
/** The API answers 429 to a burst of requests: wait this long (ms) before each fetch, and again before each retry. */
const REQUEST_GAP_MS = 2000;
const RETRY_GAP_MS = 20000;
const MAX_TRIES = 4;
/** Variants whose wording is the mainland source, and the ones that give the Taiwan wording, by preference. */
const MAINLAND = ['zh-cn', 'zh-hans', 'zh'];
const TAIWAN = ['zh-tw', 'zh-hant'];
/** Single-character finds would change far too much ordinary text. */
const MIN_FIND_CHARS = 2;

// The add-on's Simplified → Traditional output is this same conversion, so finds are matched in that form. Its
// English → Traditional output (zh-Hant model, then tw → twp) shares the phrase table, but matches only where the
// model writes the same characters (it writes 帳, so finds with 賬 stay Simplified-page only).
const toTaiwan = OpenCC.Converter({ from: 'cn', to: 'twp' });

/** Turns one module's Lua source into [english, find, replace] rules; the first rule for a term and wording wins. */
function rulesFrom(lua) {
  const terms = new Map();
  const add = (english, mainland, taiwan) => {
    const find = toTaiwan(mainland.trim());
    const replace = taiwan.trim();
    const key = JSON.stringify([english, find]);
    if ([...find].length >= MIN_FIND_CHARS && replace && find !== replace && !terms.has(key)) terms.set(key, [english, find, replace]);
  };

  // Item('english', 'zh-cn:回调; zh-tw:回呼;') or one-way rules: 'source=>zh-tw:target;'.
  // Item(nil, …) entries only guard other conversions and have no English term to key on.
  for (const [, key, rules] of lua.matchAll(/Item\('([^']+)'\s*,\s*'([^']*)'\s*\)/g)) {
    // Some keys are wiki links, [[:en:Term|Term]] or [[中文名|Term]]; the source text only has the label.
    const english = key.replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1');
    const both = {};
    for (const segment of rules.split(';').map((s) => s.trim()).filter(Boolean)) {
      const m = /^(?:(.+?)=>)?\s*(zh(?:-[a-z]+)?)\s*:(.*)$/.exec(segment);
      if (!m) continue;
      const [, source, variant, value] = m;
      if (source) {
        if (TAIWAN.includes(variant)) add(english, source, value);
      } else both[variant] ??= value;
    }
    const taiwan = TAIWAN.map((v) => both[v]).find(Boolean);
    if (taiwan) for (const v of MAINLAND) if (both[v]) add(english, both[v], taiwan);
  }
  return [...terms.values()].sort(([a], [b]) => a.localeCompare(b));
}

/** Fetches Module:CGroup/<module>, following modules that only forward to another one. */
async function fetchModule(module, forwards = 0) {
  let res;
  for (let tries = 1; ; tries++) {
    await new Promise((resolve) => setTimeout(resolve, tries === 1 ? REQUEST_GAP_MS : RETRY_GAP_MS));
    res = await fetch(API + encodeURIComponent(PAGE_PREFIX + module), { headers: { 'User-Agent': 'bilingual-translator-update-script' } });
    if (res.ok) break;
    if (res.status !== 429 || tries >= MAX_TRIES) throw new Error(`${PAGE_PREFIX}${module}: HTTP ${res.status}`);
  }
  const page = (await res.json()).query.pages[0];
  if (!page.revisions) throw new Error(`${PAGE_PREFIX}${module}: no such module`);
  const { revid, slots } = page.revisions[0];
  const rules = rulesFrom(slots.main.content);
  if (rules.length) return { module, revid, rules };
  const target = FORWARD.exec(slots.main.content)?.[1];
  if (!target || forwards >= MAX_FORWARDS) throw new Error(`${PAGE_PREFIX}${module}: no rules found`);
  return fetchModule(target.trim(), forwards + 1);
}

// `Math`, `CGroup/Math` and `Module:CGroup/Math` all name the same module.
const bareName = (input) => input.replace(/^(?:Module|模块|模組):/, '').replace(/^CGroup\//, '').trim();
const fileFor = (name) => `${name.toLowerCase().replace(/\s+/g, '-')}.json`;
const here = new URL('.', import.meta.url);

/** { name as given, file } for each list to write: the arguments, or the generated lists that exist. */
const targets = process.argv.length > 2
  ? process.argv.slice(2).map((arg) => ({ name: bareName(arg) }))
  : readdirSync(here)
      .filter((f) => f.endsWith('.json') && f !== 'index.json')
      .map((file) => ({ name: bareName(JSON.parse(readFileSync(new URL(file, here), 'utf8')).homepage.split(PAGE_PREFIX)[1]), file }));

for (const target of targets) {
  const file = target.file ?? fileFor(target.name);
  const { module, revid, rules } = await fetchModule(target.name);
  // A list that is already here keeps the name it shows on the settings page, which may have been translated by hand.
  const name = existsSync(new URL(file, here)) ? JSON.parse(readFileSync(new URL(file, here), 'utf8')).name : `Wikipedia CGroup/${module}`;
  const list = {
    name,
    description: `改編自中文維基百科 Module:CGroup/${module}（revision ${revid}），由其貢獻者編寫。每一條只在原文出現對應的英文術語時才取代。`,
    license: 'CC BY-SA 4.0',
    homepage: `https://zh.wikipedia.org/wiki/${PAGE_PREFIX}${module}`,
    to: 'zh-Hant',
    entries: rules.map(([english, find, replace]) => ({ find, replace, when: english })),
  };
  writeFileSync(new URL(file, here), JSON.stringify(list, null, 2) + '\n');
  console.log(`${file}: ${list.entries.length} terms from Module:CGroup/${module} revision ${revid}`);
}
