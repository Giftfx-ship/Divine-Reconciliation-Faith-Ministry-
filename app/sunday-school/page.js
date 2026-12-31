import Link from "next/link";
import { Shell, PageHero } from "../../components/Site";
import Reveal from "../../components/Reveal";
import { listEditions } from "../../lib/db";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export default async function SundaySchool() {
  const s = await getSettings();
  const editions = await listEditions();
  return <Shell>
    <PageHero kicker="Sunday School" title="Sunday School Editions" text={s.ssHeroText} />
    <section className="section"><div className="grid">{editions.map(e => <Link className="card editionCard" key={e.year} href={`/sunday-school/${e.year}`}><div><small>Edition {e.year}</small><h3>{e.title}</h3><p>{e.description}</p><b>Open lessons →</b></div></Link>)}</div></section>
    <Reveal><section className="section">
      <p className="kicker dark">How It Works</p><h2>{s.ssHowHeading}</h2>
      <div className="journey">
        {(s.ssHowItems || []).map((it, i) => <article key={i}><span>{String(i + 1).padStart(2, "0")}</span><h3>{it.title}</h3><p>{it.text}</p></article>)}
      </div>
    </section></Reveal>
    <Reveal><section className="section">
      <p className="kicker dark">2026 Highlights</p><h2>{s.ssHighlightsHeading}</h2>
      <p className="lead darkLead">{s.ssHighlightsLead}</p>
      <div className="grid">
        {(s.ssHighlightItems || []).map((it, i) => <article className="card feature" key={i}><div><span className="featureIcon">✦</span><h3>{it.title}</h3><p>{it.text}</p>{it.href && it.linkLabel && <Link href={it.href}><b>{it.linkLabel}</b></Link>}</div></article>)}
      </div>
      <p style={{ marginTop: 28 }}><Link className="btn" href="/sunday-school/2026">All 19 lessons</Link><Link className="btn outlineDark" href="/sunday-school/2027">2027 edition</Link></p>
    </section></Reveal>
  </Shell>;
}
