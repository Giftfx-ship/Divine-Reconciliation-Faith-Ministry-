import { Shell, PageHero, ProgramCard, Empty } from "../../components/Site";
import { listContent } from "../../lib/db";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export default async function Programs() {
  const s = await getSettings();
  const programs = await listContent("programs");
  return <Shell><PageHero kicker="Programs" title="Church Programs" text={s.programsHeroText} /><section className="section">{programs.length ? <div className="grid">{programs.map(p => <ProgramCard key={p.slug} p={p} />)}</div> : <Empty title={s.programsEmptyTitle} text={s.programsEmptyText} />}</section></Shell>;
}
