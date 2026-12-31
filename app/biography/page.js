import { Shell, PageHero, Empty } from "../../components/Site";
import { listContent } from "../../lib/db";
import { getSettings, paragraphs } from "../../lib/settings";
export const dynamic = "force-dynamic";
export default async function Biography() {
  const s = await getSettings();
  const rows = await listContent("biography"); const bio = rows[0];
  return <Shell><PageHero kicker="Biography" title={s.bioHeroTitle} /><section className="section detail">{bio ? <>{bio.image && <img src={bio.image} alt={bio.title} />}<h2>{bio.title}</h2><p className="lead darkLead">{bio.description}</p>{paragraphs(bio.body).map((p, i) => <p key={i}>{p}</p>)}</> : <Empty title={s.bioEmptyTitle} text={s.bioEmptyText} />}</section></Shell>;
}
