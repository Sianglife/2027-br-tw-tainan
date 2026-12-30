# 臺南・府城漫遊
靜態雙語旅行網站，無需安裝或建置。將網站檔案放在 GitHub Pages 的發佈目錄即可使用。
Google Maps 需要網路連線。所有營業、交通資訊及未定時間須出發前確認。

## 語言 / Idioma

- `?lang=zh-TW`（預設）：繁體中文。
- `?lang=pt-BR`（亦支援 `?lang=pt`）：Português do Brasil.
- 頁首單一按鈕：中文頁面顯示 PT，葡語頁面顯示 中。
- 兩種語言共用 `data.js` 的固定行程；內建景點提供雙語介紹，Google Maps 保留原始地名以利搜尋。
- 網站僅供瀏覽，已移除所有行程編輯功能；舊的 `edit=true`、瀏覽器儲存及分享資料不再影響公開行程。
- 分享連結保留語言，匯出 JSON 可下載公開行程資料。
- O roteiro é somente para leitura. O botão 中 muda para chinês tradicional e o botão PT muda para português do Brasil.

## 測試

`node tests/i18n.test.cjs`
