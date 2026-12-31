# 臺南・府城漫遊
靜態雙語旅行網站，無需安裝或建置。將網站檔案放在 GitHub Pages 的發佈目錄即可使用。
Google Maps 需要網路連線。所有營業、交通資訊及未定時間須出發前確認。

## 語言 / Idioma

- `index.html`（預設）：繁體中文，可使用 `?lang=zh-TW`。
- `pt.html`：Português do Brasil。舊的 `?lang=pt-BR` 或 `?lang=pt` 由瀏覽器導向葡語靜態頁。
- SNS 分享請使用 `pt.html`（或 `pt.html?lang=pt-BR`）的網址，其中包含葡語 title、description、Open Graph 與 Twitter metadata；只分享中文版網址加語言 query 時，無法執行 JavaScript 的爬蟲仍可能讀到中文。
- 頁首單一按鈕：中文頁面顯示 PT，葡語頁面顯示 中。
- 兩種語言共用 `data.js` 的固定行程；內建景點提供雙語介紹，Google Maps 保留原始地名以利搜尋。
- 網站僅供瀏覽，已移除所有行程編輯功能；舊的 `edit=true`、瀏覽器儲存及分享資料不再影響公開行程。
- O roteiro é somente para leitura. O botão 中 muda para chinês tradicional e o botão PT muda para português do Brasil.

## 產生葡語靜態頁

更新 `index.html` 或 `i18n.js` 後，執行 `node scripts/generate-pt.cjs` 並提交 `pt.html`，確保靜態內容一致。網站部署不需要建置。

## 測試

`node tests/i18n.test.cjs`
