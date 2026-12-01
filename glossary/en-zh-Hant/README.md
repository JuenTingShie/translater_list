# 詞彙表：英文 → 繁體中文（en-zh-Hant）

來源語言是英文、目標語言是繁體中文的詞彙表。檔案格式見 [glossary/README.md](../README.md)。

## 清單

| 檔案 | 內容 |
|---|---|
| [hardware.json](hardware.json) | 硬體容量的口語說法，例如 16 gigs of RAM、512 gigs of storage（2 筆），手動維護，CC BY 4.0 |

訂閱網址是 raw 網址加上檔案路徑：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/glossary/en-zh-Hant/<檔案路徑>
```

## 維護

以下指令都在這個資料夾執行（`cd glossary/en-zh-Hant`），沒有任何依賴，不需要 `npm install`：

```sh
npm test    # 檢查所有清單（執行 check.mjs）
```

- 每一筆除了 `source`、`target`，還要寫 `example`（含有 `source` 的例句）和 `expected`（套用後的句子），`note`（為什麼這樣寫）可省略。
- Regex 是 `regex: true` 的筆數：區分大小寫、不會自動加整字邊界，需要時寫 `(?i:...)`、`\b`。JSON 裡的反斜線要寫兩次（`\\d`）。
- 只把會被引擎誤譯的說法放進來。單獨的 `gigs` 在別的語境（例如演出）會被誤換，所以規則都要帶數字和 `of RAM` 這類上下文。
- `npm test` 檢查：每一筆都有必要的欄位，regex 能編譯，`example` 套用後等於 `expected`。檢查時最外層的 `(?i:...)` 會改用 `i` 旗標，其他寫法照原樣交給 JavaScript。

## 授權

預設是 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，見根目錄的 [LICENSE](../../LICENSE)。這個資料夾的清單都屬於這一類；之後有授權不同的清單，會在這裡另外寫出。
