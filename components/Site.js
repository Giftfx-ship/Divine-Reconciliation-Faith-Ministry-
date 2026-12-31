import Link from "next/link";
import {BackToTop} from "./ScrollTools";
import ThemeToggle from "./ThemeToggle";
export const CHURCH="Divine Reconciliation Faith MIN.";
export function Header(){return <header className="headerWrap">
 <div className="utilityBar">
  <span>No 9 Umusedeli, Kwale, Delta State</span>
  <span className="utilityServices">Wed Faith Clinic 5pm · Fri Bible Study 5pm · Sun Service 9am</span>
 </div>
 <div className="header">
  <Link href="/" className="brand"><img src="/logo.svg" alt="Divine Reconciliation Faith Ministry logo"/><span><strong>Divine Reconciliation</strong><small>Faith MIN. · Revolution By Revelation</small></span></Link>
  <ThemeToggle/>
  <nav aria-label="Main">
   <Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/sunday-school">Sunday School</Link><Link href="/messages">Messages</Link><Link href="/announcements">Announcements</Link><Link href="/biography">Biography</Link><Link href="/visit" className="navCta">Visit Us</Link>
  </nav>
 </div>
</header>}
export function Footer(){return <footer>
 <div className="footerMain">
  <div className="footerBrand"><img src="/logo.svg" alt=""/><div><strong>{CHURCH}</strong><p>Revolution By Revelation</p><p>No 9 Umusedeli, Kwale, Delta State</p><p className="footerServices">Wednesday Faith Clinic · 5:00 PM<br/>Friday Bible Study · 5:00 PM<br/>Sunday Service · 9:00 AM</p></div></div>
  <nav className="footerCol"><b>Explore</b><Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/messages">Messages</Link><Link href="/announcements">Announcements</Link></nav>
  <nav className="footerCol"><b>Grow</b><Link href="/sunday-school">Sunday School</Link><Link href="/sunday-school/2026">2026 Lessons</Link><Link href="/sunday-school/2027">2027 Edition</Link><Link href="/biography">Biography</Link></nav>
  <nav className="footerCol"><b>Visit</b><Link href="/visit">Plan Your Visit</Link><Link href="/programs/cross-over-night-2026">Cross Over Night</Link><Link href="/admin">Admin</Link></nav>
 </div>
 <div className="footerBottom">
  <p>2027 · My Year of Open Doors</p>
  <p className="footerVerse">“I have set before you an open door, and no one can shut it.” — Revelation 3:8</p>
 </div>
</footer>}
export function Shell({children}){return <><Header/><main>{children}</main><Footer/><BackToTop/></>}
export function PageHero({kicker,title,text}){return <section className="pageHero"><div className="pageHeroInner"><p className="kicker">{kicker}</p><h1>{title}</h1>{text&&<p className="lead">{text}</p>}</div></section>}
export function Empty({title,text}){return <div className="empty">
 <p className="kicker dark">Coming Soon</p>
 <h3>{title}</h3><p>{text}</p>
</div>}
export function ProgramCard({p}){return <Link className="card" href={`/programs/${p.slug}`}>{p.image&&<img src={p.image} alt=""/>}<div><small>{p.category||"Program"}</small><h3>{p.title}</h3><p>{p.date} {p.time&&`· ${p.time}`}</p><p>{p.description}</p><b>View program →</b></div></Link>}
