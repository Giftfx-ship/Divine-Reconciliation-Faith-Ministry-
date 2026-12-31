import Link from "next/link";
import {Shell,ProgramCard,Empty} from "../components/Site";
import Reveal from "../components/Reveal";
import {listContent,listEditions} from "../lib/db";
export const dynamic="force-dynamic";
export default async function Home(){
 const programs=await listContent("programs");
 const messages=await listContent("messages");
 const announcements=await listContent("announcements");
 const editions=await listEditions();
 const lessons2026=(await listContent("lessons")).filter(l=>String(l.year)==="2026");
 return <Shell>
 <section className="hero">
  <div>
   <img className="heroLogo" src="/logo.svg" alt="Church logo"/>
   <p className="kicker">Revolution By Revelation</p>
   <h1>2027<br/>My Year of<br/><em>Open Doors</em></h1>
   <p className="lead">Welcome to Divine Reconciliation Faith MIN., Kwale. “I have set before you an open door, and no one can shut it.” — Revelation 3:8</p>
   <Link className="btn" href="/programs">See Programs</Link>
   <Link className="btn alt" href="/sunday-school/2026">Sunday School 2026</Link>
   <div className="heroStats">
     <span><b>{lessons2026.length||19}</b><small>2026 lessons</small></span>
     <span><b>2027</b><small>Open Doors</small></span>
     <span><b>Kwale</b><small>Delta State</small></span>
   </div>
  </div>
  <div className="heroImg"><img src="/pastor.svg" alt="Pastor ministering"/></div>
 </section>

 <div className="marquee" aria-hidden="true"><div className="marqueeTrack">
   <span>Lift up your heads, O ye gates — Psalms 24:9</span><span>Revolution By Revelation</span>
   <span>My Year of Open Doors</span><span>Divine Reconciliation Faith MIN.</span>
   <span>Lift up your heads, O ye gates — Psalms 24:9</span><span>Revolution By Revelation</span>
   <span>My Year of Open Doors</span><span>Divine Reconciliation Faith MIN.</span>
 </div></div>

 <Reveal><section className="section split">
  <div><p className="kicker dark">Welcome Home</p><h2>Reconciling hearts.<br/>Raising people of faith.</h2>
  <p className="lead darkLead">Divine Reconciliation Faith MIN. is a church family at No 9 Umusedeli, Kwale, Delta State — built on the Word of God, prayer, and the revelation of Jesus Christ.</p>
  <p>Whether you are joining us for a program, growing through Sunday School, or visiting for the first time, there is a place for you here. Come as you are, and grow with us in the Word, year by year.</p>
  <Link className="btn" href="/about">About the Ministry</Link><Link className="btn outlineDark" href="/visit">Plan Your Visit</Link></div>
  <img src="/flyer.svg" alt="Cross Over Night flyer"/>
 </section></Reveal>

 <Reveal><section className="section">
  <p className="kicker dark">What We Do</p><h2>Grow. Pray. Reconcile.</h2>
  <div className="grid">
   <article className="card feature"><div><span className="featureIcon">✦</span><h3>The Word</h3><p>Teaching that brings revelation and transforms lives through Jesus Christ.</p><Link href="/messages"><b>Messages →</b></Link></div></article>
   <article className="card feature"><div><span className="featureIcon">✦</span><h3>Sunday School</h3><p>Year-by-year lessons for every believer — the full 2026 manual is now on this site.</p><Link href="/sunday-school"><b>Open lessons →</b></Link></div></article>
   <article className="card feature"><div><span className="featureIcon">✦</span><h3>Programs</h3><p>Special programs and gatherings, including Cross Over Night into our Year of Open Doors.</p><Link href="/programs"><b>See programs →</b></Link></div></article>
   <article className="card feature"><div><span className="featureIcon">✦</span><h3>Reconciliation</h3><p>Hearts reconciled to God and to one another — the heartbeat of this ministry.</p><Link href="/about"><b>Our story →</b></Link></div></article>
  </div>
 </section></Reveal>

 <section className="band"><Reveal><div className="section">
  <p className="kicker">2027 Declaration</p><h2>My Year of Open Doors</h2>
  <blockquote className="bigVerse">“I know thy works: behold, I have set before thee an open door, and no man can shut it.”<cite>Revelation 3:8</cite></blockquote>
  <blockquote className="bigVerse">“Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in.”<cite>Psalms 24:9–10</cite></blockquote>
 </div></Reveal></section>

 <Reveal><section className="section">
  <p className="kicker dark">Latest Program</p><h2>Cross Over Night</h2>
  <p className="lead darkLead">Thursday 31st December 2026 · 9:00 PM Prompt<br/>Theme: Crossing Over From Stagnation</p>
  <div className="grid">{programs.slice(0,3).map(p=><ProgramCard key={p.slug} p={p}/>)}</div>
 </section></Reveal>

 <Reveal><section className="section">
  <p className="kicker dark">Sunday School</p><h2>Grow in the Word, year by year</h2>
  <p className="lead darkLead">The complete Sunday School Manual 2026 — all {lessons2026.length||19} lessons, from The Mystery of Faith to Self Worth — is now readable lesson by lesson.</p>
  <div className="grid">{editions.map(e=><Link className="card editionCard" key={e.year} href={`/sunday-school/${e.year}`}><div><small>Edition {e.year}</small><h3>{e.title}</h3><p>{e.description}</p><b>Open {e.year} lessons →</b></div></Link>)}</div>
  {lessons2026.length>0&&<div className="lessonList">{lessons2026.slice(0,6).map(l=>
    <Link className="lessonRow" key={l.slug} href={`/sunday-school/2026/${l.slug}`}>
      <span className="lessonNum">{String(l.lessonNumber||"").padStart(2,"0")}</span>
      <span className="lessonRowText"><b>{l.title}</b><small>{l.description}</small></span>
      <span className="lessonArrow">→</span>
    </Link>)}
    <Link className="btn" href="/sunday-school/2026">All {lessons2026.length} lessons</Link>
  </div>}
 </section></Reveal>

 <Reveal><section className="section split">
  <img src="/pastor.svg" alt="Pastor ministering"/>
  <div><p className="kicker dark">Biography</p><h2>Honouring a life of faith</h2>
  <p className="lead darkLead">The biography of the late Geo will be published here — a life and legacy worth remembering.</p>
  <Link className="btn" href="/biography">Biography</Link></div>
 </section></Reveal>

 <Reveal><section className="section">
  <p className="kicker dark">Messages</p><h2>Latest messages</h2>
  {messages.length?<div className="grid">{messages.slice(0,3).map(m=><article className="card" key={m._id||m.title}><div><small>Message</small><h3>{m.title}</h3><p>{m.description}</p></div></article>)}</div>
  :<Empty title="Messages coming soon" text="New messages will appear here once they are uploaded."/>}
 </section></Reveal>

 <Reveal><section className="section">
  <p className="kicker dark">Announcements</p><h2>Church announcements</h2>
  {announcements.length?<div className="grid">{announcements.slice(0,3).map(a=><article className="card" key={a._id||a.title}><div><small>Announcement</small><h3>{a.title}</h3><p>{a.description}</p></div></article>)}</div>
  :<Empty title="Announcements coming soon" text="Church announcements will appear here once they are uploaded."/>}
 </section></Reveal>

 <Reveal><section className="section">
  <p className="kicker dark">Questions</p><h2>Good to know</h2>
  <div className="faq">
   <details><summary>Where is the church located?</summary><p>No 9 Umusedeli, Kwale, Delta State. You are welcome to worship with us.</p></details>
   <details><summary>Where can I read Sunday School lessons?</summary><p>Right here — open the <Link href="/sunday-school/2026"><b>Sunday School 2026 edition</b></Link> and choose any of the {lessons2026.length||19} lessons. The 2027 edition will be added by the church.</p></details>
   <details><summary>What is the 2027 theme?</summary><p>2027 is our Year of Open Doors — “I have set before you an open door, and no one can shut it” (Revelation 3:8).</p></details>
   <details><summary>How do I see upcoming programs?</summary><p>Visit the <Link href="/programs"><b>Programs page</b></Link> for flyers and program details as they are published.</p></details>
  </div>
 </section></Reveal>

 <section className="band visitBand"><Reveal><div className="section">
  <p className="kicker">Visit Us</p><h2>No 9 Umusedeli,<br/>Kwale, Delta State</h2>
  <p className="lead">You are welcome to worship with us. Come expecting an open door.</p>
  <Link className="btn" href="/visit">Plan Your Visit</Link>
  <Link className="btn alt" href="/sunday-school/2026">Read Sunday School</Link>
 </div></Reveal></section>
 </Shell>}
