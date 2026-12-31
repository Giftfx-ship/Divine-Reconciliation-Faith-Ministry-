import Link from "next/link";
import {Shell,ProgramCard,Empty} from "../components/Site";
import Reveal from "../components/Reveal";
import {listContent,listEditions} from "../lib/db";
import {OPEN_DOORS_STICKER} from "../lib/openDoorsImage";
export const dynamic="force-dynamic";
export default async function Home(){
 const programs=await listContent("programs");
 const messages=await listContent("messages");
 const announcements=await listContent("announcements");
 const editions=await listEditions();
 const lessons2026=(await listContent("lessons")).filter(l=>String(l.year)==="2026");
 return <Shell>
 <section className="hero">
  <div className="heroMain">
   <p className="kicker">Divine Reconciliation Faith MIN. · Kwale</p>
   <h1>2027<br/>My Year of<br/><em>Open Doors</em></h1>
   <p className="lead">“I have set before you an open door, and no one can shut it.”<span className="verseRef">Revelation 3:8</span></p>
   <div className="heroActions">
    <Link className="btn" href="/visit">Worship With Us</Link>
    <Link className="btn alt" href="/sunday-school/2026">Sunday School 2026</Link>
   </div>
  </div>
  <aside className="heroIndex" aria-label="Weekly services">
   <p className="indexTitle">Weekly Services</p>
   <div className="indexRow"><span>Wednesday</span><b>Faith Clinic</b><time>5:00 PM</time></div>
   <div className="indexRow"><span>Friday</span><b>Bible Study</b><time>5:00 PM</time></div>
   <div className="indexRow"><span>Sunday</span><b>Sunday Service</b><time>9:00 AM</time></div>
   <p className="indexNote">No 9 Umusedeli, Kwale, Delta State</p>
   <div className="heroFacts">
     <span><b>{lessons2026.length||19}</b><small>2026 lessons</small></span>
     <span><b>2027</b><small>Open Doors</small></span>
   </div>
  </aside>
 </section>

 <div className="verseStrip"><p>Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in. <span>Psalms 24:9–10</span></p></div>

 <Reveal><section className="section split">
  <div>
   <p className="kicker dark">Welcome</p>
   <h2>Reconciling hearts.<br/>Raising people of faith.</h2>
   <p className="lead darkLead">Divine Reconciliation Faith MIN. is a church family at No 9 Umusedeli, Kwale, Delta State — built on the Word of God, prayer, and the revelation of Jesus Christ.</p>
   <p>Whether you are joining us for a program, growing through Sunday School, or visiting for the first time, there is a place for you here. Come as you are, and grow with us in the Word, year by year.</p>
   <Link className="btn" href="/about">About the Ministry</Link><Link className="btn outlineDark" href="/visit">Plan Your Visit</Link>
  </div>
  <div className="noticePanel">
   <p className="kicker">Cross Over Night</p>
   <strong>Crossing Over<br/>From Stagnation</strong>
   <dl>
     <div><dt>Date</dt><dd>Thursday 31 December 2026</dd></div>
     <div><dt>Time</dt><dd>9:00 PM Prompt</dd></div>
     <div><dt>Venue</dt><dd>No 9 Umusedeli, Kwale, Delta State</dd></div>
   </dl>
   <Link className="textLink light" href="/programs/cross-over-night-2026">Program details →</Link>
  </div>
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">What We Do</p><h2>Grow. Pray. Reconcile.</h2></div>
  <div className="indexList">
   <article><span>01</span><div><h3>The Word</h3><p>Teaching that brings revelation and transforms lives through Jesus Christ.</p></div><Link href="/messages">Messages →</Link></article>
   <article><span>02</span><div><h3>Sunday School</h3><p>Year-by-year lessons for every believer — the full 2026 manual is now on this site.</p></div><Link href="/sunday-school">Open lessons →</Link></article>
   <article><span>03</span><div><h3>Programs</h3><p>Special programs and gatherings, including Cross Over Night into our Year of Open Doors.</p></div><Link href="/programs">See programs →</Link></article>
   <article><span>04</span><div><h3>Reconciliation</h3><p>Hearts reconciled to God and to one another — the heartbeat of this ministry.</p></div><Link href="/about">Our story →</Link></article>
  </div>
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">Weekly Services</p><h2>Join us every week</h2>
  <p className="lead darkLead">Three gatherings, one family — at No 9 Umusedeli, Kwale, Delta State.</p></div>
  <div className="serviceRows">
   <article><span className="serviceDay">Wednesday</span><div><h3>Faith Clinic</h3><p>Midweek faith, prayer and the Word — come and be strengthened.</p></div><p className="serviceTime">5:00 PM</p></article>
   <article><span className="serviceDay">Friday</span><div><h3>Bible Study</h3><p>Digging deep into Scripture together, revelation upon revelation.</p></div><p className="serviceTime">5:00 PM</p></article>
   <article><span className="serviceDay">Sunday</span><div><h3>Sunday Service</h3><p>Our main gathering — worship, the Word, prayer and Sunday School.</p><Link className="textLink" href="/sunday-school/2026">Sunday School lessons →</Link></div><p className="serviceTime">9:00 AM</p></article>
  </div>
 </section></Reveal>

 <section className="declaration"><Reveal><div className="section">
  <div className="sectionHead light"><p className="kicker">2027 Declaration</p><h2>My Year of Open Doors</h2></div>
  <figure className="stickerBanner">
   <img src={OPEN_DOORS_STICKER} alt="2027 My Year of Open Doors — Divine Reconciliation Faith MIN. sticker, Psalms 24:9-10" width="1440" height="863" loading="lazy"/>
   <figcaption>The 2027 declaration artwork of Divine Reconciliation Faith MIN. — Revolution By Revelation.</figcaption>
  </figure>
  <div className="declarationVerses">
   <blockquote className="bigVerse">“I know thy works: behold, I have set before thee an open door, and no man can shut it.”<cite>Revelation 3:8</cite></blockquote>
   <blockquote className="bigVerse">“Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in.”<cite>Psalms 24:9–10</cite></blockquote>
  </div>
 </div></Reveal></section>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">Latest Program</p><h2>Cross Over Night</h2>
  <p className="lead darkLead">Thursday 31st December 2026 · 9:00 PM Prompt — Theme: Crossing Over From Stagnation</p></div>
  <div className="grid">{programs.slice(0,3).map(p=><ProgramCard key={p.slug} p={p}/>)}</div>
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">Sunday School</p><h2>Grow in the Word, year by year</h2>
  <p className="lead darkLead">The complete Sunday School Manual 2026 — all {lessons2026.length||19} lessons, from The Mystery of Faith to Self Worth — is now readable lesson by lesson.</p></div>
  <div className="editionRows">{editions.map(e=><Link className="editionRow" key={e.year} href={`/sunday-school/${e.year}`}><span className="editionYear">{e.year}</span><span className="editionText"><b>{e.title}</b><small>{e.description}</small></span><span className="lessonArrow">→</span></Link>)}</div>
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
  <div className="noticePanel quiet">
   <p className="kicker">Biography</p>
   <strong>In Loving<br/>Memory</strong>
   <p className="noticeNote">Coming soon</p>
  </div>
  <div><p className="kicker dark">Biography</p><h2>Honouring a life of faith</h2>
  <p className="lead darkLead">The biography of the late Geo will be published here — a life and legacy worth remembering.</p>
  <Link className="btn" href="/biography">Biography</Link></div>
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">Messages</p><h2>Latest messages</h2></div>
  {messages.length?<div className="grid">{messages.slice(0,3).map(m=><article className="card" key={m._id||m.title}><div><small>Message</small><h3>{m.title}</h3><p>{m.description}</p></div></article>)}</div>
  :<Empty title="Messages coming soon" text="New messages will appear here once they are uploaded."/>}
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">Announcements</p><h2>Church announcements</h2></div>
  {announcements.length?<div className="grid">{announcements.slice(0,3).map(a=><article className="card" key={a._id||a.title}><div><small>Announcement</small><h3>{a.title}</h3><p>{a.description}</p></div></article>)}</div>
  :<Empty title="Announcements coming soon" text="Church announcements will appear here once they are uploaded."/>}
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">The Journey</p><h2>Crossing over into open doors</h2>
  <p className="lead darkLead">2027 does not start by accident. We cross over together, declare the Word over the year, and then grow through it lesson by lesson.</p></div>
  <div className="indexList">
   <article><span>01</span><div><h3>Cross Over Night</h3><p>Thursday 31st December 2026, 9:00 PM prompt at No 9 Umusedeli, Kwale. Theme: <strong>Crossing Over From Stagnation</strong> — leaving stagnation behind and stepping into a new year with God.</p></div><Link href="/programs/cross-over-night-2026">Program details →</Link></article>
   <article><span>02</span><div><h3>The Declaration</h3><p>2027 is <strong>My Year of Open Doors</strong>. “Behold, I have set before thee an open door, and no man can shut it” (Revelation 3:8). We lift up our heads, O ye gates (Psalms 24:9–10).</p></div><Link href="/about">About the ministry →</Link></article>
   <article><span>03</span><div><h3>Grow in the Word</h3><p>The Sunday School Manual 2026 is fully on this site — 19 lessons from The Mystery of Faith to Self-Worth, each with a memory verse, meditations, conclusion and questions.</p></div><Link href="/sunday-school/2026">Start Lesson 1 →</Link></article>
   <article><span>04</span><div><h3>Stay Connected</h3><p>Programs, messages and announcements are published here as they come. The 2027 Sunday School edition will be added by the church in its season.</p></div><Link href="/announcements">Announcements →</Link></article>
  </div>
 </section></Reveal>

 <section className="band"><Reveal><div className="section">
  <p className="kicker">A Prayer for the Year</p><h2>Lord, open the doors</h2>
  <p className="prayer">Father, in this our Year of Open Doors, we thank You for the door You have set before us that no one can shut. Lift up our heads, O ye gates, and let the King of glory come in. Where there was stagnation, bring movement. Where there were closed doors, bring favour, wisdom and grace. Reconcile our hearts to You, teach us by Your Word, and let every family represented here walk through the doors You open — in Jesus’ name. Amen.</p>
  <Link className="btn lightBtn" href="/visit">Worship With Us</Link>
  <Link className="btn alt" href="/sunday-school/2026">Read the Lessons</Link>
 </div></Reveal></section>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">Sunday School 2026</p><h2>19 lessons, one year of growth</h2>
  <p className="lead darkLead">Every lesson from the manual, arranged for reading on your phone — tap a theme and open the lesson in full.</p></div>
  <div className="indexList">
   <article><span>01–03</span><div><h3>Faith &amp; the Word</h3><p>The Mystery of Faith · Keys to Knowing God · The Efficacy of the Word</p></div><Link href="/sunday-school/2026/lesson-1-the-mystery-of-faith">Lesson 1 →</Link></article>
   <article><span>04–06</span><div><h3>Purity &amp; the Church</h3><p>Stay Pure · Hypocrites in the Church · Overcoming Barrenness</p></div><Link href="/sunday-school/2026/lesson-4-stay-pure">Lesson 4 →</Link></article>
   <article><span>07–14</span><div><h3>Marriage &amp; Family</h3><p>Marriage Status · Unity in Marriage · Parental Responsibilities · Ravish Your Spouse · Marriage Influencers</p></div><Link href="/sunday-school/2026/lesson-7-marriage-status">Lesson 7 →</Link></article>
   <article><span>15–19</span><div><h3>Life, Grace &amp; Eternity</h3><p>Health Care · Dealing with Addictions · Law and Grace · Honour God · Workplace Ministry · Hell · Self-Worth</p></div><Link href="/sunday-school/2026/lesson-19-self-worth">Lesson 19 →</Link></article>
  </div>
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">First Time Here?</p><h2>What to expect</h2></div>
  <div className="indexList">
   <article><span>01</span><div><h3>A warm welcome</h3><p>You will be received as family at No 9 Umusedeli, Kwale, Delta State — come as you are.</p></div></article>
   <article><span>02</span><div><h3>The Word &amp; prayer</h3><p>Teaching and prayer centred on Jesus Christ — Revolution By Revelation.</p></div></article>
   <article><span>03</span><div><h3>Sunday School</h3><p>Structured lessons that build believers year by year, now readable here on the site.</p></div><Link href="/sunday-school">Editions →</Link></article>
   <article><span>04</span><div><h3>Programs</h3><p>Special gatherings like Cross Over Night are announced on the Programs page.</p></div><Link href="/programs">Programs →</Link></article>
  </div>
 </section></Reveal>

 <Reveal><section className="section">
  <div className="sectionHead"><p className="kicker dark">Questions</p><h2>Good to know</h2></div>
  <div className="faq">
   <details><summary>What are the weekly service times?</summary><p>Wednesday Faith Clinic 5:00 PM, Friday Bible Study 5:00 PM, and Sunday Service 9:00 AM — at No 9 Umusedeli, Kwale, Delta State.</p></details>
   <details><summary>Where is the church located?</summary><p>No 9 Umusedeli, Kwale, Delta State. You are welcome to worship with us.</p></details>
   <details><summary>Where can I read Sunday School lessons?</summary><p>Right here — open the <Link href="/sunday-school/2026"><b>Sunday School 2026 edition</b></Link> and choose any of the {lessons2026.length||19} lessons. The 2027 edition will be added by the church.</p></details>
   <details><summary>What is the 2027 theme?</summary><p>2027 is our Year of Open Doors — “I have set before you an open door, and no one can shut it” (Revelation 3:8).</p></details>
   <details><summary>What is Cross Over Night?</summary><p>Our crossover gathering into the new year — Thursday 31st December 2026, 9:00 PM prompt, theme: Crossing Over From Stagnation, at No 9 Umusedeli, Kwale.</p></details>
   <details><summary>Can I read the lessons on my phone?</summary><p>Yes. Every 2026 lesson opens as its own page with the memory verse, meditations, conclusion and questions, with next/previous lesson buttons at the end.</p></details>
   <details><summary>When will the 2027 Sunday School edition appear?</summary><p>The 2027 edition — our Year of Open Doors — will be published here by the church. Until then it shows as coming soon.</p></details>
   <details><summary>How do I see upcoming programs?</summary><p>Visit the <Link href="/programs"><b>Programs page</b></Link> for flyers and program details as they are published.</p></details>
  </div>
 </section></Reveal>

 <section className="band visitBand"><Reveal><div className="section">
  <p className="kicker">Visit Us</p><h2>No 9 Umusedeli,<br/>Kwale, Delta State</h2>
  <p className="lead">Wednesday Faith Clinic 5pm · Friday Bible Study 5pm · Sunday Service 9am. You are welcome to worship with us — come expecting an open door.</p>
  <Link className="btn lightBtn" href="/visit">Plan Your Visit</Link>
  <Link className="btn alt" href="/sunday-school/2026">Read Sunday School</Link>
 </div></Reveal></section>
 </Shell>}
