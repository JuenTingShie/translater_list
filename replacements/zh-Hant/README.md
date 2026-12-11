# 譯文取代：繁體中文（zh-Hant）

目標語言是繁體中文的譯文取代清單。檔案格式見 [replacements/README.md](../README.md)。

## 清單

| 檔案 | 內容 |
|---|---|
| [terms.json](terms.json) | OpenCC 台灣詞彙表沒有涵蓋、但繁中譯文常出現的大陸用語（14 筆），手動維護，CC BY 4.0 |
| [opencc-it.json](opencc-it.json) | OpenCC 台灣詞彙表把資訊用詞轉錯的地方（例項→實例、許可權→權限、原文有 document 時檔案→文件），手動維護，CC BY 4.0 |
| [cgroup/](cgroup/README.md) | 改編自中文維基百科轉換組的領域用語（資訊科技、數學、醫學等），每個模組一個檔案 |

訂閱網址是 raw 網址加上檔案路徑：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/<檔案路徑>
```

### 一次訂閱整組

索引檔列出一組清單，訂閱它的網址就會一次訂閱全部，在設定頁顯示成一個可以展開的群組：

| 索引 | 內容 |
|---|---|
| [index.json](index.json) | 這個資料夾的全部清單：terms、opencc-it 和 cgroup 的所有領域 |
| [cgroup/index.json](cgroup/index.json) | cgroup 的所有領域 |

按群組的「更新」會重新讀索引：這裡新增的清單會自動加入，拿掉的會移除。群組裡的清單可以個別停用，停用的狀態在更新後保留。

索引的格式是 `{ "name": …, "lists": ["terms.json", "cgroup/it.json"] }`，`lists` 寫相對於索引檔的路徑，最多 50 個，不能再列另一個索引。

### opencc-it.json 修正的轉換

擴充功能的繁中譯文最後都會經過 OpenCC 的台灣詞彙表（`twp`），它會把一些資訊用詞轉錯，簡中頁面和英文頁面都會遇到：

- 「实例」「實例」被轉成「例項」，「权限」「權限」被轉成「許可權」。這兩筆無條件換回來。
- 英文翻成繁中時，模型寫的「文件」（document）會被轉成「檔案」。這一筆只在原文有 document 時換回「文件」，所以原文是 file 的「檔案」不受影響；但同一段裡 document 和 file 都出現時，file 的「檔案」也會被換成「文件」。簡中頁面的「文档」本來就會轉成「文件」，不需要這一筆。

沒有收「介面卡」：OpenCC 會把 adapter 的「適配器」轉成「介面卡」，但實測只有網路卡、Wi-Fi 這類會出現，而「網路介面卡」台灣本來就在用；電源、USB 的 adapter 模型本來就寫「變壓器」「轉接器」。想把它換成「配接器」的話，訂閱 `cgroup/it.json`。

和 `cgroup/it.json` 一起訂閱時，把 `cgroup/it.json` 排在 `opencc-it.json` **上面**。`it.json` 有「類的例項」→「類別的實例」這類較長的詞組，排在下面時會先被這裡的「例項」→「實例」搶走，結果變成「類的實例」。

## 從舊版擴充功能升級

舊版的擴充功能內建台灣用語，也有「資訊科技用詞」勾選框。新版把這兩份拿掉了，改成上面的清單：升級後請在「譯文取代」下方訂閱 `terms.json`；以前有勾選「資訊科技用詞」的話，也訂閱 `cgroup/it.json`，並把它排在 `terms.json` **上面**（可以拖曳或用 ↑ 調整）。這樣就會恢復原本的用語修正。

為什麼要這樣排：訂閱的清單越上面越優先，而舊版是讓兩份規則一起比、較長的優先。IT 規則都帶有原文條件，而且比較長，排在上面時結果就跟舊版相同，例如原文是 Social account 時，「社交賬號」會換成「社群帳號」。如果把 `terms.json` 排在上面，它的「賬」會先搶走這幾個字，結果就變成「社交帳號」。

## 維護

這個資料夾就是這些清單的來源，不再從擴充功能轉出。以下指令都在這個資料夾執行（`cd replacements/zh-Hant`），依賴和 `package.json` 也只在這裡：

```sh
npm install
npm run update-cgroup-terms   # 重新產生 cgroup/ 的清單
npm test                      # 檢查所有清單（執行 check.mjs）
```

- `terms.json`、`opencc-it.json` 手動編輯。每一筆除了 `find`、`replace`，還要寫 `example`（含有 `find` 的例句）和 `expected`（套用後的句子），`note`（為什麼這樣換）可省略。擴充功能讀檔時會忽略 `sentences`、`sentence`、`example`、`expected`、`note`。
  - `sentence`（或多句的 `sentences` 陣列）是會讓引擎翻出 `find` 的英文例句，給 [translater-term-check](https://github.com/JuenTingShie/translater/tree/main/packages/term-check) 用真的模型驗證這一筆有沒有必要。`example` 是翻譯後的中文，不能拿去翻。
  - 擴充功能的繁中譯文有兩條路徑，規則在兩條路徑的最後都會套用，`find` 要寫成其中一條最後輸出的寫法：
    - **簡中頁面 → 繁中**：不經過模型，只有 OpenCC `cn → twp`。例如簡體的「账户」會變成「賬戶」，所以要寫「賬」。可以用 `node -e "import('opencc-js').then(O => console.log(O.Converter({ from: 'cn', to: 'twp' })('登录您的账户')))"` 確認。要轉整句，不要只轉單詞：OpenCC 依句子斷詞，「回复」單獨轉是「回覆」，「请不要回复此邮件」卻會變成「請不要回復此郵件」。
    - **英文等其他語言 → 繁中**：zh-Hant 模型的譯文，再經過 OpenCC 的台灣詞彙表（`tw → twp`）。用 `npx translater-term-check -v` 看引擎實際的譯文。
  - translater-term-check 預設從英文翻（看清單的 `from`，沒寫就是 `en`），驗證的是第二條路徑。結果是 `unneeded` 的條目，如果簡體的整句經過 `cn → twp` 之後仍然會出現 `find`（用上面的指令確認），就要保留：模型雖然寫對了，簡中頁面還是需要它。
  - 規則會套用在所有譯文上、沒有語境判斷。一個詞有多種意思時，改用帶上下文的詞組，例如「第三季度」而不是「季度」；或加上 `when`，只在原文出現某個英文詞時才換。
  - `replace` 是英文時（例如「谷歌」→「Google」），擴充功能會自動和前後的中文隔一個空格，`expected` 要照這樣寫。
- `cgroup/` 裡的清單由腳本產生，更新和新增的方法見 [cgroup/README.md](cgroup/README.md)。
- `npm test` 檢查：每一筆都有必要的欄位，手動編輯的清單例句含有 `find`、`expected` 含有 `replace`，產生的清單每一筆都有 `when`。另外檢查兩份索引：列的檔案都存在、不是索引，而且這裡的每個清單都在 `index.json` 裡、每個 cgroup 清單都在兩份索引裡。新增清單後要把它加進索引。

新增外部詞表時，先確認授權：CC BY-SA 的資料放在獨立檔案並沿用同一授權，寫一支產生腳本放在檔案旁邊（像 `cgroup/update.mjs`），不要手動複製貼上，並在那個資料夾的 README 寫明來源和授權。

## 授權

預設是 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，見根目錄的 [LICENSE](../../LICENSE)：`terms.json`、`opencc-it.json` 屬於這一類。`cgroup/` 裡的清單例外，依 CC BY-SA 4.0，見 [cgroup/README.md](cgroup/README.md#授權)。
