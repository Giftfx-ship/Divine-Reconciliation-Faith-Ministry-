import Link from "next/link";
import {Shell,PageHero} from "../../components/Site";
import Reveal from "../../components/Reveal";
export default function About(){return <Shell>
<PageHero kicker="About Us" title="Divine Reconciliation Faith MIN." text="Revolution By Revelation — No 9 Umusedeli, Kwale, Delta State."/>
<Reveal><section className="section split"><div>
<p className="kicker dark">Who We Are</p><h2>A family reconciled to God</h2>
<p className="lead darkLead">We are a church in Kwale, Delta State, committed to the preaching of the Word, prayer, and the transformation of lives through Jesus Christ.</p>
<p>Our name carries our assignment: <strong>Divine Reconciliation</strong> — hearts reconciled to God, and people reconciled to one another. Our tagline carries our method: <strong>Revolution By Revelation</strong> — lives changed as the Word of God is revealed and believed.</p>
<p>Our 2027 declaration is <strong>My Year of Open Doors</strong> — trusting God for open doors that no one can shut (Revelation 3:8; Psalms 24:9–10).</p>
<Link className="btn" href="/visit">Plan Your Visit</Link><Link className="btn outlineDark" href="/programs">See Programs</Link>
</div><div className="artPanel splitArt"><div><p className="kicker">Biography</p><strong>In Loving<br/>Memory</strong><small>Coming soon</small></div></div></section></Reveal>

<Reveal><section className="section">
<p className="kicker dark">Our Pillars</p><h2>What we stand on</h2>
<div className="grid">
<article className="card feature"><div><span className="featureIcon">✦</span><h3>The Word</h3><p>Teaching that brings revelation and transforms lives through Jesus Christ — the foundation of everything we do.</p><Link href="/messages"><b>Messages →</b></Link></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Prayer</h3><p>A praying church — crossing over, declaring the Word over our year, and trusting God for open doors.</p><Link href="/programs/cross-over-night-2026"><b>Cross Over Night →</b></Link></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Sunday School</h3><p>Year-by-year lessons that build believers from the mystery of faith to self-worth — the full 2026 manual is on this site.</p><Link href="/sunday-school/2026"><b>2026 lessons →</b></Link></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Reconciliation</h3><p>Hearts reconciled to God and to one another — in marriages, families, the church and the workplace.</p><Link href="/sunday-school/2026/lesson-8-unity-in-marriage"><b>Unity in Marriage →</b></Link></div></article>
</div></section></Reveal>

<section className="band"><Reveal><div className="section">
<p className="kicker">2027 Declaration</p><h2>My Year of Open Doors</h2>
<blockquote className="bigVerse">“I know thy works: behold, I have set before thee an open door, and no man can shut it.”<cite>Revelation 3:8</cite></blockquote>
<blockquote className="bigVerse">“Lift up your heads, O ye gates; and be ye lift up, ye everlasting doors; and the King of glory shall come in.”<cite>Psalms 24:9–10</cite></blockquote>
</div></Reveal></section>

<Reveal><section className="section split">
<div className="artPanel splitArt"><div><p className="kicker">Cross Over Night</p><strong>Crossing Over<br/>From Stagnation</strong><small>Thu 31 Dec 2026 · 9:00 PM Prompt</small></div></div>
<div><p className="kicker dark">Gather With Us</p><h2>Cross Over Night</h2>
<p className="lead darkLead">Thursday 31st December 2026 · 9:00 PM Prompt</p>
<p>Theme: <strong>Crossing Over From Stagnation</strong>. Join us at No 9 Umusedeli, Kwale, Delta State as we cross over into 2027, our Year of Open Doors.</p>
<Link className="btn" href="/programs">All Programs</Link><Link className="btn outlineDark" href="/announcements">Announcements</Link></div>
</section></Reveal>

<Reveal><section className="section">
<p className="kicker dark">Remembering</p><h2>Honouring a life of faith</h2>
<p className="lead darkLead">The biography of the late Geo will be published here — a life and legacy worth remembering with honour and gratitude.</p>
<Link className="btn" href="/biography">Biography</Link>
</section></Reveal>

<section className="band visitBand"><Reveal><div className="section">
<p className="kicker">Our Location</p><h2>No 9 Umusedeli,<br/>Kwale, Delta State</h2>
<p className="lead">You are welcome to worship with us. Come expecting an open door.</p>
<Link className="btn" href="/visit">Plan Your Visit</Link>
<Link className="btn alt" href="/sunday-school/2026">Read Sunday School</Link>
</div></Reveal></section>
</Shell>}
