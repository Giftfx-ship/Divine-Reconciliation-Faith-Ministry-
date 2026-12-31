import Link from "next/link";
import { Shell, PageHero } from "../../components/Site";
import Reveal from "../../components/Reveal";
import { getSettings, lines } from "../../lib/settings";
import { listContent } from "../../lib/db";
export const dynamic = "force-dynamic";
export default async function Visit() {
  const s = await getSettings();
  const featured = (await listContent("programs"))[0];
  return <Shell>
    <PageHero kicker="Visit Us" title={s.visitHeroTitle} text={s.visitHeroText} />
    <Reveal><section className="section split"><div>
      <p className="kicker dark">Find Us</p><h2>{lines(s.visitHeading).map((l, i) => <span key={i}>{l}{i < lines(s.visitHeading).length - 1 && <br />}</span>)}</h2>
      <p className="lead darkLead">{s.visitLead}</p>
      <p>{s.visitBody}</p>
      <Link className="btn" href="/programs">See Programs</Link><Link className="btn outlineDark" href="/announcements">Announcements</Link>
    </div><img src="/logo.svg" alt="Church logo" /></section></Reveal>

    <Reveal><section className="section">
      <p className="kicker dark">Weekly Services</p><h2>{s.servicesHeading}</h2>
      <div className="servicesGrid">
        {(s.services || []).map((x, i) => <article className={`serviceCard${/sunday/i.test(x.day) ? " featured" : ""}`} key={i}><span className="serviceDay">{x.day}</span><h3>{x.name}</h3><p className="serviceTime">{x.time}</p><p>{x.description}</p>{/sunday/i.test(x.day) && <Link href="/sunday-school/2026"><b>Sunday School lessons →</b></Link>}</article>)}
      </div></section></Reveal>

    <Reveal><section className="section">
      <p className="kicker dark">First Visit</p><h2>{s.expectHeading}</h2>
      <div className="grid">
        {(s.expectItems || []).map((it, i) => <article className="card feature" key={i}><div><span className="featureIcon">✦</span><h3>{it.title}</h3><p>{it.text}</p>{it.href && it.linkLabel && <Link href={it.href}><b>{it.linkLabel}</b></Link>}</div></article>)}
      </div></section></Reveal>

    {featured && <section className="band"><Reveal><div className="section">
      <p className="kicker">{featured.title}</p><h2>{featured.theme || featured.title}</h2>
      <p className="lead">{featured.dateLabel || featured.date} · {featured.time} · {featured.venue}</p>
      <p className="prayer">{featured.description}</p>
      <Link className="btn lightBtn" href={`/programs/${featured.slug}`}>Program Details</Link>
      <Link className="btn alt" href="/sunday-school/2026">Sunday School 2026</Link>
    </div></Reveal></section>}

    <Reveal><section className="section">
      <p className="kicker dark">Questions</p><h2>{s.faqHeading}</h2>
      <div className="faq">
        {(s.visitFaqItems || []).map((f, i) => <details key={i}><summary>{f.q}</summary><p>{f.a}</p></details>)}
      </div></section></Reveal>
  </Shell>;
}
