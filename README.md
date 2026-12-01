# translater_list

給 [translater](https://github.com/JuenTingShie/translater)（雙語離線翻譯 Firefox 擴充功能）用的對應表。在擴充功能設定頁的「自訂詞彙表」或「譯文取代」下方貼上檔案的 raw 網址即可訂閱；之後按「更新」才會重新抓取，不會在背景連網。

## 內容

| 資料夾                                  | 種類       | 說明                                          |
| --------------------------------------- | ---------- | --------------------------------------------- |
| [replacements/](replacements/README.md) | 譯文取代   | 檔案格式，依目標語言分資料夾                  |
| [glossary/](glossary/README.md)         | 自訂詞彙表 | 檔案格式，依 `<來源語言>-<目標語言>` 分資料夾 |

## 授權

預設依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授權，使用時請標示來源 translater_list。清單另有不同授權的，會在檔案的 `license` 欄位和該資料夾的 README 另外寫出，例如 [replacements/zh-Hant/cgroup/](replacements/zh-Hant/cgroup/README.md#授權) 依 CC BY-SA 4.0。完整說明見 [LICENSE](LICENSE)。
