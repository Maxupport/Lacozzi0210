import type { Metadata } from "next";
import Image from "next/image";
import { Fragment } from "react";
import { weddingRelay as content, getPublicRegistrationUrl } from "@/config/wedding-relay";
import styles from "./relay.module.css";

export const metadata: Metadata = {
  title: `${content.name}｜La Cozzi 拉釦子樂團`,
  description: content.introduction,
  robots: { index: false, follow: false, googleBot: { index: false, follow: false } },
  openGraph: { title: content.title, description: content.introduction, url: null },
  twitter: { title: content.title, description: content.introduction },
};

function withLineBreaks(lines: readonly string[], breakClass?: string) {
  return lines.map((line, index) => <Fragment key={index}>{index > 0 && <br className={breakClass} />}{line}</Fragment>);
}

export default function WeddingRelayPage() {
  const formUrl = getPublicRegistrationUrl(content.registration);
  const paused = (content.registration.status as string) === "paused";

  return (
    <main className={styles.page} id="top">
      <a className={styles.skip} href="#invitation">{content.copy.skip}</a>
      <header className={styles.header}>
        <Image src={content.logo} alt="La Cozzi 拉釦子樂團" width={500} height={230} priority className={styles.logo} />
        <span className={styles.headerNote}>{content.copy.headerNote}</span>
      </header>

      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroInner}>
          <div>
            <p className={styles.eyebrow}>{content.eyebrow}</p>
            <h1 id="hero-title">{withLineBreaks(content.titleLines)}</h1>
            <p className={styles.heroIntro}>{content.copy.hero.introduction}</p>
            <p className={styles.heroTerms}>{withLineBreaks(content.copy.hero.terms)}</p>
            <div className={styles.heroActions}>
              {formUrl ? <a className={styles.primary} href={formUrl} target="_blank" rel="noopener noreferrer" aria-describedby="hero-preparation">{content.copy.hero.primary} <span aria-hidden="true">↗</span></a> : <p className={styles.heroStatus} role="status">{paused ? content.copy.registration.paused : content.copy.registration.upcoming}</p>}
              <a className={styles.heroSecondary} href="#plan">{content.copy.hero.secondary} <span aria-hidden="true">↓</span></a>
            </div>
            {formUrl && <p className={styles.heroPreparation} id="hero-preparation">{content.copy.hero.preparation}</p>}
          </div>
          <aside className={styles.invitationCard} aria-label={content.copy.hero.invitationLabel}>
            <span className={styles.cardLabel}>La Cozzi · {content.name}</span>
            <div className={styles.rings} aria-hidden="true"><span /><span /><span /></div>
            <p className={styles.cardPoem}>{withLineBreaks(content.copy.hero.poem)}</p>
            <p className={styles.cardFoot}>{withLineBreaks(content.copy.hero.dedication)}</p>
          </aside>
        </div>
        <div className={styles.heroBottom}><span>{content.copy.hero.bottom}</span><a href="#invitation" aria-label={content.copy.hero.readMore}>↓</a></div>
      </section>

      <section className={styles.bandPreview} aria-labelledby="band-preview-title">
        <div className={styles.bandPreviewCopy}>
          <p className={styles.sectionLabel}>{content.copy.bandPreview.label}</p>
          <h2 id="band-preview-title">{content.copy.bandPreview.title}</h2>
          {content.copy.bandPreview.sentences.map(sentence => <p key={sentence}>{sentence}</p>)}
        </div>
        <figure className={styles.featuredVideo}>
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${content.copy.bandPreview.videoId}?autoplay=0&playsinline=1&rel=0`}
            title={content.copy.bandPreview.videoTitle}
            width="560"
            height="315"
            loading="lazy"
            allow="encrypted-media; picture-in-picture; fullscreen"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
          <figcaption>{content.copy.bandPreview.caption}</figcaption>
          <a href={`https://www.youtube.com/watch?v=${content.copy.bandPreview.videoId}`} target="_blank" rel="noopener noreferrer">{content.copy.bandPreview.watchLabel} <span aria-hidden="true">↗</span></a>
        </figure>
      </section>

      <section className={styles.story} id="invitation" aria-labelledby="story-title">
        <p className={styles.sectionLabel}>{content.copy.story.label}</p>
        <div className={styles.storyGrid}>
          <h2 id="story-title">{withLineBreaks(content.copy.story.title)}</h2>
          <div><p>{content.story}</p><p className={styles.note}>{content.copy.story.note}</p></div>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="steps-title">
        <p className={styles.sectionLabel}>{content.copy.steps.label}</p>
        <h2 id="steps-title">{content.copy.steps.title}</h2>
        <ol className={styles.steps}>
          {content.steps.map((step, i) => <li key={step.title}><span className={styles.stepNumber}>0{i + 1}</span><h3>{step.title}</h3><p>{step.text}</p></li>)}
        </ol>
        <p className={styles.note}>{content.copy.steps.note}</p>
      </section>

      <section className={styles.planSection} id="plan" aria-labelledby="plan-title">
        <div className={styles.planIntro}>
          <p className={styles.sectionLabel}>{content.copy.plan.label}</p>
          <h2 id="plan-title">{withLineBreaks(content.copy.plan.title)}</h2>
          <p>{content.copy.plan.introduction}</p>
          <p className={styles.note}>{content.copy.plan.trialNote}</p>
        </div>
        <div className={styles.planCard}>
          <p className={styles.cardLabel}>{content.copy.plan.cardLabel}</p>
          <h3>{content.copy.plan.cardTitle}</h3>
          <p className={styles.planValue}>{content.copy.plan.value}</p>
          <dl>{content.plan.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
          <p className={styles.planPending}>{content.copy.plan.pending}</p>
          <a className={styles.secondary} href="#registration">{content.copy.plan.primary} <span aria-hidden="true">↓</span></a>
        </div>
      </section>

      <section className={styles.section} aria-labelledby="quarter-title">
        <p className={styles.sectionLabel}>{content.copy.quarters.label}</p>
        <div className={styles.quarterGrid}>
          <div><h2 id="quarter-title">{withLineBreaks(content.copy.quarters.title)}</h2><p>{content.copy.quarters.introduction}</p></div>
          <div className={styles.tableWrap}><table><caption>{content.copy.quarters.caption}</caption><thead><tr><th scope="col">{content.copy.quarters.headings[0]}</th><th scope="col">{content.copy.quarters.headings[1]}</th></tr></thead><tbody>{content.quarters.map(([quarter, window]) => <tr key={quarter}><th scope="row">{quarter}</th><td>{window}</td></tr>)}</tbody></table><p className={styles.note}>{content.copy.quarters.note}</p></div>
        </div>
      </section>

      <section className={styles.registration} id="registration" aria-labelledby="registration-title">
        <p className={styles.sectionLabel}>{content.copy.registration.label}</p>
        <h2 id="registration-title">{withLineBreaks(content.copy.registration.title)}</h2>
        <p>{content.copy.registration.valueNote}</p>
        <p>{withLineBreaks(content.copy.registration.introduction, styles.desktopBreak)}</p>
        <div className={styles.registrationPanel}>
          {formUrl ? <><a className={styles.primary} href={formUrl} target="_blank" rel="noopener noreferrer">{content.copy.registration.primary} <span aria-hidden="true">↗</span></a><p className={styles.note}>{content.copy.registration.openNote}</p></> : <><button className={styles.disabled} disabled>{paused ? content.copy.registration.paused : content.copy.registration.upcoming}</button><p>{withLineBreaks(content.copy.registration.closedNote)}</p></>}
          <a className={styles.email} href={`mailto:${content.email}`}>{content.email}</a>
        </div>
        <p className={styles.privacy}>{content.copy.registration.privacy}</p>
      </section>

      <section className={styles.section} aria-labelledby="faq-title">
        <p className={styles.sectionLabel}>{content.copy.faq.label}</p>
        <h2 id="faq-title">{content.copy.faq.title}</h2>
        <div className={styles.faqs}>{content.faqs.map(([question, answer]) => <details key={question}><summary>{question}<span aria-hidden="true">＋</span></summary><p>{answer}</p></details>)}</div>
      </section>

      <section className={styles.about} aria-labelledby="about-title">
        <p className={styles.sectionLabel}>{content.copy.about.label}</p>
        <h2 id="about-title">{content.copy.about.title}</h2>
        <p>{content.copy.about.introduction}</p>
        <div className={styles.bandLinks}>{content.bandLinks.map(link => <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer"><span>{link.label}<span aria-hidden="true"> ↗</span></span><small>{link.description}・{content.copy.about.newTab}</small></a>)}</div>
      </section>

      <footer className={styles.footer}>
        <Image src={content.logo} alt="La Cozzi 拉釦子樂團" width={500} height={230} className={styles.logo} />
        <div><p>{content.copy.footer.title}</p><a href={`mailto:${content.email}`}>{content.email}</a><p className={styles.footerTerms}>{withLineBreaks(content.copy.footer.terms)}</p></div>
        <a href="#top" className={styles.backTop}>{content.copy.footer.backTop}</a>
      </footer>
    </main>
  );
}
