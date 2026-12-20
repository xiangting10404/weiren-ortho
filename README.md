# 偉仁牙醫診所｜我的矯正指南

## 開啟方式

將 ZIP 完整解壓縮，直接用瀏覽器打開 `index.html`。網頁使用原生 HTML、CSS 和 JavaScript，不需要安裝套件、登入或設定 API 金鑰。內部圖片與互動可以離線使用，延伸閱讀的外部連結需要網路。

用 VS Code 等純文字編輯器開啟整個資料夾，以 UTF-8 儲存。修改後重新整理瀏覽器即可查看。修改本機檔案不會自動變更已上線的網站。

## 常用修改位置

| 想修改的部分 | 檔案 | 搜尋位置 |
| --- | --- | --- |
| 診所名稱與頁首 | `index.html` | `偉仁牙醫診所`、`nameplate` |
| 首頁標題與說明 | `index.html` | `id="greeting"` |
| 首頁拱形照片 | `images/hero.webp` | 建議保留橫式 5 比 4 構圖，人物置中 |
| 主色、標題與字型 | `css/theme.css` | 最前面的 `:root` 和 `.intro-copy h1` |
| 手機字級與診所名稱 | `css/mobile.css`、`css/theme.css` | `--base`、`.nameplate` 與 `@media` |
| 常見問題 | `index.html` | `id="faq"` 之下的每組 `details` |
| 衛教文章與清單 | `index.html` | `id="s1"` 到 `id="s9"`、`id="chk"` |
| 預約電話 | `index.html` | `id="contact"`，一併更新 `tel:`、`aria-label` 及頁面顯示號碼 |
| 測驗題目和解答 | `js/app.js` | `const questions`，正解索引 `right` 從 0 算起 |
| 案例首批顯示數量 | `js/cases.js` | `const first = 3` |

## 圖片與互動

- `images/cases/` 放 7 組案例，共 42 張照片。`case-01-front-before.jpg` 表示第 1 組的正面矯正前照片。角度用 `front`（正面）、`side`（左右側面）、`arch`（上下牙弓）。`before` 和 `after` 分別表示矯正前、矯正後。更換時請核對案例、角度、時間點和長寬比。
- `images/guide/` 放 50 張衛教圖片，檔名前兩碼為章節編號。矯正方式的兩張示意圖共用第 4 章的合圖，顯示範圍由 `css/theme.css` 的 `.method-pic` 控制。
- `css/base.css` 是基礎樣式，`css/cases.css` 管理案例卡片。`js/navigation.js` 處理選單與示意圖，`js/app.js` 處理照片拖曳、搜尋、清單、換色與測驗。
- 刷牙動畫的圖形在 `index.html` 的 `id="brushing"` 區塊，動作和外觀由 `js/brushing.js` 與 `css/brushing.css` 控制。牙套換色圖位於 `id="try-art"`。保留 SVG 的識別碼及引用關係。
- 臨床照片和 X 光影像與原版本一致。請只將原始碼包交給獲准使用這些素材的人員。

## 放到靜態網站

網站根目錄放置 `index.html`、`css/`、`js/`、`images/`，保留相對路徑即可。無需建置指令。此說明檔供維護者閱讀，可留在本機。
