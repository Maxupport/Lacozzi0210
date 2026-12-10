# 幸福接力活動頁維護

活動路徑為 /invitation/happiness-7k3m9q；這是無公開導入的網址，不是存取權限保護。
需求以雲端 v1.1 brief 與後續已確認變更為準，內部原文僅保存在本機／Drive，禁止提交公開儲存庫。

## 修改內容

- src/config/wedding-relay.ts：所有活動對外文案、標題換行、流程、方案、FAQ、聯絡信箱與樂團連結。titleLines 同時產生畫面主標及分享摘要，避免不同位置漏改。
- src/app/invitation/happiness-7k3m9q/page.tsx：頁面結構與 noindex metadata。
- 同目錄 relay.module.css：專頁樣式，不修改官網共用樣式。
- next.config.ts：活動頁 X-Robots-Tag。

## 報名入口（2026-12-10 更新）

Max 已確認問卷完成並發布，指示接入正式活動頁。registration.status 為 open，formVerified 為 true；formUrl 使用已實際讀取的 Google 公開作答網址，移除追蹤 query，不接受編輯頁或偽裝來源。

報名資料登記與試辦季度定案分開處理：開放入口不代表季度、費用細則、檔期或資格已確認。頁面保留實際涵蓋季度待確認及人工核對說明，不以測試季度冒充核准值。後續營運條件由規劃端定案並更新文案。

使用外開表單，保留 Google 登入／現場照片提醒。真實手機上傳、送出、回覆表與照片落地尚未驗證；不對正式資料做未授權寫入測試。

暫停時改 status 為 paused；恢復前重新驗證表單。formVerified 為 false 或 URL 不合規時不提供報名入口。不得將此旗標解讀為全部營運條件已驗收。

自動寄信未實作或啟用，維持本週人工處理；不要把網站狀態切換連到寄信觸發器。

## 協作回報

每輪更新 STATUS、DECISIONS；在既有共同入口更新實際 GitHub／Preview／正式活動頁／問卷狀態。
各執行者在雲端 03_執行紀錄 放自己的時間戳記 Log，列出分支、commit、預覽、測試、未決事項與規劃端待確認問題。
共同 Log 無法原子追加時不整份覆寫，改交獨立 Log 由整合者彙入。程式版本以 Git 為準，不另放多份網站 ZIP。

## 2026-12-11 交接

- 現在做到哪：`claude/event-page-revamp` 已用 `git am` 套用兩封補丁；型別檢查、Lint、建置與 23 項 smoke 通過。
- 卡在哪：補丁將已確認的「不開放選歌，主唱由樂團指定」改為「曲目與主唱由樂團為你們量身安排」，需由 Max 確認文案。
- 下一步唯一要做的事：審閱 PR Preview 並確認上述方案文案。
