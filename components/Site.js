import Link from "next/link";
export const CHURCH="Divine Reconciliation Faith MIN.";
export function Header(){return <header className="header"><Link href="/" className="brand"><img src="/logo.svg" alt="Divine Reconciliation Faith Ministry logo"/><span><strong>Divine Reconciliation</strong><small>Faith MIN. · Revolution By Revelation</small></span></Link><nav>
<Link href="/about">About</Link><Link href="/programs">Programs</Link><Link href="/sunday-school">Sunday School</Link><Link href="/messages">Messages</Link><Link href="/announcements">Announcements</Link><Link href="/biography">Biography</Link><Link href="/visit" className="navCta">Visit Us</Link></nav></header>}
export function Footer(){return <footer><img src="/logo.svg" alt=""/><div><strong>{CHURCH}</strong><p>Revolution By Revelation</p><p>No 9 Umusedeli, Kwale, Delta State</p></div><nav><Link href="/programs">Programs</Link><Link href="/sunday-school">Sunday School</Link><Link href="/visit">Visit Us</Link><Link href="/admin">Admin</Link></nav></footer>}
export function Shell({children}){return <><Header/><main>{children}</main><Footer/></>}
export function PageHero({kicker,title,text}){return <section className="pageHero"><p className="kicker">{kicker}</p><h1>{title}</h1>{text&&<p className="lead">{text}</p>}</section>}
export function Empty({title,text}){return <div className="empty"><span>✦</span><h3>{title}</h3><p>{text}</p></div>}
export function ProgramCard({p}){return <Link className="card" href={`/programs/${p.slug}`}>{p.image&&<img src={p.image} alt=""/>}<div><small>{p.category||"Program"}</small><h3>{p.title}</h3><p>{p.date} {p.time&&`· ${p.time}`}</p><p>{p.description}</p><b>View program →</b></div></Link>}
