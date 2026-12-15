export const weddingRelayPath = "/invitation/happiness-7k3m9q";
// Temporarily archived by Max on 2026-12-15. Keep all content for a future restart.
export const weddingRelayArchived = true;
const titleLines = ["把今天的幸福，", "接力到你的婚禮。"] as const;

type RelayStatus = "upcoming" | "open" | "paused";
export type RegistrationSettings = {
  status: RelayStatus;
  formUrl: string;
  formVerified: boolean;
};

// Only verified public response URLs belong here. Never use a form editor URL.
export function getPublicRegistrationUrl(settings: RegistrationSettings): string | null {
  // Opening registration collects details; it does not confirm a trial quarter or eligibility.
  if (settings.status !== "open" || !settings.formVerified) return null;
  try {
    const url = new URL(settings.formUrl);
    if (url.protocol !== "https:" || url.username || url.password || url.port) return null;
    const isResponse = url.hostname === "docs.google.com" && /^\/forms\/d\/e\/[a-zA-Z0-9_-]+\/viewform\/?$/.test(url.pathname);
    if (!isResponse || url.search || url.hash) return null;
    return url.href;
  } catch {
    return null;
  }
}

export const weddingRelay = {
  name: "幸福接力",
  eyebrow: "拉釦子婚禮現場來賓專屬",
  title: titleLines.join(""),
  titleLines,
  introduction: "因為參加了拉釦子演出的新人婚禮，你有機會將這份感動帶回自己的婚禮，獲得拉釦子三人輕奢組合免費 6 首歌演出的專屬祝福。",
  email: "lacozzi0210@gmail.com",
  logo: "/logo.png",
  copy: {
    skip: "跳至活動內容",
    headerNote: "一場相遇，一份幸福接力",
    hero: {
      primary: "立即報名",
      secondary: "先看活動辦法",
      introduction: "每季抽出一組新人，送上免費 6 首歌的婚禮現場演出。",
      preparation: "報名時請附一張今天的現場照片，上傳需登入 Google 帳號。",
      terms: ["限今天親自到場的婚禮來賓報名。", "免費 6 首歌演出，車馬費與音響租用費另計。"],
      invitationLabel: "幸福接力邀請",
      poem: ["今天，為他們祝福。", "下一次，", "讓音樂陪伴你們。"],
      dedication: ["獻給在婚禮現場", "與我們一起聽歌的你"],
      bottom: "從這場婚禮，走向下一段故事",
      readMore: "向下閱讀邀請",
    },
    bandPreview: {
      label: "La Cozzi / 真實婚禮現場",
      title: "先聽一段，認識拉釦子。",
      sentences: [
        "La Cozzi 拉釦子樂團，以全程真實演奏的手作音樂，陪伴婚禮裡每個重要時刻。",
        "我們用有溫度、不喧賓奪主的現場演出，讓音樂自然融入你們的故事。",
      ],
      videoId: "KzGJkXrdnZM",
      videoTitle: "拉釦子婚禮現場演出｜女孩（淡水嘉廬）",
      caption: "〈女孩〉・新北市淡水嘉廬婚禮現場｜選自拉釦子官方演出精選",
      watchLabel: "在 YouTube 觀看這支演出",
    },
    steps: {
      label: "02 / 參加只要三步",
      title: "下一場相見，從這裡開始。",
      note: "送出後，團隊會核對出席資料，再用 Email 通知你，記得留意垃圾郵件。",
    },
    plan: {
      label: "01 / 婚禮演出方案",
      title: ["把真實的音樂，", "帶到你們的那一天。"],
      introduction: "每季抽出一組新人，送上拉釦子三人輕奢組合，免費 6 首歌演出，讓真實的現場音樂陪你們走進婚禮。",
      trialNote: "先試辦兩季。婚期較晚也歡迎先登記，有對應梯次會第一時間通知你。",
      cardLabel: "留給現場來賓的專屬婚禮禮遇",
      cardTitle: "拉釦子三人輕奢組合",
      value: "免費 6 首歌演出",
      pending: "車馬費與音響租用費依地區與場地而定，確認演出前會先跟你說明清楚。",
      primary: "了解了，前往報名",
    },
    quarters: {
      label: "03 / 依婚期安排抽選",
      title: ["看的是你的婚期，", "不是今天的日期。"],
      introduction: "在你婚期那一季開始前約一個半月，舉行線上音樂與抽選，時間會用 Email 通知你。",
      caption: "婚期季度與預計抽選窗口",
      headings: ["你的婚期", "預計抽選窗口"],
      note: "實際舉辦的梯次以 Email 通知為準；已抽完的梯次無法補抽。",
    },
    registration: {
      label: "04 / 留下資料",
      title: ["期待在你的婚禮，", "再唱一首歌。"],
      introduction: ["約 1 分鐘填完。請備妥一張今天的現場照片，", "上傳需要登入 Google 帳號。"],
      valueNote: "獲選新人可享拉釦子三人輕奢組合免費 6 首歌演出，車馬費與音響租用費另計；自選主唱或增加樂手可另行加價。",
      primary: "開啟報名表",
      openNote: "另開 Google 表單，填完可切回本頁。",
      upcoming: "報名即將開放",
      paused: "報名暫停中",
      closedNote: ["正式報名入口與活動條件確認後，會在這裡開放。", "目前尚無法報名，如有問題歡迎聯繫我們。"],
      privacy: "資料與照片只用於核對出席與活動通知，不會公開。如需更正、停止通知或刪除資料，請來信活動信箱。",
    },
    faq: { label: "05 / 常見問題", title: "把小疑問，先聊清楚。" },
    about: {
      label: "06 / 認識拉釦子",
      title: "認識 La Cozzi 拉釦子樂團",
      introduction: "想多認識我們？看看樂團故事、團員，以及更多婚禮現場的音樂。",
      newTab: "另開分頁",
    },
    footer: {
      title: "現場相遇，幸福接力。",
      terms: ["拉釦子三人輕奢組合免費 6 首歌演出，車馬費與音響租用費另計；自選主唱或增加樂手另行加價。", "限婚禮現場來賓，送出資料後由團隊核對。"],
      backTop: "回到頂端 ↑",
    },
  },
  registration: {
    status: "open",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfGxz4KWRVdKGxtV4FyaH3FIZbKNtQS_FTlg_xYLFcg1G3QOg/viewform",
    formVerified: true,
  } satisfies RegistrationSettings,
  steps: [
    { title: "在現場，留下相遇", text: "掃描現場 QR Code，留下聯絡方式和你的預計婚期。" },
    { title: "用一張照片，記住今天", text: "附一張今天的現場照片，讓我們確認你在場。" },
    { title: "下一次，線上一起聽歌", text: "依婚期分組，收到 Email 通知後，本人上線參加音樂與抽選活動。" },
  ],
  plan: [
    ["每季一組", "拉釦子三人輕奢組合"],
    ["專屬禮遇", "拉釦子三人輕奢組合，免費 6 首歌演出"],
    ["僅需負擔", "車馬費與音響租用費"],
    ["演出安排", "曲目與主唱由樂團為你們量身安排"],
    ["加價選項", "自選主唱、增加樂手；價格與檔期另行確認"],
  ],
  quarters: [
    ["Q1・1–3 月", "前一年 11 月中旬"],
    ["Q2・4–6 月", "同年 2 月中旬"],
    ["Q3・7–9 月", "同年 5 月中旬"],
    ["Q4・10–12 月", "同年 8 月中旬"],
  ],
  bandLinks: [
    { label: "樂團簡介", description: "關於我們與手作音樂", href: "/brand" },
    { label: "認識團員", description: "一起演出的溫暖夥伴", href: "/partners" },
    { label: "演出影片", description: "聽見真實現場的聲音", href: "/videos" },
  ],
  faqs: [
    ["誰可以報名？", "今天親自參加拉釦子演出婚禮的來賓。網址或 QR Code 轉傳給沒到場的人，不會取得資格。"],
    ["父母可以替子女報名嗎？", "可以，但父母本人必須到場，並留下自己的聯絡方式。之後會再跟新人本人確認。"],
    ["什麼時候抽選？", "在你婚期那一季開始前約一個半月，時間和線上參加方式會用 Email 通知；抽選需本人上線參加。"],
    ["婚期還沒確定怎麼辦？", "也可以先報名。確定後請來信更新，我們會安排對應梯次；已抽完的梯次無法補抽。"],
    ["費用怎麼算？", "免費 6 首歌演出，只需負擔車馬費與音響租用費，金額依地區與場地而定，確認演出前會先說明。想自選主唱或增加樂手，可另行加價。"],
  ],
} as const;
