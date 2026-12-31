import Link from "next/link";
import { Shell, PageHero, PastorSection } from "../../components/Site";
import Reveal from "../../components/Reveal";
import { getSettings, lines, paragraphs } from "../../lib/settings";
import { listContent } from "../../lib/db";
export const dynamic = "force-dynamic";
export default async function About() {
  const s = await getSettings();
  const featured = (await listContent("programs"))[0];
  return <Shell>
    <PageHero kicker="About Us" title={s.churchName} text={s.aboutHeroText} />
    <Reveal><section className="section split"><div>
      <p className="kicker dark">Who We Are</p><h2>{s.aboutHeading}</h2>
      <p className="lead darkLead">{s.aboutLead}</p>
      {paragraphs(s.aboutBody).map((p, i) => <p key={i}>{p}</p>)}
      <Link className="btn" href="/visit">Plan Your Visit</Link><Link className="btn outlineDark" href="/programs">See Programs</Link>
    </div><div className="artPanel splitArt"><div><p className="kicker">Biography</p><strong>In Loving<br />Memory</strong><small>Coming soon</small></div></div></section></Reveal>

    <Reveal><PastorSection s={s} /></Reveal>

    <Reveal><section className="section">
      <p className="kicker dark">Our Pillars</p><h2>{s.pillarsHeading}</h2>
      <div className="grid">
        {(s.pillarItems || []).map((it, i) => <article className="card feature" key={i}><div><span className="featureIcon">✦</span><h3>{it.title}</h3><p>{it.text}</p>{it.href && it.linkLabel && <Link href={it.href}><b>{it.linkLabel}</b></Link>}</div></article>)}
      </div></section></Reveal>

    <Reveal><section className="section">
      <div className="sectionHead"><p className="kicker dark">Mission &amp; Vision</p><h2>{s.missionHeading}</h2></div>
      <div className="grid">
        <article className="card feature"><div><span className="featureIcon">✦</span><h3>{s.missionTitle}</h3><p>{s.missionText}</p></div></article>
        <article className="card feature"><div><span className="featureIcon">✦</span><h3>{s.visionTitle}</h3><p>{s.visionText}</p></div></article>
      </div>
      <div className="indexList">{(s.valuesItems || []).map((it, i) => <article key={i}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{it.title}</h3><p>{it.text}</p></div></article>)}</div>
    </section></Reveal>

    <section className="band"><Reveal><div className="section">
      <p className="kicker">{s.declarationKicker}</p><h2>{s.declarationHeading}</h2>
      <blockquote className="bigVerse">{s.declarationVerse1}<cite>{s.declarationRef1}</cite></blockquote>
      <blockquote className="bigVerse">{s.declarationVerse2}<cite>{s.declarationRef2}</cite></blockquote>
    </div></Reveal></section>

    {featured && <Reveal><section className="section split">
      <div className="artPanel splitArt"><div><p className="kicker">{featured.title}</p><strong>{featured.theme || featured.title}</strong><small>{featured.dateLabel || featured.date} · {featured.time}</small></div></div>
      <div><p className="kicker dark">Gather With Us</p><h2>{featured.title}</h2>
        <p className="lead darkLead">{featured.dateLabel || featured.date} · {featured.time}</p>
        <p>{featured.description}</p>
        <Link className="btn" href="/programs">All Programs</Link><Link className="btn outlineDark" href="/announcements">Announcements</Link></div>
    </section></Reveal>}

    <Reveal><section className="section">
      <p className="kicker dark">Remembering</p><h2>{s.bioTeaserHeading}</h2>
      <p className="lead darkLead">{s.rememberingLead}</p>
      <Link className="btn" href="/biography">Biography</Link>
    </section></Reveal>

    <section className="band visitBand"><Reveal><div className="section">
      <p className="kicker">Our Location</p><h2>{lines(s.visitBandHeading).map((l, i) => <span key={i}>{l}{i < lines(s.visitBandHeading).length - 1 && <br />}</span>)}</h2>
      <p className="lead">You are welcome to worship with us. Come expecting an open door.</p>
      <Link className="btn" href="/visit">Plan Your Visit</Link>
      <Link className="btn alt" href="/sunday-school/2026">Read Sunday School</Link>
    </div></Reveal></section>
  </Shell>;
}
