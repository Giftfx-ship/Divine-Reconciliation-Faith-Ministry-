import { Shell, PageHero, Empty, ContentCard } from "../../components/Site";
import { listContent } from "../../lib/db";
import { getSettings } from "../../lib/settings";
export const dynamic = "force-dynamic";
export default async function Page() {
  const s = await getSettings();
  const rows = await listContent("announcements");
  return <Shell><PageHero kicker="Announcements" title={s.announcementsHeading} /><section className="section">{rows.length ? <div className="grid">{rows.map(r => <ContentCard key={r._id || r.slug} item={r} href={`/announcements/${r.slug}`} label="Announcement" action="Read announcement →" />)}</div> : <Empty title={s.announcementsEmptyTitle} text={s.announcementsEmptyText} />}</section></Shell>;
}
