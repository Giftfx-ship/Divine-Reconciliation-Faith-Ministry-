import Link from "next/link";
import { BackToTop } from "./ScrollTools";
import { getSettings, lines, paragraphs } from "../lib/settings";
import { listContent } from "../lib/db";
import ContactForm from "./ContactForm";
export const CHURCH = "Divine Reconciliation Faith MIN.";

// "Sunday" + "Sunday Service" must not render as "Sunday Sunday Service".
function svcLabel(x) {
  const d = String(x.day || ""), n = String(x.name || "");
  return d && n.toLowerCase().startsWith(d.toLowerCase()) ? n : `${d} ${n}`.trim();
}
export async function Header() {
  const s = await getSettings();
  return <header className="headerWrap">
    <div className="utilityBar">
      <span>{s.address}</span>
      <span className="utilityServices">{s.tagline}</span>
    </div>
    <div className="header">
      <Link href="/" className="brand"><img src="/logo.svg" alt="Divine Reconciliation Faith Ministry logo" /><span><strong>{s.brandLine1}</strong><small>{s.brandLine2}</small></span></Link>
      <nav aria-label="Main">
        <Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/sunday-school">Sunday School</Link><Link href="/messages">Messages</Link><Link href="/announcements">Announcements</Link><Link href="/biography">Biography</Link><Link href="/contact">Contact</Link><Link href="/visit" className="navCta">Visit Us</Link>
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
      <div className="footerBrand"><img src="/logo.svg" alt="" /><div><strong>{s.churchName}</strong><p>{s.tagline}</p><p>{s.address}</p><p className="footerServices">{(s.services || []).map((x, i) => <span key={i}>{svcLabel(x)} · {x.time}{i < s.services.length - 1 && <br />}</span>)}</p></div></div>
      <nav className="footerCol"><b>Pages</b><Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/messages">Messages</Link><Link href="/announcements">Announcements</Link></nav>
      <nav className="footerCol"><b>Grow</b><Link href="/sunday-school">Sunday School</Link><Link href="/sunday-school/2026">2026 Lessons</Link><Link href="/sunday-school/2027">2027 Edition</Link><Link href="/biography">Biography</Link></nav>
      <nav className="footerCol"><b>Visit</b><Link href="/visit">Plan Your Visit</Link>{featured && <Link href={`/programs/${featured.slug}`}>{featured.title}</Link>}</nav>
      <div className="footerCol"><b>Contact</b><span>{s.address}</span>{s.contactEmail && <a href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a>}{s.contactPhone && <a href={phoneHref(s.contactPhone)}>{s.contactPhone}</a>}<Link href="/contact">Send an enquiry →</Link></div>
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
export function excerpt(item, max = 170) {
  const raw = String(item?.description || item?.body || "")
    .replace(/^#{1,3}\s+/gm, "").replace(/^>\s?/gm, "").replace(/^\d+\.\s+/gm, "")
    .replace(/\s+/g, " ").trim();
  return raw.length > max ? raw.slice(0, max).replace(/\s+\S*$/, "") + "…" : raw;
}

// Renders admin plain text as structured editorial copy:
// "## Heading" lines, "> scripture" blocks, numbered prayer points,
// "- " bullets, blank-line paragraphs. Nothing is injected as HTML.
export function RichText({ text, className = "" }) {
  const blocks = [];
  let list = null, bullets = null;
  const flush = () => {
    if (list) { blocks.push({ t: "ol", items: list }); list = null; }
    if (bullets) { blocks.push({ t: "ul", items: bullets }); bullets = null; }
  };
  for (const para of paragraphs(text)) {
    const linesIn = para.split("\n").map(s => s.trim()).filter(Boolean);
    if (linesIn.length && linesIn.every(l => /^\d+[.)]\s+/.test(l))) {
      flush(); blocks.push({ t: "ol", items: linesIn.map(l => l.replace(/^\d+[.)]\s+/, "")) }); continue;
    }
    if (linesIn.length && linesIn.every(l => /^[-•]\s+/.test(l))) {
      flush(); blocks.push({ t: "ul", items: linesIn.map(l => l.replace(/^[-•]\s+/, "")) }); continue;
    }
    for (const line of linesIn) {
      const num = line.match(/^\d+[.)]\s+(.*)$/);
      const bul = line.match(/^[-•]\s+(.*)$/);
      if (num) { if (bullets) flush(); (list ||= []).push(num[1]); continue; }
      if (bul) { if (list) flush(); (bullets ||= []).push(bul[1]); continue; }
      flush();
      if (/^#{1,3}\s+/.test(line)) blocks.push({ t: "h", text: line.replace(/^#{1,3}\s+/, "") });
      else if (/^>\s?/.test(line)) blocks.push({ t: "quote", text: line.replace(/^>\s?/, "") });
      else blocks.push({ t: "p", text: line });
    }
  }
  flush();
  return <div className={`richText ${className}`}>
    {blocks.map((b, i) => {
      if (b.t === "h") return <h3 key={i}>{b.text}</h3>;
      if (b.t === "quote") return <blockquote key={i} className="scriptureBlock">{b.text}</blockquote>;
      if (b.t === "ol") return <ol key={i} className="prayerList">{b.items.map((x, j) => <li key={j}><span>{x}</span></li>)}</ol>;
      if (b.t === "ul") return <ul key={i} className="richList">{b.items.map((x, j) => <li key={j}>{x}</li>)}</ul>;
      return <p key={i}>{b.text}</p>;
    })}
  </div>;
}

export function ContentCard({ item, href, label, action }) {
  const when = item.dateLabel || item.date;
  return <Link className="card contentCard" href={href}>
    {item.image && <span className="cardMedia"><img src={item.image} alt={`${item.title} flyer`} /></span>}
    <div><small>{when ? `${label} · ${when}` : label}</small><h3>{item.title}</h3>
      {item.theme && <p className="cardTheme">{item.theme}</p>}
      <p>{excerpt(item)}</p><b>{action}</b></div>
  </Link>;
}

export function ProgramCard({ p }) {
  return <Link className="card contentCard" href={`/programs/${p.slug}`}>{p.image && <span className="cardMedia"><img src={p.image} alt={`${p.title} flyer`} /></span>}<div><small>{p.category || "Program"}</small><h3>{p.title}</h3><p>{p.dateLabel || p.date} {p.time && `· ${p.time}`}</p><p>{excerpt(p)}</p><b>View program →</b></div></Link>;
}
export function NewYearSection({ s }) {
  if (s.newYearEnabled === false || s.newYearEnabled === "no") return null;
  const photo = s.newYearPhoto || s.pastorPhoto;
  return <section className="newYearBand" aria-label={s.newYearHeading || "Happy New Year"}>
    <div className={`section newYearGrid${photo ? "" : " noPhoto"}`}>
      {photo && <figure className="newYearFigure">
        <img src={photo} alt={s.newYearSignature || s.pastorName || "Our Pastor"} width="900" height="1125" loading="lazy" />
      </figure>}
      <div className="newYearText">
        <p className="kicker dark">{s.newYearKicker}</p>
        <h2>{s.newYearHeading}</h2>
        {s.newYearTheme && <p className="newYearTheme">{s.newYearTheme}</p>}
        {paragraphs(s.newYearMessage).map((p, i) => <p key={i} className={i === 0 ? "lead darkLead" : ""}>{p}</p>)}
        {s.newYearVerse && <blockquote className="newYearVerse">{s.newYearVerse}{s.newYearVerseRef && <cite>{s.newYearVerseRef}</cite>}</blockquote>}
        {(s.newYearSignature || s.newYearSignatureTitle) && <p className="newYearSignature">
          {s.newYearSignature && <strong>{s.newYearSignature}</strong>}
          {s.newYearSignatureTitle && <span>{s.newYearSignatureTitle}</span>}
        </p>}
      </div>
    </div>
  </section>;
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
        ? <img className="pastorPhoto" src={s.pastorPhoto} alt={s.pastorName || "Our Pastor"} width="900" height="1125" loading="lazy" />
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
      {s.pastorWhatsApp && <p><a className="textLink" href={`https://wa.me/${String(s.pastorWhatsApp).replace(/\D/g, "").replace(/^0/, "234")}`} target="_blank" rel="noreferrer">WhatsApp: {s.pastorWhatsApp}</a></p>}
      {socials.length > 0 && <p className="pastorSocials">{socials.map((x, i) => <a key={i} className="textLink" href={x.url} target="_blank" rel="noreferrer">{x.label}</a>)}</p>}
    </div>
  </section>;
}

export function phoneHref(v) {
  const raw = String(v || "").trim();
  if (!raw) return "";
  const digits = raw.replace(/\D/g, "");
  if (raw.startsWith("+")) return `tel:+${digits}`;
  if (/^0\d{10}$/.test(digits)) return `tel:+234${digits.slice(1)}`;
  return `tel:${digits}`;
}
export function whatsappHref(v) {
  const raw = String(v || "").trim();
  if (!raw) return "";
  if (/^https?:\/\//i.test(raw)) return raw;
  const digits = raw.replace(/\D/g, "");
  return digits ? `https://wa.me/${digits}` : "";
}
export function ContactSection({ s, heading = true, intro = true }) {
  const wa = whatsappHref(s.contactWhatsApp);
  const hasDirect = !!(s.contactEmail || s.contactPhone || wa);
  return <section className="section split contactSection">
    <div>
      <p className="kicker dark">Contact &amp; Enquiries</p>
      {heading && <h2>{s.contactHeading}</h2>}
      {intro && <p className="lead darkLead">{s.contactIntro}</p>}
      <div className="contactDetails">
        <div><span>Church</span><b>{s.churchName}</b><p>{s.address}</p></div>
        {s.contactEmail && <div><span>Email for enquiries</span><p><a className="textLink" href={`mailto:${s.contactEmail}`}>{s.contactEmail}</a></p></div>}
        {s.contactPhone && <div><span>Phone</span><p><a className="textLink" href={phoneHref(s.contactPhone)}>{s.contactPhone}</a></p></div>}
      </div>
      {hasDirect && <div className="contactButtons">
        {s.contactEmail && <a className="btn" href={`mailto:${s.contactEmail}?subject=${encodeURIComponent("Enquiry: Divine Reconciliation Faith MIN.")}`}>Email us for enquiries</a>}
        {wa && <a className="btn outlineDark" href={wa} target="_blank" rel="noreferrer">WhatsApp us</a>}
        {s.contactPhone && <a className="btn outlineDark" href={phoneHref(s.contactPhone)}>Call us</a>}
      </div>}
    </div>
    <ContactForm heading={s.contactFormHeading} text={s.contactFormText} successText={s.contactSuccessText} />
  </section>;
}
