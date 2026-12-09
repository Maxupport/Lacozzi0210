# 幸福接力季活動頁狀態

更新：2026-12-10 01:15（Asia/Taipei）
執行者：Codex
分支：codex/lacozzi-event-handoff
基準 commit：ff7eb76

## 本輪完成
- 已實際讀取 Drive 需求文件；內文版本為 v1.1，已保存同目錄需求副本。
- 已確認本機 remote 為 Maxupport/Lacozzi0210，原始工作目錄乾淨。
- 已讀取 AGENTS.md、部署流程、路由及 Next.js 本機相關指南。
- 技術棧為 Next.js 16.2.1／React 19；活動頁沿用既有架構。
- 已查找活動資料夾與上兩層；目前未發現既有 Log，將建立 LACozzi_Website_Log.md。

## 已完成實作
- 隱藏活動頁：/invitation/happiness-7k3m9q。獨立於公開網站導覽 layout，沒有反向入口。
- 方案、流程、FAQ、季度表、資料用途與尚未開放的報名區；不提供偽作答連結。
- robots meta 與 X-Robots-Tag 為 noindex, nofollow；sitemap、robots 及 llms.txt 不導入活動頁。
- 文案、方案、FAQ、對外連結與狀態集中於 src/config/wedding-relay.ts。
- 正式作答入口、條件與兩季設定齊備以前，報名維持停用。採外開 Google 表單，嵌入未實作。
- 內部需求原文與協作 Log 已 gitignore，不提交公開 repo；不改寫權威 brief。

## 驗證
- TypeScript 與 ESLint 通過。
- 單元測試 76 項通過，含報名入口停用與拒絕管理／偽裝網址。
- 隔離測試建置通過；既有資料頁在不可連線的測試 DB 下走降級，不代表正式 DB 連線驗證。
- 第一輪 smoke 19/20 通過，FAQ 測試因包含裝飾符號的精確文字定位失敗；修正測試定位後，活動頁 6/6 通過，原 14 項既有案例皆已通過。
- 320、390、430、1440px 無橫向溢出；已產生截圖，桌面完整頁與手機首屏已目視審閱。
- FAQ 鍵盤展開、CTA 捲至方案、停用按鈕、管理資料不在 HTML、sitemap／公開入口排除通過。
- 截圖：artifacts/wedding-relay/（本機產物，不提交 Git）。

## 已查證的整合位置
- /brand 為樂團簡介。
- /videos 為演出影音；未設定播放清單時會顯示建置中。
- /partners 已由 Max 在本輪明確確認為團員列表，活動按鈕使用「認識團員」。正式 URL 已取得 HTTP 200。
- public/logo.png 是目前官網使用的 Logo；優先比對 Drive 原始資產。

## 待確認／未測
- 正式 Google 表單指定管理帳號已由雲端需求確認；實際權限、作答 URL 與回覆／照片位置尚待核對，舊表單不作公開入口。
- 試辦兩季、演出長度、地區、音響及額外費用、檔期／取消與個資保存規則待確認。
- 未驗證真實手機 Google 登入、照片上傳與報名寄信。
- 未查驗既有通知排程的目前狀態；本輪未變更任何排程，亦不建立寄信功能。
- 遠端 Preview 已 READY，活動頁版本為 614a6c2：
  https://lacozzi0210-dceyrd0p1-maxupports-projects.vercel.app/invitation/happiness-7k3m9q
- 草稿 PR：https://github.com/Maxupport/Lacozzi0210/pull/17 。未合併 main，未正式發布。
- Preview 受既有 Vercel 保護；夥伴可由共同協作入口取得臨時分享連結，過期由既有部署重新取得；不關閉部署保護。
- 遠端瀏覽器驗證：HTTP 200、header/meta noindex、Logo 載入、390／1440px 無溢出、FAQ 鍵盤、報名停用、sitemap 排除、三入口 200 且無反向連結；無 pageerror 或寫入請求。
- 正式官網首頁、/brand、/partners、/videos 均已唯讀確認 HTTP 200 與頁面標題；未對正式資料做完整回歸。
- 雲端共同入口已更新 GitHub／Preview／介紹連結與待補狀態；獨立 Log 與手機／桌面截圖已上傳並讀回。
- GitHub CI 結果請以 PR 最新檢查為準；本機測試結果見上節。

## 協作
- 雲端需求與決策以 brief 為準，程式以 repo 為準，雲端 Log 記錄執行進度。
- 每個可檢查段落或阻礙都先讀最新雲端 Log，再追加；保留他人內容。
- 無法安全追加時另存含 Codex 與台灣時間的獨立紀錄，不覆寫。
- Log 禁止放客戶名單、照片、憑證；僅記錄非個資狀態。
- 正式發布依 Max 後續指示。
- 各執行者使用獨立 Log；共同 Log 保留原文。現有 Drive raw-file 更新沒有原子追加／版本條件，故優先在 03_執行紀錄 上傳自己的紀錄，供整合者彙入。
- 需求、文案與驗收由目前 ChatGPT 規劃對話負責；Codex 負責程式、測試、預覽，等待驗收修改清單再修正。

## 2026-12-10 第二輪技術補強

- Max 已確認本聊天繼續幸福接力季活動頁，YouTube／影音頁工作暫停。
- 重讀雲端 brief、共同入口與 Log，brief 仍為 v1.1；沒有新的驗收修改清單。
- 將原本留在 JSX 的活動文案移至集中設定；主標與社群分享摘要共用來源，維持所有既有文字與核心規則。
- 報名開放條件補上兩個試辦季度不可重複、須含四位年份及 Q1–Q4；不代為設定已核准季度。
- TypeScript、ESLint、76項單元、production build、20項完整 smoke 均通過。
- 比對建置 HTML，更新前後活動頁可見文字共2235字，完全一致（排除空白差異）；320／390／430／1440px無溢出。
- 390px與1440px全頁截圖與上一版逐像素比對一致，視覺未變更。
- 最新技術提交與分支 Preview 將於雲端入口及本輪獨立 Log 記錄；正式報名／發布仍待指示。

## 2026-12-10 費用與組合名稱更新

- 依 Max 最新指示，名稱統一為「拉釦子三人輕奢組合」。
- Hero、方案卡、FAQ、報名前與頁尾均明示演出費全免，僅需負擔車馬費與音響租用費；自選主唱、增加樂手仍另行加價。
- 採現場來賓專屬禮遇語氣，保留資格、名額、試辦期間與費用揭露，不新增未確認優惠或價格。
- 需求補充以本次 Max 明確指示為準，雲端 brief 原文保留，變更記入 DECISIONS 及獨立 Log。
- 本輪型別、Lint、76項單元測試、正式建置及20項瀏覽器測試全數通過；320–430px手機與1440px桌面無橫向溢出，已審閱手機全頁。
