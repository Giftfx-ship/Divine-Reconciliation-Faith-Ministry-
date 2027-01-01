import { Shell, PageHero, Empty, ContentCard } from "../../components/Site";
import { listContent } from "../../lib/db";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export default async function Page() {
  const s = await getSettings();
  const rows = await listContent("messages");
  return <Shell><PageHero kicker="Messages" title={s.messagesHeading} /><section className="section">{rows.length ? <div className="grid">{rows.map(r => <ContentCard key={r._id || r.slug} item={r} href={`/messages/${r.slug}`} label="Message" action="Read message →" />)}</div> : <Empty title={s.messagesEmptyTitle} text={s.messagesEmptyText} />}</section></Shell>;
}
