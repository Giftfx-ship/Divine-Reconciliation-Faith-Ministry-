import {Shell,PageHero,Empty} from "../../../components/Site";
import {listContent} from "../../../lib/db";
export const dynamic="force-dynamic";
export default async function Program({params}){const {slug}=await params;const programs=await listContent("programs");const p=programs.find(x=>x.slug===slug);
if(!p)return <Shell><PageHero kicker="Programs" title="Program"/><section className="section"><Empty title="Program coming soon" text="This program is not available yet."/></section></Shell>;
return <Shell><PageHero kicker={p.category||"Program"} title={p.title}/><section className="section detail"><div className="meta">{p.date&&<span>📅 {p.date}</span>}{p.time&&<span>🕘 {p.time}</span>}{p.venue&&<span>📍 {p.venue}</span>}</div>{p.image&&<img src={p.image} alt={`${p.title} flyer`}/>}<p className="lead">{p.description}</p></section></Shell>}
