# 詞彙表：英文 → 繁體中文（en-zh-Hant）

來源語言是英文、目標語言是繁體中文的詞彙表。檔案格式見 [glossary/README.md](../README.md)。

## 清單

| 檔案 | 內容 |
|---|---|
| [hardware.json](hardware.json) | 硬體規格的口語說法（gigs、megs、hertz），手動維護，CC BY 4.0 |

訂閱網址是 raw 網址加上檔案路徑：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/glossary/en-zh-Hant/<檔案路徑>
```

### hardware.json 涵蓋的說法

離線模型常把口語的 gigs、megs 當成別的字，例如 `a 256-gig SSD` 會譯成「256公斤的SSD」，`500 gigs of data` 會譯成「500 千千千千千千千千千千千千」。這個清單在翻譯前把它們改回 GB、MB：

- **容量 + 用途**：`16 gigs of RAM`、`12 gigs of VRAM`、`512 gigs of storage`、`10 gigs of data` 這類「數字 + gigs / megs of + 硬體或資料」，改成 `16GB 記憶體` 的形式。
- **容量在名詞前**：`a 256-gig SSD`、`an 8-gig flash drive`，只換數字和單位，名詞留給引擎翻。
- **頻率**：`3.2 gigahertz`、`144 hertz` 統一成 `3.2GHz`、`144Hz`。`3.2 gigahertz` 會被誤譯成「3.2 GB 的赫茲處理器」；其他的（「400兆赫」「44.1 千赫」「144 赫茲」）意思沒錯，只是寫法不同，這幾筆是統一寫法。

完整的說法看 [hardware.json](hardware.json) 裡每一筆的 `example`。

## 維護

以下指令都在這個資料夾執行（`cd glossary/en-zh-Hant`），沒有任何依賴，不需要 `npm install`：

```sh
npm test    # 檢查所有清單（執行 check.mjs）
```

### 新增一筆

1. 先把候選的說法寫進一個暫存清單，格式和 `hardware.json` 相同。每一筆除了 `source`、`target`，還要寫 `example`（含有 `source` 的例句）和 `expected`（套用後的句子），`note`（為什麼這樣寫）可省略。
2. 用 translater 的 `translater-term-check` 驗證，它會用真的翻譯模型翻每一筆的例句，判斷引擎是不是真的翻錯：

   ```sh
   npx translater-term-check 暫存清單.json --out needed.json
   ```

   安裝見[根目錄的 README](../../README.md#term-check)，用法見 translater 的 `packages/term-check/README.md`。第一次執行會下載語言包。
3. 只把結果是 `needed`（引擎翻錯、規則改對了）的條目放進正式清單。`unneeded`（引擎本來就對，例如 `2 terabytes` 就是 `2TB`）的丟掉，`broken`、`untested`、`invalid` 的先修好。
4. 跑 `npm test`。

寫例句和規則時：

- 例句要寫成完整的一句，而且只含一個要測的詞。太短的片段（`a 3.2 gigahertz chip`）引擎會漏譯，句子裡有兩個詞則判定會混在一起。
- 單獨的 `gigs` 在別的語境（例如演出的 `3 gigs a week`）不能換，所以規則都要帶數字和 `of RAM` 這類上下文。
- `target` 會原樣放進原文，不會再被翻譯。後面還要讓引擎翻的名詞（processor、USB stick）不要放進比對範圍，改用 lookahead：`(?= processor)` 只換數字和單位，名詞留給引擎。
- Regex 的寫法（大小寫、整字邊界、反斜線、`$1`）見[根目錄的 README](../../README.md#regex-的寫法)。

### `npm test` 檢查什麼

每一筆都有必要的欄位，regex 能編譯，`example` 套用後等於 `expected`。檢查時最外層的 `(?i:...)` 會改用 `i` 旗標，其他寫法照原樣交給 JavaScript。這只檢查規則本身，不會呼叫翻譯引擎，所以「引擎真的翻錯」要用上面的 `translater-term-check` 確認。

## 授權

預設是 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，見根目錄的 [LICENSE](../../LICENSE)。這個資料夾的清單都屬於這一類；之後有授權不同的清單，會在這裡另外寫出。
