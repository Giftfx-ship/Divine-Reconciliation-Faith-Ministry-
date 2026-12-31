import {Shell,PageHero,ProgramCard,Empty} from "../../components/Site";
import {listContent} from "../../lib/db";
export const dynamic="force-dynamic";
export default async function Programs(){const programs=await listContent("programs");return <Shell><PageHero kicker="Programs" title="Church Programs" text="Flyers and details for upcoming programs, posted by the church."/><section className="section">{programs.length?<div className="grid">{programs.map(p=><ProgramCard key={p.slug} p={p}/>)}</div>:<Empty title="New programs coming soon" text="Program flyers will appear here once they are uploaded."/>}</section></Shell>}
