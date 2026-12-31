import { Shell, PageHero, Empty } from "../../components/Site";
import { listContent } from "../../lib/db";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export default async function Page() {
  const s = await getSettings();
  const rows = await listContent("messages");
  return <Shell><PageHero kicker="Messages" title={s.messagesHeading} /><section className="section">{rows.length ? <div className="grid">{rows.map(r => <article className="card" key={r._id || r.title}>{r.image && <img src={r.image} alt={r.title} />}<div><small>{r.date || "Messages"}</small><h3>{r.title}</h3><p>{r.description}</p>{r.body && <p>{r.body}</p>}</div></article>)}</div> : <Empty title={s.messagesEmptyTitle} text={s.messagesEmptyText} />}</section></Shell>;
}
