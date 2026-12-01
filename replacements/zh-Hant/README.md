# 譯文取代：繁體中文（zh-Hant）

目標語言是繁體中文的譯文取代清單。檔案格式見 [replacements/README.md](../README.md)。

## 清單

| 檔案 | 內容 |
|---|---|
| [terms.json](terms.json) | OpenCC 台灣詞彙表沒有涵蓋、但機器翻譯常出現的大陸用語（14 筆），手動維護，沒有授權限制 |
| [cgroup/it.json](cgroup/it.json) | 資訊科技用語，改編自 [Module:CGroup/IT](https://zh.wikipedia.org/wiki/Module:CGroup/IT)（920 筆） |
| [cgroup/apple.json](cgroup/apple.json) | 蘋果用語，改編自 [Module:CGroup/Apple](https://zh.wikipedia.org/wiki/Module:CGroup/Apple)（84 筆） |
| [cgroup/astronomy.json](cgroup/astronomy.json) | 天文用語，改編自 [Module:CGroup/Astronomy](https://zh.wikipedia.org/wiki/Module:CGroup/Astronomy)（98 筆） |
| [cgroup/chemistry.json](cgroup/chemistry.json) | 化學用語，改編自 [Module:CGroup/Chemistry](https://zh.wikipedia.org/wiki/Module:CGroup/Chemistry)（135 筆） |
| [cgroup/communication.json](cgroup/communication.json) | 通信用語，改編自 [Module:CGroup/Communication](https://zh.wikipedia.org/wiki/Module:CGroup/Communication)（64 筆） |
| [cgroup/copyright.json](cgroup/copyright.json) | 著作權用語，改編自 [Module:CGroup/Copyright](https://zh.wikipedia.org/wiki/Module:CGroup/Copyright)（20 筆） |
| [cgroup/economics.json](cgroup/economics.json) | 經濟與金融用語，改編自 [Module:CGroup/Economics](https://zh.wikipedia.org/wiki/Module:CGroup/Economics)（258 筆） |
| [cgroup/electronics.json](cgroup/electronics.json) | 電子學用語，改編自 [Module:CGroup/Electronics](https://zh.wikipedia.org/wiki/Module:CGroup/Electronics)（142 筆） |
| [cgroup/lifesciences.json](cgroup/lifesciences.json) | 生命科學用語，改編自 [Module:CGroup/Lifesciences](https://zh.wikipedia.org/wiki/Module:CGroup/Lifesciences)（615 筆） |
| [cgroup/math.json](cgroup/math.json) | 數學用語，改編自 [Module:CGroup/Math](https://zh.wikipedia.org/wiki/Module:CGroup/Math)（230 筆） |
| [cgroup/medicine.json](cgroup/medicine.json) | 醫學用語，改編自 [Module:CGroup/Medicine](https://zh.wikipedia.org/wiki/Module:CGroup/Medicine)（147 筆） |
| [cgroup/military.json](cgroup/military.json) | 軍事用語，改編自 [Module:CGroup/Military](https://zh.wikipedia.org/wiki/Module:CGroup/Military)（122 筆） |
| [cgroup/philosophy.json](cgroup/philosophy.json) | 哲學用語，改編自 [Module:CGroup/Philosophy](https://zh.wikipedia.org/wiki/Module:CGroup/Philosophy)（6 筆） |
| [cgroup/physics.json](cgroup/physics.json) | 物理用語，改編自 [Module:CGroup/Physics](https://zh.wikipedia.org/wiki/Module:CGroup/Physics)（205 筆） |
| [cgroup/psychology.json](cgroup/psychology.json) | 心理學用語，改編自 [Module:CGroup/Psychology](https://zh.wikipedia.org/wiki/Module:CGroup/Psychology)（204 筆） |
| [cgroup/unit.json](cgroup/unit.json) | 單位用語，改編自 [Module:CGroup/Unit](https://zh.wikipedia.org/wiki/Module:CGroup/Unit)（59 筆） |
| [cgroup/windows.json](cgroup/windows.json) | Windows 與微軟用語，改編自 [Module:CGroup/Windows](https://zh.wikipedia.org/wiki/Module:CGroup/Windows)（89 筆） |

`cgroup/` 裡的清單都由中文維基百科的轉換組產生，依 CC BY-SA 4.0 授權（見下方「授權」）。每一筆只在原文出現對應的英文術語時才取代，所以可以放心訂閱，不會誤改一般文字；只訂閱用得到的領域即可。

訂閱網址是 raw 網址加上檔案路徑：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/<檔案路徑>
```

## 從舊版擴充功能升級

舊版的擴充功能內建台灣用語，也有「資訊科技用詞」勾選框。新版把這兩份拿掉了，改成上面的清單：升級後請在「譯文取代」下方訂閱 `terms.json`；以前有勾選「資訊科技用詞」的話，也訂閱 `cgroup/it.json`，並把它排在 `terms.json` **上面**（可以拖曳或用 ↑ 調整）。這樣就會恢復原本的用語修正。

為什麼要這樣排：訂閱的清單越上面越優先，而舊版是讓兩份規則一起比、較長的優先。IT 規則都帶有原文條件，而且比較長，排在上面時結果就跟舊版相同，例如原文是 Social account 時，「社交賬號」會換成「社群帳號」。如果把 `terms.json` 排在上面，它的「賬」會先搶走這幾個字，結果就變成「社交帳號」。

## 維護

這個資料夾就是這些清單的來源，不再從擴充功能轉出。以下指令都在這個資料夾執行（`cd replacements/zh-Hant`），依賴和 `package.json` 也只在這裡：

```sh
npm install
npm run update-cgroup-terms   # 重新產生現有的維基百科轉換組清單（執行 cgroup/update.mjs）
npm test                      # 檢查所有清單（執行 check.mjs）
```

- `terms.json` 手動編輯。每一筆除了 `find`、`replace`，還要寫 `example`（含有 `find` 的例句）和 `expected`（套用後的句子），`note`（為什麼這樣換）可省略。擴充功能讀檔時會忽略 `example`、`expected`、`note`。
  - `find` 要寫成**經過 OpenCC `cn → twp` 轉換後**的繁體寫法，因為擴充功能是在轉換之後比對。例如簡體的「账户」會先變成「賬戶」，所以要寫「賬」。可以用 `node -e "import('opencc-js').then(O => console.log(O.Converter({ from: 'cn', to: 'twp' })('账户')))"` 確認。
  - 規則會套用在所有譯文上、沒有語境判斷。一個詞有多種意思時，改用帶上下文的詞組，例如「第三季度」而不是「季度」；或加上 `when`，只在原文出現某個英文詞時才換。
  - `replace` 是英文時（例如「谷歌」→「Google」），擴充功能會自動和前後的中文隔一個空格，`expected` 要照這樣寫。
- `cgroup/` 裡的檔案不要手動修改，用 `npm run update-cgroup-terms` 從中文維基百科重新抓取產生。後面接模組名稱就會抓 `Module:CGroup/<名稱>`，例如 `npm run update-cgroup-terms -- Math Weather`（`Math`、`CGroup/Math`、`Module:CGroup/Math` 都可以），輸出 `cgroup/<小寫名稱>.json`，檔案已存在就更新並保留原本的清單名稱；不接名稱就重新產生 `cgroup/` 裡現有的全部清單。有些模組只是轉向另一個模組（例如 Medical），會自動跟過去。維基百科的 API 會限制連續請求，所以每個模組之間會等幾秒。新增清單後記得補上方的清單表。
- `npm test` 檢查：每一筆都有必要的欄位，`terms.json` 的例句含有 `find`、`expected` 含有 `replace`，產生的清單每一筆都有 `when`。

新增外部詞表時，先確認授權：CC BY-SA 的資料放在獨立檔案並沿用同一授權，寫一支產生腳本放在檔案旁邊（像 `cgroup/update.mjs`），不要手動複製貼上，並在下方「授權」寫明來源。

## 授權

`cgroup/` 裡的清單改編自中文維基百科的 Module:CGroup/*（每份清單的 `homepage` 欄位是對應的模組），由其貢獻者編寫，依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 授權；轉換方式是把每個大陸用語經過 OpenCC 的 `cn → twp` 轉換，再與模組中的台灣用語配對。改編後的清單以相同授權分享。
