# 譯文取代：繁體中文（zh-Hant）

目標語言是繁體中文的譯文取代清單。檔案格式見 [replacements/README.md](../README.md)。

## 清單

| 檔案 | 內容 | 授權 |
|---|---|---|
| [terms.json](terms.json) | OpenCC 台灣詞彙表沒有涵蓋、但機器翻譯常出現的大陸用語（14 筆） | — |
| [it-terms.json](it-terms.json) | 資訊科技用語，改編自中文維基百科 [Module:CGroup/IT](https://zh.wikipedia.org/wiki/Module:CGroup/IT)（920 筆）。每一筆只在原文出現對應的英文術語時才取代 | CC BY-SA 4.0 |

訂閱網址：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/terms.json
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/it-terms.json
```

## 從舊版擴充功能升級

舊版的擴充功能內建台灣用語，也有「資訊科技用詞」勾選框。新版把這兩份拿掉了，改成上面兩份清單：升級後請在「譯文取代」下方訂閱 `terms.json`；以前有勾選「資訊科技用詞」的話，也訂閱 `it-terms.json`，並把它排在 `terms.json` **上面**（可以拖曳或用 ↑ 調整）。這樣就會恢復原本的用語修正。

為什麼要這樣排：訂閱的清單越上面越優先，而舊版是讓兩份規則一起比、較長的優先。IT 規則都帶有原文條件，而且比較長，排在上面時結果就跟舊版相同，例如原文是 Social account 時，「社交賬號」會換成「社群帳號」。如果把 `terms.json` 排在上面，它的「賬」會先搶走這幾個字，結果就變成「社交帳號」。

## 維護

這個資料夾就是這兩份清單的來源，不再從擴充功能轉出。以下指令都在這個資料夾執行（`cd replacements/zh-Hant`），依賴和 `package.json` 也只在這裡：

```sh
npm install
npm run update-it-terms   # 更新 IT 用語（執行 update-it-terms.mjs）
npm test                  # 檢查兩份清單（執行 check.mjs）
```

- `terms.json` 手動編輯。每一筆除了 `find`、`replace`，還要寫 `example`（含有 `find` 的例句）和 `expected`（套用後的句子），`note`（為什麼這樣換）可省略。擴充功能讀檔時會忽略 `example`、`expected`、`note`。
  - `find` 要寫成**經過 OpenCC `cn → twp` 轉換後**的繁體寫法，因為擴充功能是在轉換之後比對。例如簡體的「账户」會先變成「賬戶」，所以要寫「賬」。可以用 `node -e "import('opencc-js').then(O => console.log(O.Converter({ from: 'cn', to: 'twp' })('账户')))"` 確認。
  - 規則會套用在所有譯文上、沒有語境判斷。一個詞有多種意思時，改用帶上下文的詞組，例如「第三季度」而不是「季度」；或加上 `when`，只在原文出現某個英文詞時才換。
  - `replace` 是英文時（例如「谷歌」→「Google」），擴充功能會自動和前後的中文隔一個空格，`expected` 要照這樣寫。
- `it-terms.json` 不要手動修改，用 `npm run update-it-terms` 從中文維基百科重新抓取產生。
- `npm test` 檢查：每一筆都有必要的欄位，`terms.json` 的例句含有 `find`、`expected` 含有 `replace`。

新增外部詞表時，先確認授權：CC BY-SA 的資料放在獨立檔案並沿用同一授權，寫一支產生腳本放在檔案旁邊（像 `update-it-terms.mjs`），不要手動複製貼上，並在下方「授權」寫明來源。

## 授權

`it-terms.json` 改編自中文維基百科 Module:CGroup/IT，由其貢獻者編寫，依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 授權；轉換方式是把每個大陸用語經過 OpenCC 的 `cn → twp` 轉換，再與模組中的台灣用語配對。改編後的清單以相同授權分享。
