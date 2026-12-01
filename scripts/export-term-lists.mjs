// Turns the translator add-on's built-in wording rules into term lists that its
// settings page can subscribe to (譯文取代 → 訂閱網址) or import.
//
// Usage: node scripts/export-term-lists.mjs [rulesDir] [outDir]
//   rulesDir  the add-on repo's rules/ folder (default: ../../translater/rules, a checkout next to this one)
//   outDir    where to write the lists (default: ../replacements/zh-Hant)
// Relative paths are taken from this script's folder.
//
// Writes:
//   zh-tw-terms.json     Taiwan wording that OpenCC misses (rules/zh-tw-terms.json)
//   zh-tw-it-terms.json  Wikipedia's IT conversion group (rules/zh-tw-it-terms.json), each rule
//                        with `when`: it applies only where the source uses the English term.
// To refresh the IT list, first run `npm run update-it-terms` in the add-on repo, then this.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const rulesDir = resolve(here, process.argv[2] ?? '../../translater/rules');
const outDir = resolve(here, process.argv[3] ?? '../replacements/zh-Hant');
const read = (name) => JSON.parse(readFileSync(resolve(rulesDir, name), 'utf8'));
const write = (name, list) => {
  writeFileSync(resolve(outDir, name), `${JSON.stringify(list, null, 2)}\n`);
  console.log(`${name}: ${list.entries.length} entries`);
};

const taiwan = read('zh-tw-terms.json');
write('zh-tw-terms.json', {
  name: '台灣用語補充',
  description: 'OpenCC 台灣詞彙表沒有涵蓋、但機器翻譯常出現的大陸用語，以 OpenCC 轉換後的繁體字形比對。',
  to: 'zh-Hant',
  entries: taiwan.map(({ find, replace }) => ({ find, replace })),
});

const it = read('zh-tw-it-terms.json');
write('zh-tw-it-terms.json', {
  name: '資訊科技用語（Wikipedia CGroup/IT）',
  description: `改編自中文維基百科 Module:CGroup/IT（revision ${it.revision}），由其貢獻者編寫。每一條只在原文出現對應的英文術語時才取代。`,
  license: 'CC BY-SA 4.0',
  homepage: it.source,
  to: 'zh-Hant',
  entries: it.terms.map(([english, find, replace]) => ({ find, replace, when: english })),
});
