import Link from "next/link";
import { Shell, ProgramCard, Empty, PastorSection, ContactSection } from "../components/Site";
import Reveal from "../components/Reveal";
import HeroVideo from "../components/HeroVideo";
import { listContent, listEditions } from "../lib/db";
import { getSettings, lines } from "../lib/settings";
import { OPEN_DOORS_STICKER } from "../lib/openDoorsImage";
export const dynamic = "force-dynamic";

function IndexItems({ items, numbered = true }) {
  return <div className="indexList">
    {(items || []).map((it, i) => <article key={i}>
      <span>{it.num || String(i + 1).padStart(2, "0")}</span>
      <div><h3>{it.title}</h3><p>{it.text}</p></div>
      {it.href && it.linkLabel && <Link href={it.href}>{it.linkLabel}</Link>}
    </article>)}
  </div>;
}

export default async function Home() {
  const s = await getSettings();
  const programs = await listContent("programs");
  const messages = await listContent("messages");
  const announcements = await listContent("announcements");
  const editions = await listEditions();
  const lessons2026 = (await listContent("lessons")).filter(l => String(l.year) === "2026");
  const featured = programs[0];
  const heroLines = lines(s.heroTitle);
  return <Shell>
    <section className="hero">
      {s.heroVideoEnabled !== false && s.heroVideoEnabled !== "no" && s.heroVideoUrl && <>
        <HeroVideo src={s.heroVideoUrl} />
        <div className="heroVideoOverlay" aria-hidden="true" />
      </>}
      <div className="heroMain">
        <p className="kicker">{s.heroKicker}</p>
        <h1>{heroLines.map((l, i) => <span key={i}>{i === heroLines.length - 1 ? <em>{l}</em> : l}{i < heroLines.length - 1 && <br />}</span>)}</h1>
        <p className="lead">{s.heroVerse}<span className="verseRef">{s.heroVerseRef}</span></p>
        <div className="heroActions">
          <Link className="btn" href="/visit">Worship With Us</Link>
          <Link className="btn alt" href="/sunday-school/2026">Sunday School 2026</Link>
        </div>
      </div>
      <aside className="heroIndex" aria-label="Weekly services">
        <p className="indexTitle">Weekly Services</p>
        {(s.services || []).map((x, i) => <div className="indexRow" key={i}><span>{x.day}</span><b>{x.name}</b><time>{x.time}</time></div>)}
        <p className="indexNote">{s.address}</p>
        <div className="heroFacts">
          <span><b>{lessons2026.length || 19}</b><small>2026 lessons</small></span>
          <span><b>2027</b><small>Open Doors</small></span>
        </div>
      </aside>
    </section>

    <div className="marquee" aria-label={s.marqueeText}><div className="marqueeTrack">
      {[0,1].map(n => <span key={n} aria-hidden={n===1}>{Array.from({length:6}).map((_,i) => <b key={i}>{s.marqueeText}&nbsp;</b>)}</span>)}
    </div></div>

    <div className="verseStrip"><p>{s.verseStrip} <span>{s.verseStripRef}</span></p></div>

    <Reveal><section className="section split">
      <div>
        <p className="kicker dark">Welcome</p>
        <h2>{lines(s.welcomeHeading).map((l, i) => <span key={i}>{l}{i < lines(s.welcomeHeading).length - 1 && <br />}</span>)}</h2>
        <p className="lead darkLead">{s.welcomeLead}</p>
        <p>{s.welcomeBody}</p>
        <Link className="btn" href="/about">About the Ministry</Link><Link className="btn outlineDark" href="/visit">Plan Your Visit</Link>
      </div>
      {featured ? <div className="noticePanel">
        <p className="kicker">{featured.title}</p>
        <strong>{featured.theme || featured.title}</strong>
        <dl>
          <div><dt>Date</dt><dd>{featured.dateLabel || featured.date}</dd></div>
          <div><dt>Time</dt><dd>{featured.time}</dd></div>
          <div><dt>Venue</dt><dd>{featured.venue}</dd></div>
        </dl>
        <Link className="textLink light" href={`/programs/${featured.slug}`}>Program details →</Link>
      </div> : <div className="noticePanel quiet">
        <p className="kicker dark">Programs</p>
        <strong>{s.programsEmptyTitle}</strong>
        <p>{s.programsEmptyText}</p>
        <Link className="textLink" href="/programs">See programs →</Link>
      </div>}
    </section></Reveal>

    <Reveal><PastorSection s={s} /></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">What We Do</p><h2>{s.whatHeading}</h2></div>
      <IndexItems items={s.whatItems} />
    </section></Reveal>


    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Mission &amp; Vision</p><h2>{s.missionHeading}</h2></div>
      <div className="grid">
        <article className="card feature"><div><span className="featureIcon">✦</span><h3>{s.missionTitle}</h3><p>{s.missionText}</p></div></article>
        <article className="card feature"><div><span className="featureIcon">✦</span><h3>{s.visionTitle}</h3><p>{s.visionText}</p></div></article>
      </div>
      <IndexItems items={s.valuesItems} />
    </section></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Weekly Services</p><h2>{s.servicesHeading}</h2>
        <p className="lead darkLead">{s.servicesLead}</p></div>
      <div className="serviceRows">
        {(s.services || []).map((x, i) => <article key={i}><span className="serviceDay">{x.day}</span><div><h3>{x.name}</h3><p>{x.description}</p>{/sunday/i.test(x.day) && <Link className="textLink" href="/sunday-school/2026">Sunday School lessons →</Link>}</div><p className="serviceTime">{x.time}</p></article>)}
      </div>
    </section></Reveal>

    <section className="declaration"><Reveal><div className="section">
      <div className="sectionHead light"><p className="kicker">{s.declarationKicker}</p><h2>{s.declarationHeading}</h2></div>
      <figure className="stickerBanner">
        <img src={OPEN_DOORS_STICKER} alt="2027 My Year of Open Doors — Divine Reconciliation Faith MIN. sticker, Psalms 24:9-10" width="1440" height="863" loading="lazy" />
        <figcaption>{s.declarationCaption}</figcaption>
      </figure>
      <div className="declarationVerses">
        <blockquote className="bigVerse">{s.declarationVerse1}<cite>{s.declarationRef1}</cite></blockquote>
        <blockquote className="bigVerse">{s.declarationVerse2}<cite>{s.declarationRef2}</cite></blockquote>
      </div>
    </div></Reveal></section>

    {featured && <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Latest Program</p><h2>{featured.title}</h2>
        <p className="lead darkLead">{featured.dateLabel || featured.date} · {featured.time}{featured.theme ? ` — Theme: ${featured.theme}` : ""}</p></div>
      <div className="grid">{programs.slice(0, 3).map(p => <ProgramCard key={p.slug} p={p} />)}</div>
    </section></Reveal>}

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Sunday School</p><h2>{s.ssHomeHeading}</h2>
        <p className="lead darkLead">{s.ssHomeLead}</p></div>
      <div className="editionRows">{editions.map(e => <Link className="editionRow" key={e.year} href={`/sunday-school/${e.year}`}><span className="editionYear">{e.year}</span><span className="editionText"><b>{e.title}</b><small>{e.description}</small></span><span className="lessonArrow">→</span></Link>)}</div>
      {lessons2026.length > 0 && <div className="lessonList">{lessons2026.slice(0, 6).map(l =>
        <Link className="lessonRow" key={l.slug} href={`/sunday-school/2026/${l.slug}`}>
          <span className="lessonNum">{String(l.lessonNumber || "").padStart(2, "0")}</span>
          <span className="lessonRowText"><b>{l.title}</b><small>{l.description}</small></span>
          <span className="lessonArrow">→</span>
        </Link>)}
        <Link className="btn" href="/sunday-school/2026">All {lessons2026.length} lessons</Link>
      </div>}
    </section></Reveal>


    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Ministries</p><h2>{s.ministriesHeading}</h2>
        <p className="lead darkLead">{s.ministriesLead}</p></div>
      <div className="grid">{(s.ministriesItems || []).map((m, i) => <article className="card feature" key={i}><div><span className="featureIcon">✦</span><h3>{m.title}</h3><p>{m.text}</p>{m.href && m.linkLabel && <Link href={m.href}><b>{m.linkLabel}</b></Link>}</div></article>)}</div>
    </section></Reveal>

    <Reveal><section className="section split">
      <div className="noticePanel quiet">
        <p className="kicker">Biography</p>
        <strong>{lines(s.bioHeroTitle).join(" ")}</strong>
        <p className="noticeNote">Coming soon</p>
      </div>
      <div><p className="kicker dark">Biography</p><h2>{s.bioTeaserHeading}</h2>
        <p className="lead darkLead">{s.bioTeaserLead}</p>
        <Link className="btn" href="/biography">Biography</Link></div>
    </section></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Messages</p><h2>{s.messagesHeading}</h2></div>
      {messages.length ? <div className="grid">{messages.slice(0, 3).map(m => <article className="card" key={m._id || m.title}><div><small>Message</small><h3>{m.title}</h3><p>{m.description}</p></div></article>)}</div>
        : <Empty title={s.messagesEmptyTitle} text={s.messagesEmptyText} />}
    </section></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Announcements</p><h2>{s.announcementsHeading}</h2></div>
      {announcements.length ? <div className="grid">{announcements.slice(0, 3).map(a => <article className="card" key={a._id || a.title}><div><small>Announcement</small><h3>{a.title}</h3><p>{a.description}</p></div></article>)}</div>
        : <Empty title={s.announcementsEmptyTitle} text={s.announcementsEmptyText} />}
    </section></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">The Journey</p><h2>{s.journeyHeading}</h2>
        <p className="lead darkLead">{s.journeyLead}</p></div>
      <IndexItems items={s.journeyItems} />
    </section></Reveal>

    <section className="band"><Reveal><div className="section">
      <p className="kicker">A Prayer for the Year</p><h2>{s.prayerHeading}</h2>
      <p className="prayer">{s.prayerText}</p>
      <Link className="btn lightBtn" href="/visit">Worship With Us</Link>
      <Link className="btn alt" href="/sunday-school/2026">Read the Lessons</Link>
    </div></Reveal></section>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Sunday School 2026</p><h2>{s.lessonGroupsHeading}</h2>
        <p className="lead darkLead">{s.lessonGroupsLead}</p></div>
      <IndexItems items={s.lessonGroupItems} />
    </section></Reveal>


    <Reveal><section className="section split">
      <div>
        <p className="kicker dark">Testimonies</p><h2>{s.testimoniesHeading}</h2>
        <p className="lead darkLead">{s.testimoniesLead}</p>
        <Empty title={s.testimoniesEmptyTitle} text={s.testimoniesEmptyText} />
      </div>
      <div>
        <p className="kicker dark">Give</p><h2>{s.giveHeading}</h2>
        <p className="lead darkLead">{s.giveText}</p>
        <Link className="btn" href="/visit">Visit Us</Link>
      </div>
    </section></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">First Time Here?</p><h2>{s.firstHeading}</h2></div>
      <IndexItems items={s.firstItems} />
    </section></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Questions</p><h2>{s.faqHeading}</h2></div>
      <div className="faq">
        {(s.faqItems || []).map((f, i) => <details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div>
    </section></Reveal>

    <Reveal><ContactSection s={s} /></Reveal>

    <section className="band visitBand"><Reveal><div className="section">
      <p className="kicker">Visit Us</p><h2>{lines(s.visitBandHeading).map((l, i) => <span key={i}>{l}{i < lines(s.visitBandHeading).length - 1 && <br />}</span>)}</h2>
      <p className="lead">{s.visitBandLead}</p>
      <Link className="btn lightBtn" href="/visit">Plan Your Visit</Link>
      <Link className="btn alt" href="/sunday-school/2026">Read Sunday School</Link>
    </div></Reveal></section>
  </Shell>;
}
