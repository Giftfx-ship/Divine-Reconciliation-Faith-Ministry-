import { Shell, PageHero, Empty, RichText } from "../../components/Site";
import { listContent } from "../../lib/db";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export default async function Biography() {
  const s = await getSettings();
  const rows = await listContent("biography"); const bio = rows[0];
  return <Shell><PageHero kicker="Biography" title={s.bioHeroTitle} /><section className="section detail messageDetail">{bio ? <>{bio.image && <figure className="detailMedia"><img src={bio.image} alt={bio.title} /></figure>}<h2>{bio.title}</h2>{bio.description && <p className="lead darkLead">{bio.description}</p>}<RichText text={bio.body} /></> : <Empty title={s.bioEmptyTitle} text={s.bioEmptyText} />}</section></Shell>;
}
