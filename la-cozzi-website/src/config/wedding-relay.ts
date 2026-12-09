export const weddingRelayPath = "/invitation/happiness-7k3m9q";

type RelayStatus = "upcoming" | "open" | "paused";
export type RegistrationSettings = {
  status: RelayStatus;
  formUrl: string;
  termsConfirmed: boolean;
  trialQuarters: readonly string[];
};

// Only verified public response URLs belong here. Never use a form editor URL.
export function getPublicRegistrationUrl(settings: RegistrationSettings): string | null {
  if (settings.status !== "open" || !settings.termsConfirmed || settings.trialQuarters.length !== 2) return null;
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
  name: "幸福接力季",
  eyebrow: "拉釦子婚禮現場來賓專屬",
  title: "把今天的幸福，接力到你的婚禮。",
  introduction: "因為參加了拉釦子演出的新人婚禮，你有機會獲得我們免費到你的婚禮演出。",
  email: "lacozzi0210@gmail.com",
  logo: "/logo.png",
  registration: {
    status: "upcoming",
    formUrl: "",
    termsConfirmed: false,
    trialQuarters: [],
  } satisfies RegistrationSettings,
  story: "今天，因為新人的邀請，我們有機會用音樂相遇。也想把婚禮裡這份溫暖，接力到下一對新人身上。這份邀請只留給親自參與拉釦子演出婚禮的現場來賓；如果你或家裡的孩子正在準備婚禮，歡迎報名，讓我們有機會再次相見。",
  steps: [
    { title: "在現場，留下相遇", text: "現場掃碼，填寫聯絡資料與你自己的預計婚期。" },
    { title: "用一張照片，記住今天", text: "填寫參加的婚禮日期與新人稱呼，附一張當天現場照片，交由團隊核對。" },
    { title: "下一次，線上一起聽歌", text: "依你的婚期分組，透過 Email 收到對應梯次與正式線上抽選通知，依辦法本人上線參與。" },
  ],
  plan: [
    ["每季一組", "基本三人組婚禮演出"],
    ["免費項目", "基本演出費"],
    ["另付項目", "音響費用"],
    ["基本安排", "不開放選歌，主唱由樂團指定"],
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
    ["為什麼要登入 Google 帳號？", "Google 表單的照片上傳功能需要登入 Google 帳號。請先準備一張當天現場婚禮照片；正式報名入口開放後會另開 Google 表單。"],
    ["我的婚期會分在哪一梯？", "依你自己的預計婚期所屬季度分組，不依報名時間或參加哪場婚禮分組。季度與預計抽選窗口請見上方對照表；表中的窗口不代表該梯已確定舉行。"],
    ["什麼時候抽選？", "約在婚期所屬季度開始前一個半月安排。正式日期與線上進場方式另以 Email 通知；目前試辦涵蓋哪兩季仍待確認。"],
    ["一定要本人上線參與嗎？", "正式線上抽選要求本人上線參與，進場方式與參與辦法另行通知。父母代報時的線上確認方式尚待定案，不先承諾父母可取代新人參與。"],
    ["免費包含音響費嗎？", "不包含。免費的是基本三人組演出費，音響費用另計。服務地區、演出長度與可能的額外費用，會在正式開放前確認。"],
    ["可以選歌或指定主唱嗎？", "基本方案不開放選歌，主唱由樂團指定。自選主唱或增加樂手可另行加價，價格、可選人員及檔期須另外確認。"],
    ["婚期還沒確定，或超過試辦期間呢？", "婚期未定者先待分組確認；預計先試辦兩季，較後面的季度視營運狀況另行通知，不保證每個婚期都有活動。"],
    ["已過抽選時間才報名怎麼辦？", "由團隊聯繫確認，不自動補抽，也不自動挪到其他季度。"],
    ["如何更新婚期、停止通知或申請刪除資料？", "請回覆活動信，或聯繫 lacozzi0210@gmail.com，由團隊協助更正、停止通知或處理刪除申請。"],
  ],
} as const;
