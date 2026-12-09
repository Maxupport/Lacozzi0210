import type { Metadata } from "next";
import Image from "next/image";
import { weddingRelay as content, getPublicRegistrationUrl } from "@/config/wedding-relay";
import styles from "./relay.module.css";

export const metadata: Metadata = {
  title: "幸福接力季｜La Cozzi 拉釦子樂團",
  description: content.introduction,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: { title: content.title, description: content.introduction, url: null },
  twitter: { title: content.title, description: content.introduction },
};

export default function WeddingRelayPage() {
  const formUrl = getPublicRegistrationUrl(content.registration);
  const paused = (content.registration.status as string) === "paused";

  return (
    <main className={styles.page} id="top">
      <a className={styles.skip} href="#invitation">跳至活動內容</a>
      <header className={styles.header}>
        <Image src={content.logo} alt="La Cozzi 拉釦子樂團" width={500} height={230} priority className={styles.logo} />
        <span className={styles.headerNote}>一場相遇，一份幸福接力</span>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div>
            <p className={styles.eyebrow}>{content.eyebrow}</p>
            <h1 id="hero-title">把今天的幸福，<br />接力到<br className={styles.mobileBreak} />你的婚禮。</h1>
            <p className={styles.heroIntro}>{content.introduction}</p>
            <a className={styles.primary} href="#plan">查看方案並報名 <span aria-hidden="true">↗</span></a>
            <p className={styles.heroTerms}>每季抽出一組基本三人組演出；<br />基本演出費免費，音響另計。</p>
          </div>
          <aside className={styles.invitationCard} aria-label="幸福接力邀請">
            <span className={styles.cardLabel}>La Cozzi · {content.name}</span>
            <div className={styles.rings} aria-hidden="true"><span /><span /><span /></div>
            <p className={styles.cardPoem}>今天，為他們祝福。<br />下一次，<br />讓音樂陪伴你們。</p>
            <p className={styles.cardFoot}>獻給在婚禮現場<br />與我們一起聽歌的你</p>
          </aside>
        </div>
        <div className={styles.heroBottom}><span>從這場婚禮，走向下一段故事</span><a href="#invitation" aria-label="向下閱讀邀請">↓</a></div>
      </section>

      <section className={styles.story} id="invitation" aria-labelledby="story-title">
        <p className={styles.sectionLabel}>01 / 一份來自現場的邀請</p>
        <div className={styles.storyGrid}>
          <h2 id="story-title">因為今天相遇，<br />所以想把幸福<br />繼續傳下去。</h2>
          <div><p>{content.story}</p><p className={styles.note}>僅限當天親自到場的來賓。到場父母也可以替孩子報名，留下父母自己的聯絡資料。</p></div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="steps-title">
        <p className={styles.sectionLabel}>02 / 讓幸福接力的三步</p>
        <h2 id="steps-title">下一場相見，從這裡開始。</h2>
        <ol className={styles.steps}>
          {content.steps.map((step, i) => <li key={step.title}><span className={styles.stepNumber}>0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}
        </ol>
        <p className={styles.note}>送出後，由團隊人工核對並安排收件與預計分組通知。收到通知不代表出席核對通過或得獎，請留意 Email 與垃圾郵件。</p>
      </section>

      <section className={styles.planSection} id="plan" aria-labelledby="plan-title">
        <div className={styles.planIntro}>
          <p className={styles.sectionLabel}>03 / 婚禮演出方案</p>
          <h2 id="plan-title">把真實的音樂，<br />帶到你們的那一天。</h2>
          <p>每季抽出一組新人，讓基本三人組的現場演出，成為婚禮裡的一份祝福。</p>
          <p className={styles.note}>預計先試辦兩季、約半年。實際涵蓋季度待確認，較後面的婚期須待續辦通知。</p>
        </div>
        <div className={styles.planCard}>
          <p className={styles.cardLabel}>請在報名前，先認識這份邀請</p>
          <h3>基本三人組婚禮演出</h3>
          <dl>{content.plan.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className={styles.planPending}>服務地區、演出長度、音響與可能額外費用，以及檔期、取消等條件仍待確認；正式開放前會補齊。</p>
          <a className={styles.secondary} href="#registration">已了解方案，查看報名狀態 <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="quarter-title">
        <p className={styles.sectionLabel}>04 / 依你的婚期，安排下一次相見</p>
        <div className={styles.quarterGrid}>
          <div><h2 id="quarter-title">看的是你的婚期，<br />不是今天的日期。</h2><p>依預計婚期所屬季度分組，約在該季開始前一個半月安排線上音樂與抽選活動，正式日期與進場方式另以 Email 通知。</p></div>
          <div className={styles.tableWrap}><table><caption>婚期季度與預計抽選窗口</caption><thead><tr><th scope="col">你的婚期</th><th scope="col">預計抽選窗口</th></tr></thead><tbody>{content.quarters.map(([quarter, window]) => <tr key={quarter}><th scope="row">{quarter}</th><td>{window}</td></tr>)}</tbody></table><p className={styles.note}>以上為分組規則，不代表所有季度都已開放。婚期未定或已過窗口者，由團隊另行確認，不自動補抽或挪梯。</p></div>
        </div>
      </section>

      <section className={styles.registration} id="registration" aria-labelledby="registration-title">
        <p className={styles.sectionLabel}>05 / 留下資料，把下一場幸福交給音樂</p>
        <h2 id="registration-title">期待在你的婚禮，<br />再唱一首歌。</h2>
        <p>限親自到場的婚禮來賓。請備妥一張當天現場照片，<br className={styles.desktopBreak} />上傳需要登入 Google 帳號。</p>
        <div className={styles.registrationPanel}>
          {formUrl ? <><a className={styles.primary} href={formUrl} target="_blank" rel="noopener noreferrer">開啟報名表 <span aria-hidden="true">↗</span></a><p className={styles.note}>另開 Google 表單；填寫後可切回本頁。送出完整資料仍須團隊核對，並不等於得獎。</p></> : <><button className={styles.disabled} disabled>{paused ? "報名暫停中" : "報名即將開放"}</button><p>正式報名入口與活動條件確認後，會在這裡開放。<br />目前尚無法報名，如有問題歡迎聯繫我們。</p></>}
          <a className={styles.email} href={`mailto:${content.email}`}>{content.email}</a>
        </div>
        <p className={styles.privacy}>資料與照片僅供本活動出席核對、分組及通知，不公開名單或照片，也不將照片用於社群宣傳。資料保存與刪除規則將於正式開放前確認。本週通知由團隊人工處理。</p>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <p className={styles.sectionLabel}>06 / 你可能想知道</p>
        <h2 id="faq-title">把小疑問，先聊清楚。</h2>
        <div className={styles.faqs}>{content.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className={styles.about} aria-labelledby="about-title">
        <p className={styles.sectionLabel}>07 / 是我們，陪你把幸福接力下去</p>
        <h2 id="about-title">認識 La Cozzi 拉釦子樂團</h2>
        <p>想更認識陪你把幸福接力下去的我們？看看拉釦子的故事、一起演出的夥伴，以及真實婚禮裡的音樂。</p>
        <div className={styles.bandLinks}>{content.bandLinks.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"><span>{link.label}<span aria-hidden="true"> ↗</span></span><small>{link.description}・另開分頁</small></a>)}</div>
      </section>

      <footer className={styles.footer}>
        <Image src={content.logo} alt="La Cozzi 拉釦子樂團" width={500} height={230} className={styles.logo} />
        <div><p>現場相遇，幸福接力。</p><a href={`mailto:${content.email}`}>{content.email}</a><p className={styles.footerTerms}>基本演出費免費，音響另計。不選歌，主唱由樂團指定。<br />現場來賓專屬；完整報名仍須核對，並不代表得獎。</p></div>
        <a href="#top" className={styles.backTop}>回到頂端 ↑</a>
      </footer>
    </main>
  );
}
