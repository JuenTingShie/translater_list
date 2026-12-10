# 詞彙表：任何語言 → 保留原文（any-keep）

翻譯時保留原文不翻的詞彙表，來源是任何語言（`"from": "any"`），目標是保留原文（`"to": "keep"`），所以翻成哪一種語言都適用。檔案格式見 [glossary/README.md](../README.md)。

## 清單

| 檔案 | 內容 |
|---|---|
| [identifiers.json](identifiers.json) | 寫在內文、沒有包在 code 標籤裡的程式名稱，手動維護，CC BY 4.0 |
| [names.json](names.json) | 會被音譯或意譯的程式工具、套件和語言名稱，手動維護，CC BY 4.0 |

訂閱網址是 raw 網址加上檔案路徑：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/glossary/any-keep/<檔案路徑>
```

這兩份適合常看技術文件的人訂閱。一般網頁也會套用，所以收錄的規則都避開了常見的英文寫法，但仍可能保留少數不是程式名稱的詞（見下方「限制」）。

### identifiers.json 涵蓋的寫法

擴充功能本來就不翻 `code`、`kbd` 這類標籤裡的文字。這份清單處理的是直接寫在句子裡的程式名稱，離線模型常把它們拆開或翻掉，例如 `forEach` 譯成「每個」、`process.env` 譯成「程序.env」、`std::vector` 譯成「std::向量」：

- **camelCase、PascalCase**：`getElementById`、`useState`、`ThemeProvider`。
- **snake_case**：`read_csv`。
- **點連起來的名稱和函式呼叫**：`process.env`、`Array.prototype.map`、`render()`。每一段至少兩個字，所以 `e.g.`、`U.S.` 不算。
- **反引號**：沒有轉成 code 標籤的 Markdown，例如 `` `strict` ``。
- **`::` 路徑**：Rust、C++ 的 `std::fs::read_to_string`、`std::vector`。
- **泛型**：`Promise<void>`、`Result<String, Error>`。
- **Ruby 的 symbol**：`:name`。
- **指令**：小寫的 `git`、`npm`、`docker`、`cargo` 等工具，加上已知的子指令，例如 `git commit`、`docker build`。

### names.json 涵蓋的名稱

- **不會和一般英文混淆的名稱**：axios、NumPy、Laravel、Grafana、RabbitMQ 等，比對時不分大小寫。
- **也是一般英文字的名稱**：Poetry、Celery、Pillow、Bundler、Helm、Vagrant，只在首字大寫、而且不在句首時保留，所以 `Poetry is an art`、`a soft pillow` 照常翻譯。

### 沒有收錄的

用 term-check 測過、引擎本來就會保留的寫法都沒有收：

- 全大寫的縮寫和常數（`API`、`NODE_ENV`）。
- 路徑、檔名、網址、版本號（`/var/log`、`vite.config.ts`、`v2.0.0-beta.3`）。
- `@types/node` 這類套件名稱，以及 `$request`、`@user` 這類變數。
- React、Vue、Docker、Kubernetes 等常見的名稱。

另外有幾類刻意不收：

- 句中寫法引擎本來就保留的一般英文字名稱（Spring、Rust、Cargo、Gin）。這些只有在句首才會被翻掉，但句首和一般用法分不出來。
- 人名或神話名稱的工具（Apollo、Kafka、Jenkins、Prometheus、Julia），以免一般文章裡的人名也被保留。
- `pandas`，小寫複數和動物無法區分。

### 限制

- 保留的詞會變成譯文裡多出來的標記。一段裡的標記越多，模型越可能弄丟其中一個，這時擴充功能會改用整段純文字重翻，段落裡的連結和粗體就不會保留。
- `iPhone`、`JavaScript`、`McDonald` 這類大小寫混合的名稱也符合 camelCase、PascalCase 的規則，會一律保留原文。
- 也是一般英文字的名稱，在句中首字大寫時就算不是程式名稱也會保留，例如標題式寫法的 `the Pillow Book`。

## 維護

以下指令都在這個資料夾執行（`cd glossary/any-keep`），沒有任何依賴，不需要 `npm install`：

```sh
npm test    # 檢查所有清單（執行 check.mjs）
```

新增一筆的流程和 [en-zh-Hant](../en-zh-Hant/README.md#新增一筆) 相同：先寫進暫存清單，用 `translater-term-check` 確認是 `needed` 才放進正式清單。term-check 會用英文 → 繁體中文的模型測 `any`、`keep` 的條目。

寫條目時：

- 純文字的名稱寫 `example`（含有這個名稱的一句英文）。比對不分大小寫、要整字，所以只收不會和一般英文混淆的名稱。
- regex 條目寫 `sentences`（例句）、`matches`（每一句例句裡會被保留的文字，一句有好幾處時用 ` | ` 隔開）和 `nonMatches`（不該保留任何文字的一般句子）。擴充功能讀檔時會忽略 `matches`、`nonMatches`。
- regex 區分大小寫，擴充功能用 `u` 旗標編譯，所以 `\-` 這類 `u` 模式不接受的跳脫寫法會讓整筆被略過。其他寫法見[根目錄的 README](../../README.md#regex-的寫法)。
- 每一筆 regex 都會對每一段文字各跑一次，所以同類的寫法盡量合成一筆，不要一個名稱一筆。

### `npm test` 檢查什麼

- 清單是 `"from": "any"`、`"to": "keep"`。
- regex 用擴充功能的旗標（`gu`）能編譯，不超過 200 字，不會比對到空字串。
- 每一句 `sentences` 保留的文字等於對應的 `matches`，`nonMatches` 的句子什麼都不保留。
- 純文字名稱的 `example` 含有這個名稱。

這只檢查規則本身，不會呼叫翻譯引擎，所以「引擎真的翻錯」要用 `translater-term-check` 確認。

## 授權

[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，見根目錄的 [LICENSE](../../LICENSE)。
