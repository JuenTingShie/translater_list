# translater_list

給 [translater](https://github.com/JuenTingShie/translater)（雙語離線翻譯 Firefox 擴充功能）用的對應表。在擴充功能設定頁的「自訂詞彙表」或「譯文取代」下方貼上檔案的 raw 網址即可訂閱；之後按「更新」才會重新抓取，不會在背景連網。

## 清單

| 檔案 | 種類 | 內容 | 授權 |
|---|---|---|---|
| [replacements/zh-Hant/zh-tw-terms.json](replacements/zh-Hant/zh-tw-terms.json) | 譯文取代 | OpenCC 台灣詞彙表沒有涵蓋、但機器翻譯常出現的大陸用語（14 筆） | — |
| [replacements/zh-Hant/zh-tw-it-terms.json](replacements/zh-Hant/zh-tw-it-terms.json) | 譯文取代 | 資訊科技用語，改編自中文維基百科 [Module:CGroup/IT](https://zh.wikipedia.org/wiki/Module:CGroup/IT)（920 筆）。每一筆只在原文出現對應的英文術語時才取代 | CC BY-SA 4.0 |

訂閱網址：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/zh-tw-terms.json
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/zh-tw-it-terms.json
```

資料夾依清單種類和目標語言分類：`replacements/<目標語言>/` 放譯文取代，詞彙表日後放在 `glossary/<來源語言>-<目標語言>/`。

## 重新產生

這兩份清單由 translater repo 的 `rules/` 轉出來。把兩個 repo clone 在同一層後執行：

```sh
# 要更新 IT 用語時，先在 translater 裡從 Wikipedia 重新抓取
(cd ../translater && npm run update-it-terms)
node scripts/export-term-lists.mjs
```

也可以指定路徑：`node scripts/export-term-lists.mjs <rules 資料夾> <輸出資料夾>`。

## 檔案格式

一個檔案只放一種清單（詞彙表或譯文取代），依副檔名 `.json`、`.yaml`/`.yml`、`.csv` 判斷格式。語言一定要寫在檔案裡：可以整檔寫一次，再在個別筆數覆蓋。語言代碼用 `en`、`ja`、`zh-Hant` 等，`zh-TW`、`zh-CN` 這類別名也認得。

JSON 與 YAML 的結構相同。`name`、`description`、`license`、`homepage` 都是選填，會顯示在訂閱清單上：

```json
{
  "name": "我的 IT 詞彙",
  "license": "CC BY-SA 4.0",
  "from": "en",
  "to": "zh-Hant",
  "entries": [
    { "source": "Apple", "target": "蘋果公司" },
    { "source": "Kubernetes", "to": "keep" },
    { "source": "(?i:repo)", "target": "儲存庫", "regex": true }
  ]
}
```

```yaml
to: zh-Hant
entries:
  - { find: 視頻, replace: 影片 }
  - { find: 工程, replace: 專案, when: project }
  - { find: '(\d+)個字節', replace: '$1 位元組', regex: true }
```

- 詞彙表的欄位是 `from`、`to`、`source`、`target`、`regex`。`from: any` 表示任何來源語言，`to: keep` 表示保留原文不翻。
- 譯文取代的欄位是 `to`、`find`、`replace`、`when`、`regex`。
- `when` 是選填的原文條件：原文段落含有這個詞時才取代，例如原文有 project 才把「工程」換成「專案」。英文等拉丁文字不分大小寫、以完整單字比對；中文和日文只要包含就算。`when` 必須是文字，寫成陣列等其他型別的那一筆會被略過。同一個 `find` 同時有無條件規則和條件成立的規則時，條件成立的那條優先。
- CSV 的第一列是欄位名稱，例如 `to,find,replace,when,regex`。也可以直接用兩個語言代碼當標題，例如詞彙表的 `en,zh-TW`（DeepL、Google 和 WordPress 的詞彙表就是這種寫法），或譯文取代的 `zh-Hant,zh-Hant`；其餘欄位依名稱讀取（`when`、`regex`），沒有對應的欄位會被忽略。CSV 的 `regex` 欄填 `true`、`1` 或 `yes`。
- Regex 照寫的內容執行：區分大小寫，也不會自動加上整字邊界（需要時寫 `(?i:...)`、`\b`）。替換文字可以用 `$1`、`$<name>`。pattern 最長 200 字，會比對到空字串的不接受。
- 詞彙表的譯法不支援 `` $` `` 和 `$'`，會照字面保留。這兩個符號代表比對到的詞前後的整段原文，但譯法只用來取代那一個詞：放進去只會在譯文裡多出一段沒翻譯的原文，還可能帶進內部的佔位標記。譯文取代可以使用，因為它只看得到那一段譯文。
- 有問題的筆數（缺語言、欄位空白、regex 有誤、`when` 不是文字）會略過並顯示是哪幾列。檔案上限 2 MB、20,000 筆。
- 套用順序：自己在設定頁填的 > 訂閱（清單越上面越優先）> 擴充功能內建。重疊時先比優先順序，再比比對到的長度。

## 授權

`zh-tw-it-terms.json` 改編自中文維基百科 Module:CGroup/IT，由其貢獻者編寫，依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 授權；轉換方式是把每個大陸用語經過 OpenCC 的 `cn → twp` 轉換，再與模組中的台灣用語配對。改編後的清單以相同授權分享。
