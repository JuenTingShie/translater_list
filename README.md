# translater_list

給 [translater](https://github.com/JuenTingShie/translater)（雙語離線翻譯 Firefox 擴充功能）用的對應表。在擴充功能設定頁的「自訂詞彙表」或「譯文取代」下方貼上檔案的 raw 網址即可訂閱；之後按「更新」才會重新抓取，不會在背景連網。貼上 `index.json` 這類索引檔的網址，可以一次訂閱整組清單，例如 [replacements/zh-Hant/index.json](replacements/zh-Hant/README.md#一次訂閱整組)。

## 內容

| 資料夾                                  | 種類       | 說明                                          |
| --------------------------------------- | ---------- | --------------------------------------------- |
| [replacements/](replacements/README.md) | 譯文取代   | 檔案格式，依目標語言分資料夾                  |
| [glossary/](glossary/README.md)         | 自訂詞彙表 | 檔案格式，依 `<來源語言>-<目標語言>` 分資料夾 |

## Regex 的寫法

詞彙表和譯文取代的 `regex: true` 規則都照這個寫：

- 區分大小寫，也不會自動加整字邊界，需要時寫 `(?i:...)`、`\b`。
- JSON 裡的反斜線要寫兩次（`\\d`）。用腳本改檔時特別容易被吃掉，改完要跑該資料夾的檢查。
- 替換文字可以用 `$1`、`$<name>` 引用群組。完整規則見 [replacements/README.md](replacements/README.md#檔案格式)。

## term-check

新增或修改條目前，用 [translater-term-check](https://github.com/JuenTingShie/translater/tree/main/packages/term-check) 確認引擎真的翻錯。它是這個 repo 的 devDependency，發佈在 GitHub Packages，即使只是安裝也要有 `read:packages` 權限的 token。專案的 `.npmrc` 只指定 registry，不含 token；token 在本機登入一次，會寫進你的使用者層 `~/.npmrc`：

```sh
npm login --scope=@juentingshie --auth-type=legacy --registry=https://npm.pkg.github.com
```

登入後安裝並執行：

```sh
npm install
npx translater-term-check <清單.json>
```

## 贊助

喜歡這些清單嗎？可以在 Ko-fi 支持開發。

<a href="https://ko-fi.com/sating00"><img src="assets/kofi-cup.png" alt="" height="22"> 前往 Ko-fi</a>

## 授權

預設依 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授權，使用時請標示來源 translater_list。清單另有不同授權的，會在檔案的 `license` 欄位和該資料夾的 README 另外寫出，例如 [replacements/zh-Hant/cgroup/](replacements/zh-Hant/cgroup/README.md#授權) 依 CC BY-SA 4.0。完整說明見 [LICENSE](LICENSE)。
