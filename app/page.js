import Link from "next/link";
import {Shell,ProgramCard,Empty} from "../components/Site";
import {listContent,listEditions} from "../lib/db";
export const dynamic="force-dynamic";
export default async function Home(){
 const programs=await listContent("programs"); const messages=await listContent("messages"); const editions=await listEditions();
 return <Shell>
 <section className="hero"><div><img className="heroLogo" src="/logo.svg" alt="Church logo"/><p className="kicker">Revolution By Revelation</p><h1>2027<br/>My Year of<br/><em>Open Door</em></h1><p className="lead">Welcome to Divine Reconciliation Faith MIN., Kwale. “I have set before you an open door, and no one can shut it.” — Revelation 3:8</p><Link className="btn" href="/programs">See Programs</Link><Link className="btn alt" href="/visit">Visit Us</Link></div><div className="heroImg"><img src="/pastor.svg" alt="Pastor ministering"/></div></section>
 <section className="section"><p className="kicker">Latest Program</p><h2>Cross Over Night</h2><p className="lead">Thursday 31st December 2026 · 9:00 PM Prompt<br/>Theme: Crossing Over From Stagnation</p><div className="grid">{programs.slice(0,3).map(p=><ProgramCard key={p.slug} p={p}/>)}</div></section>
 <section className="band"><div className="section split"><div><p className="kicker">About the Ministry</p><h2>Reconciling hearts.<br/>Raising people of faith.</h2><p className="lead">Divine Reconciliation Faith MIN. is a church family in Kwale, Delta State, built on the Word of God and the revelation of Jesus Christ.</p><Link className="btn" href="/about">About Us</Link></div><img src="/flyer.svg" alt="Cross Over Night flyer"/></div></section>
 <section className="section"><p className="kicker">Sunday School</p><h2>Grow in the Word, year by year</h2><div className="grid">{editions.map(e=><Link className="card" key={e.year} href={`/sunday-school/${e.year}`}><div><small>Edition</small><h3>{e.title}</h3><p>{e.description}</p><b>Open {e.year} lessons →</b></div></Link>)}</div></section>
 <section className="section"><p className="kicker">Messages</p><h2>Latest messages</h2>{messages.length?<div className="grid">{messages.slice(0,3).map(m=><article className="card" key={m._id||m.title}><div><small>Message</small><h3>{m.title}</h3><p>{m.description}</p></div></article>)}</div>:<Empty title="Messages coming soon" text="New messages will appear here once they are uploaded."/>}</section>
 <section className="band"><div className="section"><p className="kicker">Visit Us</p><h2>No 9 Umusedeli,<br/>Kwale, Delta State</h2><p className="lead">You are welcome to worship with us.</p><Link className="btn" href="/visit">Plan Your Visit</Link></div></section>
 </Shell>}
