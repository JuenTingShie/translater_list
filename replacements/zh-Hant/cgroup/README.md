# 維基百科轉換組（cgroup）

改編自中文維基百科轉換組 [Module:CGroup/*](https://zh.wikipedia.org/wiki/Module:CGroup) 的譯文取代清單，每個模組一個檔案。檔案格式見 [replacements/README.md](../../README.md)。

每一筆都帶有原文條件（`when`），原文出現對應的英文術語時才取代。原文有該術語時，一般詞還是可能被換掉（例如數學的「常量」會換成「常數」），所以只訂閱用得到的領域。

## 清單

每個檔案就是一個模組，檔名是小寫的模組名稱。檔案自己的 `name`、`description`、`homepage` 說明內容、來源版本和對應的維基百科模組，設定頁訂閱後也會顯示。要看有哪些，直接看這個資料夾。

訂閱網址是 raw 網址加上檔名，例如：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/cgroup/it.json
```

要全部訂閱，訂閱 [index.json](index.json) 就好；只想要部分領域時，訂閱後在群組裡停用不需要的，或改成個別訂閱。

## 更新與新增

這裡的檔案不要手動修改，用腳本從維基百科重新抓取產生。以下指令在上一層資料夾（`replacements/zh-Hant`）執行，依賴和 `package.json` 在那裡：

```sh
npm install
npm run update-cgroup-terms                        # 重新產生這裡現有的全部清單
npm run update-cgroup-terms -- Math Weather        # 新增或更新指定的模組
```

- 新增模組後，要把產生的檔案加進這裡的 [index.json](index.json) 和上一層的 [index.json](../index.json)，`npm test` 會檢查。
- 後面接模組名稱就會抓 `Module:CGroup/<名稱>`；`Math`、`CGroup/Math`、`Module:CGroup/Math` 都可以。輸出是 `<小寫名稱>.json`，檔案已存在就更新並保留原本的清單名稱。
- 有些模組只是轉向另一個模組（例如 Medical），會自動跟過去。名稱打錯或模組沒有規則時會報錯，不會寫出空檔案。
- 維基百科的 API 會限制連續請求，所以每個模組之間會等幾秒；重新產生全部要幾分鐘。
- 腳本是 [update.mjs](update.mjs)。它把每個大陸用語經過 OpenCC 的 `cn → twp` 轉換後當作 `find`，以模組中的台灣用語當 `replace`，模組裡的英文術語當 `when`；單字的 `find` 會略過。
- 這樣產生的 `find` 和簡中頁面 → 繁中的譯文（只有 OpenCC `cn → twp`）寫法通常一致，只是 OpenCC 在句子裡斷詞可能不同（見 [上一層的 README](../README.md#維護)）。英文 → 繁中的譯文來自 zh-Hant 模型，最後也經過同一張台灣詞彙表（`tw → twp`），但模型寫出的字形要相同才比對得到：例如模型寫「帳」，含「賬」的 `find`（「社交賬號」等）就只對簡中頁面有效。

## 授權

這些清單改編自中文維基百科的 Module:CGroup/*（每份清單的 `homepage` 欄位是對應的模組），由其貢獻者編寫，依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 授權。改編後的清單以相同授權分享。
