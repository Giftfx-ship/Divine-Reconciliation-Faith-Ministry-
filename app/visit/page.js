import Link from "next/link";
import {Shell,PageHero} from "../../components/Site";
import Reveal from "../../components/Reveal";
export default function Visit(){return <Shell>
<PageHero kicker="Visit Us" title="You are welcome here" text="Join us at Divine Reconciliation Faith MIN. — Revolution By Revelation."/>
<Reveal><section className="section split"><div>
<p className="kicker dark">Find Us</p><h2>No 9 Umusedeli,<br/>Kwale, Delta State</h2>
<p className="lead darkLead">That is home. Whether it is your first visit or you are returning, there is a place for you here.</p>
<p>Weekly services: Wednesday Faith Clinic 5:00 PM, Friday Bible Study 5:00 PM, and Sunday Service 9:00 AM. Special program dates are posted on the Programs page as they are announced.</p>
<Link className="btn" href="/programs">See Programs</Link><Link className="btn outlineDark" href="/announcements">Announcements</Link>
</div><img src="/logo.svg" alt="Church logo"/></section></Reveal>

<Reveal><section className="section">
<p className="kicker dark">Weekly Services</p><h2>Join us every week</h2>
<div className="servicesGrid">
<article className="serviceCard"><span className="serviceDay">Wednesday</span><h3>Faith Clinic</h3><p className="serviceTime">5:00 PM</p><p>Midweek faith, prayer and the Word.</p></article>
<article className="serviceCard"><span className="serviceDay">Friday</span><h3>Bible Study</h3><p className="serviceTime">5:00 PM</p><p>Digging deep into Scripture together.</p></article>
<article className="serviceCard featured"><span className="serviceDay">Sunday</span><h3>Sunday Service</h3><p className="serviceTime">9:00 AM</p><p>Worship, the Word, prayer and Sunday School.</p><Link href="/sunday-school/2026"><b>Sunday School lessons →</b></Link></article>
</div></section></Reveal>

<Reveal><section className="section">
<p className="kicker dark">First Visit</p><h2>What to expect</h2>
<div className="grid">
<article className="card feature"><div><span className="featureIcon">✦</span><h3>A warm welcome</h3><p>You will be received as family. Come as you are — and bring someone with you.</p></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>The Word &amp; prayer</h3><p>Teaching and prayer centred on Jesus Christ, in the spirit of Revolution By Revelation.</p><Link href="/messages"><b>Messages →</b></Link></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Sunday School</h3><p>Grow lesson by lesson. The full 2026 manual — 19 lessons — is readable here before and after you visit.</p><Link href="/sunday-school/2026"><b>Open lessons →</b></Link></div></article>
<article className="card feature"><div><span className="featureIcon">✦</span><h3>Open Doors</h3><p>2027 is our Year of Open Doors. Come expecting God to open doors no one can shut (Revelation 3:8).</p><Link href="/about"><b>About us →</b></Link></div></article>
</div></section></Reveal>

<section className="band"><Reveal><div className="section">
<p className="kicker">Cross Over Night</p><h2>Crossing Over From Stagnation</h2>
<p className="lead">Thursday 31st December 2026 · 9:00 PM Prompt · No 9 Umusedeli, Kwale, Delta State</p>
<p className="prayer">Join us as we cross over into 2027, our Year of Open Doors — lifting up our heads, O ye gates, that the King of glory shall come in (Psalms 24:9–10).</p>
<Link className="btn" href="/programs/cross-over-night-2026">Program Details</Link>
<Link className="btn alt" href="/sunday-school/2026">Sunday School 2026</Link>
</div></Reveal></section>

<Reveal><section className="section">
<p className="kicker dark">Questions</p><h2>Good to know</h2>
<div className="faq">
<details><summary>Where exactly is the church?</summary><p>No 9 Umusedeli, Kwale, Delta State.</p></details>
<details><summary>How do I know program dates and times?</summary><p>Weekly services are Wednesday Faith Clinic 5:00 PM, Friday Bible Study 5:00 PM and Sunday Service 9:00 AM. Special programs are published on the <Link href="/programs"><b>Programs page</b></Link> and <Link href="/announcements"><b>Announcements</b></Link> as they are announced.</p></details>
<details><summary>Can I follow Sunday School from home?</summary><p>Yes — every lesson of the <Link href="/sunday-school/2026"><b>2026 edition</b></Link> is readable on this site, lesson by lesson.</p></details>
<details><summary>What is the church theme for 2027?</summary><p>My Year of Open Doors — “I have set before you an open door, and no one can shut it” (Revelation 3:8).</p></details>
</div></section></Reveal>
</Shell>}
