// Regenerates it-terms.json from Chinese Wikipedia's IT
// conversion group (Module:CGroup/IT, CC BY-SA 4.0): mainland → Taiwan computing
// terms that OpenCC's phrase table misses. Each rule carries its entry's English
// term as `when`, so the add-on applies it only where the source text uses that
// term. Run: npm run update-it-terms
import { writeFileSync } from 'node:fs';
import * as OpenCC from 'opencc-js';

const PAGE = 'Module:CGroup/IT';
const API = `https://zh.wikipedia.org/w/api.php?action=query&prop=revisions&titles=${encodeURIComponent(PAGE)}&rvprop=ids|content&rvslots=main&format=json&formatversion=2`;
/** Variants whose wording is the mainland source, and the ones that give the Taiwan wording, by preference. */
const MAINLAND = ['zh-cn', 'zh-hans', 'zh'];
const TAIWAN = ['zh-tw', 'zh-hant'];
/** Single-character finds would change far too much ordinary text. */
const MIN_FIND_CHARS = 2;

const res = await fetch(API, { headers: { 'User-Agent': 'bilingual-translator-update-script' } });
const page = (await res.json()).query.pages[0];
const { revid, slots } = page.revisions[0];
const lua = slots.main.content;

// The translator's output has been through this same conversion, so finds are matched in that form.
const toTaiwan = OpenCC.Converter({ from: 'cn', to: 'twp' });
/** [english, find] → [english, find, replace]; the first rule for a term and wording wins. */
const terms = new Map();
const add = (english, mainland, taiwan) => {
  const find = toTaiwan(mainland.trim());
  const replace = taiwan.trim();
  const key = JSON.stringify([english, find]);
  if ([...find].length >= MIN_FIND_CHARS && replace && find !== replace && !terms.has(key)) terms.set(key, [english, find, replace]);
};

// Item('english', 'zh-cn:回调; zh-tw:回呼;') or one-way rules: 'source=>zh-tw:target;'.
// Item(nil, …) entries only guard other conversions and have no English term to key on.
for (const [, english, rules] of lua.matchAll(/Item\('([^']+)'\s*,\s*'([^']*)'\s*\)/g)) {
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

const sorted = [...terms.values()].sort(([a], [b]) => a.localeCompare(b));
const list = {
  name: '資訊科技用語（Wikipedia CGroup/IT）',
  description: `改編自中文維基百科 Module:CGroup/IT（revision ${revid}），由其貢獻者編寫。每一條只在原文出現對應的英文術語時才取代。`,
  license: 'CC BY-SA 4.0',
  homepage: `https://zh.wikipedia.org/wiki/${PAGE}`,
  to: 'zh-Hant',
  entries: sorted.map(([english, find, replace]) => ({ find, replace, when: english })),
};
writeFileSync(new URL('it-terms.json', import.meta.url), JSON.stringify(list, null, 2) + '\n');
console.log(`${list.entries.length} terms from revision ${revid}`);
