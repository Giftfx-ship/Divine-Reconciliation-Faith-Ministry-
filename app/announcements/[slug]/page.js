import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, PageHero, RichText, excerpt } from "../../../components/Site";
import { listContent } from "../../../lib/db";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const a = (await listContent("announcements")).find(x => x.slug === slug);
  return a ? { title: `${a.title} | Divine Reconciliation Faith MIN.`, description: excerpt(a, 155) } : {};
}
export default async function Announcement({ params }) {
  const { slug } = await params;
  const a = (await listContent("announcements")).find(x => x.slug === slug);
  if (!a) notFound();
  const when = a.dateLabel || a.date;
  return <Shell>
    <PageHero kicker={a.category || "Announcement"} title={a.title} text={a.theme || ""} />
    <section className="section detail messageDetail">
      <div className="meta">
        {when && <span><b>Date:</b> {when}</span>}
        {a.time && <span><b>Time:</b> {a.time}</span>}
        {a.venue && <span><b>Venue:</b> {a.venue}</span>}
      </div>
      {a.image && <figure className="detailMedia"><img src={a.image} alt={`${a.title} flyer`} /></figure>}
      {a.description && <p className="lead darkLead">{a.description}</p>}
      <RichText text={a.body} />
      <p className="detailBack"><Link className="textLink" href="/announcements">← All announcements</Link></p>
    </section>
  </Shell>;
}
