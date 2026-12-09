# 幸福接力季活動頁維護

活動路徑為 /invitation/happiness-7k3m9q；這是無公開導入的網址，不是存取權限保護。
需求以雲端 v1.1 brief 與後續已確認變更為準，內部原文僅保存在本機／Drive，禁止提交公開儲存庫。

## 修改內容

- src/config/wedding-relay.ts：所有活動對外文案、標題換行、流程、方案、FAQ、聯絡信箱與樂團連結。titleLines 同時產生畫面主標及分享摘要，避免不同位置漏改。
- src/app/invitation/happiness-7k3m9q/page.tsx：頁面結構與 noindex metadata。
- 同目錄 relay.module.css：專頁樣式，不修改官網共用樣式。
- next.config.ts：活動頁 X-Robots-Tag。

## 開放報名前

1. 規劃端確認試辦哪兩季、服務地區、長度、費用與額外費用、檔期／取消、本人線上參與及資料保存政策，補齊對外條件。
2. 確認正式 Google 表單的管理帳號、回覆與照片存放位置；取得真正公開作答網址。
3. 真實手機驗證登入與照片上傳；指定測試資料與收件人獲授權前不實際送出。
4. 將 registration.formUrl 填入已驗證的完整 docs.google.com/forms/d/e/.../viewform，勿猜 ID。短網址須先展開核對；query/hash 不接受。
5. 確認兩個試辦季度後設定 trialQuarters（兩個不同且格式為 YYYYQ1–YYYYQ4 的季度，例如測試值 2027Q2；不是已核准季別），再將 termsConfirmed 設 true，status 設 open。任一缺漏、重複或格式錯誤仍停用。這些值只是網站開放條件，不會建立或發布 Google 表單。
6. 依 Max 指示正式發布，讀回正式頁的 header/meta、sitemap 與導覽。

暫停時改 status 為 paused；恢復前重新確認條件。下一季改設定與文案後，重跑必要驗收。
自動寄信未實作或啟用，維持本週人工處理；不要把網站狀態切換連到寄信觸發器。

## 協作回報

每輪更新 STATUS、DECISIONS；在既有共同入口更新實際 GitHub／Preview／正式活動頁／問卷狀態。
各執行者在雲端 03_執行紀錄 放自己的時間戳記 Log，列出分支、commit、預覽、測試、未決事項與規劃端待確認問題。
共同 Log 無法原子追加時不整份覆寫，改交獨立 Log 由整合者彙入。程式版本以 Git 為準，不另放多份網站 ZIP。
