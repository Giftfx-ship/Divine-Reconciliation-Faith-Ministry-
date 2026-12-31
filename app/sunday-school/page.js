import Link from "next/link";
import {Shell,PageHero} from "../../components/Site";
import Reveal from "../../components/Reveal";
import {listEditions} from "../../lib/db";
export const dynamic="force-dynamic";
export default async function SundaySchool(){const editions=await listEditions();return <Shell><PageHero kicker="Sunday School" title="Sunday School Editions" text="Choose a year to open its lessons. The full Sunday School Manual 2026 is here — 19 lessons with memory verses, meditations, conclusions and questions. New editions are added by the church."/><section className="section"><div className="grid">{editions.map(e=><Link className="card editionCard" key={e.year} href={`/sunday-school/${e.year}`}><div><small>Edition {e.year}</small><h3>{e.title}</h3><p>{e.description}</p><b>Open lessons →</b></div></Link>)}</div></section>
<Reveal><section className="section">
<p className="kicker dark">How It Works</p><h2>Grow year by year</h2>
<div className="journey">
<article><span>01</span><h3>Choose an edition</h3><p>Each year has its own edition. The complete Sunday School Manual 2026 is here now; the 2027 edition — our Year of Open Doors — will be added by the church.</p></article>
<article><span>02</span><h3>Open a lesson</h3><p>Every lesson opens as its own page: memory verse, Bible text, introduction, meditations, conclusion and questions.</p></article>
<article><span>03</span><h3>Read &amp; reflect</h3><p>Read on your phone at your own pace, meditate on the memory verse, and answer the questions at the end of each lesson.</p></article>
<article><span>04</span><h3>Continue</h3><p>Use the next/previous buttons to move through the manual from Lesson 1, The Mystery of Faith, to Lesson 19, Self-Worth.</p></article>
</div>
</section></Reveal>
<Reveal><section className="section">
<p className="kicker dark">2026 Highlights</p><h2>Inside the 2026 manual</h2>
<p className="lead darkLead">Faith and the Word, purity and the church, marriage and family, health, grace, honour, workplace ministry and eternity — 19 lessons for the whole of life.</p>
<div className="grid">
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Faith &amp; the Word</h3><p>The Mystery of Faith · Keys to Knowing God · The Efficacy of the Word</p><Link href="/sunday-school/2026/lesson-1-the-mystery-of-faith"><b>Lesson 1 →</b></Link></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Marriage &amp; Family</h3><p>Marriage Status · Unity in Marriage · Parental Responsibilities · Ravish Your Spouse</p><Link href="/sunday-school/2026/lesson-7-marriage-status"><b>Lesson 7 →</b></Link></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Life &amp; Eternity</h3><p>Law and Grace · Honour God · Workplace Ministry · Hell · Self-Worth</p><Link href="/sunday-school/2026/lesson-19-self-worth"><b>Lesson 19 →</b></Link></div></article>
</div>
<p style={{marginTop:28}}><Link className="btn" href="/sunday-school/2026">All 19 lessons</Link><Link className="btn outlineDark" href="/sunday-school/2027">2027 edition</Link></p>
</section></Reveal>
</Shell>}
