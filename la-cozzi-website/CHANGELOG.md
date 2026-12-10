# 版本變更紀錄

本文件記錄 La Cozzi 官網的重要變更。格式參考 Keep a Changelog，版本規則採語意化版本。

## 尚未發布

### 新增

- 計畫名稱統一為「幸福接力」，拉釦子三人輕奢組合標註演出方案價值 NT$20,000，保留車馬／音響費與客製加價揭露。

- 幸福接力隱藏活動頁：拉釦子三人輕奢組合、演出費全免、僅需負擔車馬費與音響租用費；含資格／流程／FAQ、集中設定、停用報名及防收錄。活動入口不加入公開導覽，保留現有 YouTube 影音整合。

- 專案接管與優化 Roadmap。
- 現況、風險、協作與正式上線文件。
- 本機環境變數範本。
- GitHub Pull Request 與 Issue 範本。
- `typecheck` npm 指令。
- `test:smoke` npm 指令。
- GitHub Actions CI 工作流程（執行 typecheck、lint、build 與 Playwright Chromium smoke tests，並升級 actions 至 v5）。
- Playwright Chromium 核心唯讀 Smoke Tests（涵蓋 7 大核心路徑可用性、主要導覽、報價安全驗證、後台登入頁與 SEO 端點）。
- 災害回復與備份準備度手冊（`docs/RECOVERY.md`，涵蓋 Vercel 回滾步驟、網域鎖定暫停自動部署機制與解除步驟、Hobby 與 Pro/Enterprise 方案回滾資格、資料庫異動相容性決策、PostgreSQL 與 Storage 備份中繼資料盤點、事故處置順序與還原演練前置條件；準備度評估為「部分完成 / 待確認」，AG-003）。
- 新增通用 AG 任務範本（`docs/tasks/AG-TASK-TEMPLATE.md`，定義 17 項標準章節與授權規則）。
- 新增 AG 任務文件索引（`docs/tasks/README.md`）。
- 完成 AG-007：建立可重複使用的通用 AG 任務範本與任務文件索引。新版 `docs/tasks/AG-TASK-TEMPLATE.md` 已取代舊版 `docs/AG_TASK_TEMPLATE.md`，舊版重複範本已移除，通用範本的唯一正式位置為 `docs/tasks/AG-TASK-TEMPLATE.md`。
- 新增純邏輯單元測試基準（`test:unit` npm 指令，使用 Node.js 內建 `node:test` 與既有 `tsx` 執行 44 項純邏輯單元測試，保護 `utils.ts` 與 `session.ts`，AG-008）。
- 將單元測試納入 GitHub Actions CI 工作流程（於 Lint 後、Build 前執行，AG-008）。
- 新增 AG-008 任務規格文件（`docs/tasks/AG-008-UNIT-TEST-BASELINE.md`，AG-008）。
- 新增全站錯誤降級頁面（`src/app/error.tsx`，使用 Next.js 16.2.1 `unstable_retry()` 提供重試按鈕與回到首頁連結，AG-009）。
- 新增 Root Layout 錯誤最後防線（`src/app/global-error.tsx`，具備自足式行內樣式與獨立 html/body 結構，AG-009）。
- 新增官方 404 頁面（`src/app/not-found.tsx`，提供首頁與演出影音頁導覽連結，AG-009）。
- 新增 404 錯誤頁面 Playwright 冒煙測試（`tests/smoke/error-pages.spec.ts`，驗證 404 狀態碼、介面文字、導覽連結與無水平溢位，AG-009）。
- 新增 AG-009 任務規格文件（`docs/tasks/AG-009-ERROR-FALLBACKS.md`，AG-009）。
- 新增登入、密碼與權限純邏輯單元測試（`tests/unit/auth.test.ts`，共 21 項測試，保護帳號正規化、密碼長度與邊界驗證、bcrypt 密碼雜湊與比對、文章編輯權限矩陣及安全常數契約；累計純邏輯單元測試達 65 項，AG-010）。
- 新增 AG-010 任務規格文件（`docs/tasks/AG-010-AUTH-UNIT-TESTS.md`，AG-010）。
- 新增字型建置穩定化技術調查與規劃報告（`docs/FONT_BUILD_RELIABILITY.md`，詳實盤點 `next/font/google` 產生的樣式表包含 884 個 CSS `@font-face` 規則，正式建置產生 221 個不重複的 WOFF2 字型資源（合計 10,134,980 位元組），客觀比較各方案並制定候選折衷與備用自託管規格，AG-011）。
- 新增 AG-011 任務規格文件（`docs/tasks/AG-011-FONT-BUILD-RELIABILITY-AUDIT.md`，AG-011）。
- 新增字型穩定化候選版與視覺驗證（AG-012）：英數字採用自託管 Google Fonts 官方固定來源之 Nunito Variable TTF（`src/app/fonts/Nunito-Variable.ttf`）；繁中襯線字型設計與上游來源為 Google Fonts／Noto CJK，專案實際納入之 108 個 WOFF2 unicode-range 分片（`src/app/fonts/noto-serif-tc/*.woff2`）發行來源為第三方 Fontsource npm 套件固定版本 `@fontsource-variable/noto-serif-tc@5.3.1`（非 Google Fonts 官方直接發布管道，已由固定版本、npm integrity、shasum、tarball SHA-256 與逐位元組比對驗證固定），以按需載入取代 16.85 MB 完整字型預載，確保大標題與重要文字維持完整粗體（font-bold 700 / font-black 900）份量；首頁冷快取字型傳輸量降至 757 KB（8 個請求，遠低於 2 MB 上限）；新增字型獨立性、本機 2xx 載入與無溢位 Smoke Test（`tests/smoke/fonts.spec.ts`，Smoke Tests 增為 14 項，獨立檢驗兩套字型 loaded 狀態）；新增 AG-012 任務規格文件（`docs/tasks/AG-012-LOCAL-FONT-VISUAL-VALIDATION.md`）；產出 7 條代表性路由（桌面與手機版共 28 張，保存於 `artifacts/ag-012-font-comparison/`）視覺比對截圖。注意：受限於 Next.js Turbopack IPC worker 架構，本機隔離網路建置尚未完成嚴格證明，不得宣稱 100% 離線建置已驗證。目前狀態：AG-012 候選方案與驗證已完成，等待專案負責人視覺確認，尚未正式採用。

### 變更

- 演出影音頁預設嵌入既有 YouTube 播放清單 `PLGxM3M3qVmATPQxekZaownpcmGVlcSA8l`，未設定播放清單環境變數時即可顯示播放器，並保留環境變數覆寫能力。
- README 改為 La Cozzi 官網實際開發與維運說明。
- 管理員 seed 改為必須明確提供帳號、密碼與顯示名稱，不再使用內建預設值。
- 清理既有 ESLint 基準問題至 0 錯誤、0 警告，補齊精確 TypeScript 型別並移除未使用項目。
- 更新維運手冊 (`docs/OPERATIONS.md`)、部署手冊 (`docs/DEPLOYMENT.md`)、環境變數手冊 (`docs/ENVIRONMENT.md`)、現況基準 (`docs/CURRENT_STATE.md`)、風險登記冊 (`docs/RISK_REGISTER.md`) 與 Roadmap (`docs/PROJECT_ROADMAP.md`)，精確區分 Vercel Rollback 與 Promote 操作，明定線上版本以 Vercel Current/Rollback 為準（GitHub API 僅供歷程比對），並將「必要環境變數齊全」調整為部分完成／待確認直到核對 Vercel 線上配置。
- 固定 Next.js 專案根目錄：於 `next.config.ts` 明確配置 `turbopack.root` 為專案根目錄（不依賴執行時工作目錄），由 Next.js 16 自動同步 Output File Tracing 根目錄，消除多重 lockfile 結構下的 workspace root 警告，確保本機、CI 與 Vercel 的專案範圍判定一致，且未刪除或修改任何 lockfile、套件或前台功能（AG-005）。
- 修正 GitHub 儲存庫治理檔案位置：將預設 Next.js 根目錄 README 改為專案統一入口與指引，並將 Pull Request 與 Issue 範本移至儲存庫根目錄 `.github/` 有效位置，同步移除 `la-cozzi-website/.github/` 重複範本（AG-006）。
- 更新 Roadmap 與現況基準：標記全站錯誤頁面與 404 降級行為完成（AG-009），並註記外部集中式錯誤監控或告警尚未導入。
- 更新 Roadmap 與現況基準：明確標示純邏輯單元測試基準已建立（AG-008），並註記登入 API、資料庫存取層與媒體上傳等整合測試仍待後續任務處理。
- 更新 Roadmap 與現況基準：標記登入、密碼與權限純邏輯單元測試已完成（AG-010），單元測試總數更新為 65 項，並維持 Route Handler、資料層與整合測試為待處理狀態。
- 更新 Roadmap、現況基準與風險清單：標記字型建置穩定化技術調查已完成（AG-011），並註記正式字型自託管程式碼修正仍待專案負責人核准後實作。
- 更新 Roadmap、現況基準與任務目錄：標記 AG-012 候選方案與驗證已完成，等待專案負責人視覺確認，強調未經核准前不得正式採用。

### 安全

- seed 程式碼中的預設管理員帳密 fallback 已於基礎治理中移除；統一風險清單標示正式環境舊密碼是否需輪替仍待確認。
- 盤點 Preview 與 Production 環境隔離狀態，確認無法證明完全隔離，正式將「禁止 Preview 寫入測試」提升為強制安全規範。
