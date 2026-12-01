# 譯文取代

翻譯完成後，把譯文裡的特定字詞換成另一個寫法。依目標語言分資料夾：

| 資料夾 | 目標語言 |
|---|---|
| [zh-Hant/](zh-Hant/README.md) | 繁體中文 |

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
- 套用順序：自己在設定頁填的 > 訂閱（清單越上面越優先）。重疊時先比優先順序，再比比對到的長度。
