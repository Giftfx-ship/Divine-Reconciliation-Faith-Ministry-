import Link from "next/link";
import { BackToTop } from "./ScrollTools";
import { getSettings, lines, paragraphs } from "../lib/settings";
import { listContent } from "../lib/db";
export const CHURCH = "Divine Reconciliation Faith MIN.";

function shortTime(t) {
  return String(t || "").replace(":00", "").replace(/\s+/g, "").toLowerCase();
}
export async function Header() {
  const s = await getSettings();
  const services = (s.services || []).map(x => `${String(x.day || "").slice(0, 3)} ${x.name} ${shortTime(x.time)}`).join(" · ");
  return <header className="headerWrap">
    <div className="utilityBar">
      <span>{s.address}</span>
      <span className="utilityServices">{services}</span>
    </div>
    <div className="header">
      <Link href="/" className="brand"><img src="/logo.svg" alt="Divine Reconciliation Faith Ministry logo" /><span><strong>{s.brandLine1}</strong><small>{s.brandLine2}</small></span></Link>
      <nav aria-label="Main">
        <Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/sunday-school">Sunday School</Link><Link href="/messages">Messages</Link><Link href="/announcements">Announcements</Link><Link href="/biography">Biography</Link><Link href="/visit" className="navCta">Visit Us</Link>
      </nav>
    </div>
  </header>;
}
export async function Footer() {
  const s = await getSettings();
  const programs = await listContent("programs");
  const featured = programs[0];
  return <footer>
    <div className="footerMain">
      <div className="footerBrand"><img src="/logo.svg" alt="" /><div><strong>{s.churchName}</strong><p>{s.tagline}</p><p>{s.address}</p><p className="footerServices">{(s.services || []).map((x, i) => <span key={i}>{x.day} {x.name} · {x.time}{i < s.services.length - 1 && <br />}</span>)}</p></div></div>
      <nav className="footerCol"><b>Explore</b><Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/messages">Messages</Link><Link href="/announcements">Announcements</Link></nav>
      <nav className="footerCol"><b>Grow</b><Link href="/sunday-school">Sunday School</Link><Link href="/sunday-school/2026">2026 Lessons</Link><Link href="/sunday-school/2027">2027 Edition</Link><Link href="/biography">Biography</Link></nav>
      <nav className="footerCol"><b>Visit</b><Link href="/visit">Plan Your Visit</Link>{featured && <Link href={`/programs/${featured.slug}`}>{featured.title}</Link>}</nav>
    </div>
    <div className="footerBottom">
      <p>{s.footerTheme}</p>
      <p className="footerVerse">{s.footerVerse}</p>
    </div>
  </footer>;
}
export function Shell({ children }) { return <><Header /><main>{children}</main><Footer /><BackToTop /></>; }
export function PageHero({ kicker, title, text }) {
  return <section className="pageHero"><div className="pageHeroInner"><p className="kicker">{kicker}</p><h1>{title}</h1>{text && <p className="lead">{text}</p>}</div></section>;
}
export function Empty({ title, text }) {
  return <div className="empty">
    <p className="kicker dark">Coming Soon</p>
    <h3>{title}</h3><p>{text}</p>
  </div>;
}
export function ProgramCard({ p }) {
  return <Link className="card" href={`/programs/${p.slug}`}>{p.image && <img src={p.image} alt="" />}<div><small>{p.category || "Program"}</small><h3>{p.title}</h3><p>{p.dateLabel || p.date} {p.time && `· ${p.time}`}</p><p>{p.description}</p><b>View program →</b></div></Link>;
}
export function PastorSection({ s }) {
  const socials = lines(s.pastorSocials).map(l => {
    const [label, url] = l.split("|").map(x => (x || "").trim());
    return url ? { label: label || url, url } : null;
  }).filter(Boolean);
  const hasProfile = !!(s.pastorName || s.pastorBio);
  return <section className="section split pastorSection">
    <div className="pastorPanel">
      {s.pastorPhoto
        ? <img className="pastorPhoto" src={s.pastorPhoto} alt={s.pastorName || "Our Pastor"} />
        : <div className="pastorMark"><img src="/logo.svg" alt="" /><span>{s.tagline}</span></div>}
    </div>
    <div>
      <p className="kicker dark">{s.pastorHeading}</p>
      <h2>{s.pastorName || s.pastorTitle || "Pastor"}</h2>
      {s.pastorName && s.pastorTitle && <p className="pastorTitle">{s.pastorTitle}</p>}
      {hasProfile && s.pastorBio
        ? paragraphs(s.pastorBio).map((p, i) => <p key={i} className={i === 0 ? "lead darkLead" : ""}>{p}</p>)
        : <p className="lead darkLead">{s.pastorPlaceholder}</p>}
      {s.pastorPhone && <p><a className="textLink" href={`tel:${String(s.pastorPhone).replace(/[^+\d]/g, "")}`}>{s.pastorPhone}</a></p>}
      {socials.length > 0 && <p className="pastorSocials">{socials.map((x, i) => <a key={i} className="textLink" href={x.url} target="_blank" rel="noreferrer">{x.label}</a>)}</p>}
      <Link className="btn outlineDark" href="/biography">In Loving Memory</Link>
    </div>
  </section>;
}
