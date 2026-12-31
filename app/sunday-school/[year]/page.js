import {Shell,PageHero,Empty} from "../../../components/Site";
import {listContent,listEditions} from "../../../lib/db";
export const dynamic="force-dynamic";
export default async function Edition({params}){const {year}=await params;const editions=await listEditions();const ed=editions.find(e=>String(e.year)===String(year));const lessons=(await listContent("lessons")).filter(l=>String(l.year)===String(year));
return <Shell><PageHero kicker="Sunday School" title={ed?ed.title:`Sunday School ${year}`} text={ed?ed.description:""}/><section className="section">{lessons.length?<div className="grid">{lessons.map(l=><article className="card" key={l._id||l.title}>{l.image&&<img src={l.image} alt=""/>}<div><small>{l.date||year}</small><h3>{l.title}</h3><p>{l.description}</p>{l.body&&<p>{l.body}</p>}</div></article>)}</div>:<Empty title={`${year} lessons coming soon`} text="Sunday School lessons for this edition will appear here once they are uploaded."/>}</section></Shell>}
