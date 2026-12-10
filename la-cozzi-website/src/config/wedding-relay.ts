export const weddingRelayPath = "/invitation/happiness-7k3m9q";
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
  introduction: "因為參加了拉釦子演出的新人婚禮，你有機會將這份感動帶回自己的婚禮，獲得拉釦子三人輕奢組合免費演出的專屬祝福。",
  email: "lacozzi0210@gmail.com",
  logo: "/logo.png",
  copy: {
    skip: "跳至活動內容",
    headerNote: "一場相遇，一份幸福接力",
    hero: {
      primary: "立即報名",
      secondary: "先看活動辦法",
      introduction: "把現場相遇的音樂，接力成你們的婚禮祝福。",
      preparation: "請準備一張當天的婚禮現場照片，上傳需登入 Google 帳號。",
      terms: ["限親自到場的婚禮來賓，每季抽出一組新人。", "基本演出費全免，車馬費與音響租用費另計。"],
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
    story: {
      label: "01 / 一份來自現場的邀請",
      title: ["因為今天相遇，", "所以想把幸福", "繼續傳下去。"],
      note: "僅限當天親自到場的來賓。到場父母也可以替孩子報名，留下父母自己的聯絡資料。",
    },
    steps: {
      label: "02 / 讓幸福接力的三步",
      title: "下一場相見，從這裡開始。",
      note: "送出後，由團隊人工核對並安排收件與預計分組通知。收到通知不代表出席核對通過或得獎，請留意 Email 與垃圾郵件。",
    },
    plan: {
      label: "03 / 婚禮演出方案",
      title: ["把真實的音樂，", "帶到你們的那一天。"],
      introduction: "把現場相遇的感動，接力成你們的婚禮禮遇。每季抽出一組新人，享拉釦子三人輕奢組合演出費全免，讓真實的現場音樂為你們的那一天添上光彩。",
      trialNote: "預計先試辦兩季、約半年。實際涵蓋季度待確認，較後面的婚期須待續辦通知。",
      cardLabel: "留給現場來賓的專屬婚禮禮遇",
      cardTitle: "拉釦子三人輕奢組合",
      value: "價值 NT$20,000",
      pending: "車馬費與音響租用費的金額、服務地區、演出長度，以及檔期、取消等條件，將在確認演出安排前清楚說明。",
      primary: "已了解方案，查看報名狀態",
    },
    quarters: {
      label: "04 / 依你的婚期，安排下一次相見",
      title: ["看的是你的婚期，", "不是今天的日期。"],
      introduction: "依預計婚期所屬季度分組，約在該季開始前一個半月安排線上音樂與抽選活動，正式日期與進場方式另以 Email 通知。",
      caption: "婚期季度與預計抽選窗口",
      headings: ["你的婚期", "預計抽選窗口"],
      note: "以上為分組規則，不代表所有季度都已開放。婚期未定或已過窗口者，由團隊另行確認，不自動補抽或挪梯。",
    },
    registration: {
      label: "05 / 留下資料，把下一場幸福交給音樂",
      title: ["期待在你的婚禮，", "再唱一首歌。"],
      introduction: ["限親自到場的婚禮來賓。請備妥一張當天現場照片，", "上傳需要登入 Google 帳號。"],
      valueNote: "獲選新人可享價值 NT$20,000 的拉釦子三人輕奢組合，演出費全免，僅需負擔車馬費與音響租用費。自選主唱或增加樂手，可另行加價安排。",
      primary: "開啟報名表",
      openNote: "另開 Google 表單；填寫後可切回本頁。送出完整資料仍須團隊核對，並不等於得獎。",
      upcoming: "報名即將開放",
      paused: "報名暫停中",
      closedNote: ["正式報名入口與活動條件確認後，會在這裡開放。", "目前尚無法報名，如有問題歡迎聯繫我們。"],
      privacy: "資料與照片僅供本活動出席核對、分組及通知，不公開名單或照片，也不將照片用於社群宣傳。資料保存與刪除說明請見報名表；如需更正、停止通知或申請刪除，請聯繫活動信箱。本週通知由團隊人工處理。",
    },
    faq: { label: "06 / 你可能想知道", title: "把小疑問，先聊清楚。" },
    about: {
      label: "07 / 是我們，陪你把幸福接力下去",
      title: "認識 La Cozzi 拉釦子樂團",
      introduction: "想更認識陪你把幸福接力下去的我們？看看拉釦子的故事、一起演出的夥伴，以及真實婚禮裡的音樂。",
      newTab: "另開分頁",
    },
    footer: {
      title: "現場相遇，幸福接力。",
      terms: ["拉釦子三人輕奢組合演出費全免，僅需負擔車馬費與音響租用費。不選歌，主唱由樂團指定；自選主唱或增加樂手另行加價。", "現場來賓專屬；完整報名仍須核對，並不代表得獎。"],
      backTop: "回到頂端 ↑",
    },
  },
  registration: {
    status: "open",
    formUrl: "https://docs.google.com/forms/d/e/1FAIpQLSfGxz4KWRVdKGxtV4FyaH3FIZbKNtQS_FTlg_xYLFcg1G3QOg/viewform",
    formVerified: true,
  } satisfies RegistrationSettings,
  story: "今天，因為新人的邀請，我們有機會用音樂相遇。也想把婚禮裡這份溫暖，接力到下一對新人身上。這份邀請只留給親自參與拉釦子演出婚禮的現場來賓；如果你或家裡的孩子正在準備婚禮，歡迎報名，讓我們有機會再次相見。",
  steps: [
    { title: "在現場，留下相遇", text: "現場掃碼，填寫聯絡資料與你自己的預計婚期。" },
    { title: "用一張照片，記住今天", text: "填寫參加的婚禮日期與新人稱呼，附一張當天現場照片，交由團隊核對。" },
    { title: "下一次，線上一起聽歌", text: "依你的婚期分組，透過 Email 收到對應梯次與正式線上抽選通知，依辦法本人上線參與。" },
  ],
  plan: [
    ["每季一組", "拉釦子三人輕奢組合"],
    ["專屬禮遇", "拉釦子三人輕奢組合演出費全免"],
    ["僅需負擔", "車馬費與音響租用費"],
    ["演出安排", "不開放選歌，主唱由樂團指定"],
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
    ["誰可以報名？", "僅限親自參加由拉釦子演出的新人婚禮之現場來賓。轉傳網址或 QR Code，不會讓未到場的人取得資格。"],
    ["父母可以替孩子報名嗎？", "可以，但父母本人必須到場，並留下自己的姓名、Email 與電話。後續再由新人本人確認；父母代報時的線上確認方式，將依正式辦法另行通知。"],
    ["為什麼需要一張現場照片？", "照片只供團隊核對出席，不會公開，也不作社群宣傳素材。送出完整資料不等於通過出席核對、取得抽選資格或得獎。"],
    ["為什麼要登入 Google 帳號？", "Google 表單的照片上傳功能需要登入 Google 帳號。請先準備一張當天現場婚禮照片；點選「開啟報名表」會另開 Google 表單。"],
    ["我的婚期會分在哪一梯？", "依你自己的預計婚期所屬季度分組，不依報名時間或參加哪場婚禮分組。季度與預計抽選窗口請見上方對照表；表中的窗口不代表該梯已確定舉行。"],
    ["什麼時候抽選？", "約在婚期所屬季度開始前一個半月安排。正式日期與線上進場方式另以 Email 通知；目前試辦涵蓋哪兩季仍待確認。"],
    ["一定要本人上線參與嗎？", "正式線上抽選要求本人上線參與，進場方式與參與辦法另行通知。父母代報時的線上確認方式尚待定案，不先承諾父母可取代新人參與。"],
    ["這份專屬婚禮禮遇包含什麼？", "獲選新人可享價值 NT$20,000 的拉釦子三人輕奢組合演出方案，演出費全免，僅需負擔車馬費與音響租用費。車馬費與音響租用費的金額、服務地區與演出長度，會在確認演出安排前清楚說明；如希望自選主唱或增加樂手，可另行加價並確認檔期。"],
    ["可以選歌或指定主唱嗎？", "輕奢組合不開放選歌，主唱由樂團指定。自選主唱或增加樂手可另行加價，價格、可選人員及檔期須另外確認。"],
    ["婚期還沒確定，或超過試辦期間呢？", "婚期未定者先待分組確認；預計先試辦兩季，較後面的季度視營運狀況另行通知，不保證每個婚期都有活動。"],
    ["已過抽選時間才報名怎麼辦？", "由團隊聯繫確認，不自動補抽，也不自動挪到其他季度。"],
    ["如何更新婚期、停止通知或申請刪除資料？", "請回覆活動信，或聯繫 lacozzi0210@gmail.com，由團隊協助更正、停止通知或處理刪除申請。"],
  ],
} as const;
