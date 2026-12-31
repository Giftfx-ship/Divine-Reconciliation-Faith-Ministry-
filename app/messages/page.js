import {Shell,PageHero,Empty} from "../../components/Site";
import {listContent} from "../../lib/db";
export const dynamic="force-dynamic";
export default async function Page(){const rows=await listContent("messages");return <Shell><PageHero kicker="Messages" title="Messages"/><section className="section">{rows.length?<div className="grid">{rows.map(r=><article className="card" key={r._id||r.title}>{r.image&&<img src={r.image} alt=""/>}<div><small>{r.date||"Messages"}</small><h3>{r.title}</h3><p>{r.description}</p>{r.body&&<p>{r.body}</p>}</div></article>)}</div>:<Empty title="Messages coming soon" text="New messages will appear here once they are uploaded."/>}</section></Shell>}
