# 自訂詞彙表

翻譯前先處理原文，把指定的詞固定成你要的譯法（或保留原文不翻），翻譯引擎就不會再亂翻。依來源語言和目標語言分資料夾，資料夾名稱是 `<來源語言>-<目標語言>`：

| 資料夾 | 語言 |
|---|---|
| [en-zh-Hant/](en-zh-Hant/README.md) | 英文 → 繁體中文 |
| [any-keep/](any-keep/README.md) | 任何語言 → 保留原文（程式名稱） |

和[譯文取代](../replacements/README.md)的差別：詞彙表作用在翻譯**前**的原文，適合引擎把原文誤解的情況；譯文取代作用在翻譯**後**的譯文，適合譯文用詞要統一的情況。

## 檔案格式

檔案格式和譯文取代共用，語言代碼、副檔名、檔案上限和套用順序都見 [replacements/README.md](../replacements/README.md#檔案格式)。詞彙表用的欄位是 `from`、`to`、`source`、`target`、`regex`：

```json
{
  "name": "我的詞彙",
  "from": "en",
  "to": "zh-Hant",
  "entries": [
    { "source": "Kubernetes", "to": "keep" },
    { "source": "(?i:(\\d+) gigs? of RAM)", "target": "$1GB 記憶體", "regex": true }
  ]
}
```

- `from: any` 表示任何來源語言，`to: keep` 表示保留原文不翻。
- 譯法可以用 `$1`、`$<name>` 引用 regex 的群組，但不支援 `` $` `` 和 `$'`（會照字面保留）。
- 擴充功能讀檔時會忽略 `sentences`、`example`、`expected`、`note`。
- `example`（或多句的 `sentences` 陣列）是來源語言的例句。[translater-term-check](https://github.com/JuenTingShie/translater/tree/main/packages/term-check) 會用真的模型翻它，驗證這一筆有沒有必要。
