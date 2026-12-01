# 維基百科轉換組（cgroup）

改編自中文維基百科轉換組 [Module:CGroup/*](https://zh.wikipedia.org/wiki/Module:CGroup) 的譯文取代清單，每個模組一個檔案。檔案格式見 [replacements/README.md](../../README.md)。

每一筆都帶有原文條件（`when`）：只在原文出現對應的英文術語時才取代，所以不會誤改一般文字；只訂閱用得到的領域即可。

## 清單

| 檔案 | 內容 |
|---|---|
| [it.json](it.json) | 資訊科技用語，改編自 [Module:CGroup/IT](https://zh.wikipedia.org/wiki/Module:CGroup/IT)（920 筆） |
| [apple.json](apple.json) | 蘋果用語，改編自 [Module:CGroup/Apple](https://zh.wikipedia.org/wiki/Module:CGroup/Apple)（84 筆） |
| [astronomy.json](astronomy.json) | 天文用語，改編自 [Module:CGroup/Astronomy](https://zh.wikipedia.org/wiki/Module:CGroup/Astronomy)（98 筆） |
| [chemistry.json](chemistry.json) | 化學用語，改編自 [Module:CGroup/Chemistry](https://zh.wikipedia.org/wiki/Module:CGroup/Chemistry)（135 筆） |
| [communication.json](communication.json) | 通信用語，改編自 [Module:CGroup/Communication](https://zh.wikipedia.org/wiki/Module:CGroup/Communication)（64 筆） |
| [copyright.json](copyright.json) | 著作權用語，改編自 [Module:CGroup/Copyright](https://zh.wikipedia.org/wiki/Module:CGroup/Copyright)（20 筆） |
| [economics.json](economics.json) | 經濟與金融用語，改編自 [Module:CGroup/Economics](https://zh.wikipedia.org/wiki/Module:CGroup/Economics)（258 筆） |
| [electronics.json](electronics.json) | 電子學用語，改編自 [Module:CGroup/Electronics](https://zh.wikipedia.org/wiki/Module:CGroup/Electronics)（142 筆） |
| [lifesciences.json](lifesciences.json) | 生命科學用語，改編自 [Module:CGroup/Lifesciences](https://zh.wikipedia.org/wiki/Module:CGroup/Lifesciences)（615 筆） |
| [math.json](math.json) | 數學用語，改編自 [Module:CGroup/Math](https://zh.wikipedia.org/wiki/Module:CGroup/Math)（230 筆） |
| [medicine.json](medicine.json) | 醫學用語，改編自 [Module:CGroup/Medicine](https://zh.wikipedia.org/wiki/Module:CGroup/Medicine)（147 筆） |
| [military.json](military.json) | 軍事用語，改編自 [Module:CGroup/Military](https://zh.wikipedia.org/wiki/Module:CGroup/Military)（122 筆） |
| [philosophy.json](philosophy.json) | 哲學用語，改編自 [Module:CGroup/Philosophy](https://zh.wikipedia.org/wiki/Module:CGroup/Philosophy)（6 筆） |
| [physics.json](physics.json) | 物理用語，改編自 [Module:CGroup/Physics](https://zh.wikipedia.org/wiki/Module:CGroup/Physics)（205 筆） |
| [psychology.json](psychology.json) | 心理學用語，改編自 [Module:CGroup/Psychology](https://zh.wikipedia.org/wiki/Module:CGroup/Psychology)（204 筆） |
| [unit.json](unit.json) | 單位用語，改編自 [Module:CGroup/Unit](https://zh.wikipedia.org/wiki/Module:CGroup/Unit)（59 筆） |
| [windows.json](windows.json) | Windows 與微軟用語，改編自 [Module:CGroup/Windows](https://zh.wikipedia.org/wiki/Module:CGroup/Windows)（89 筆） |

訂閱網址是 raw 網址加上檔名，例如：

```
https://raw.githubusercontent.com/JuenTingShie/translater_list/main/replacements/zh-Hant/cgroup/it.json
```

## 更新與新增

這裡的檔案不要手動修改，用腳本從維基百科重新抓取產生。以下指令在上一層資料夾（`replacements/zh-Hant`）執行，依賴和 `package.json` 在那裡：

```sh
npm install
npm run update-cgroup-terms                        # 重新產生這裡現有的全部清單
npm run update-cgroup-terms -- Math Weather        # 新增或更新指定的模組
```

- 後面接模組名稱就會抓 `Module:CGroup/<名稱>`；`Math`、`CGroup/Math`、`Module:CGroup/Math` 都可以。輸出是 `<小寫名稱>.json`，檔案已存在就更新並保留原本的清單名稱。
- 有些模組只是轉向另一個模組（例如 Medical），會自動跟過去。名稱打錯或模組沒有規則時會報錯，不會寫出空檔案。
- 維基百科的 API 會限制連續請求，所以每個模組之間會等幾秒；重新產生全部要幾分鐘。
- 新增清單後記得補上方的清單表。
- 腳本是 [update.mjs](update.mjs)。它把每個大陸用語經過 OpenCC 的 `cn → twp` 轉換後當作 `find`（擴充功能是在轉換之後比對），以模組中的台灣用語當 `replace`，模組裡的英文術語當 `when`；單字的 `find` 會略過。

## 授權

這些清單改編自中文維基百科的 Module:CGroup/*（每份清單的 `homepage` 欄位是對應的模組），由其貢獻者編寫，依 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 授權。改編後的清單以相同授權分享。
