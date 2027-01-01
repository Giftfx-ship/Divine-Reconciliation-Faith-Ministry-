import Link from "next/link";
import { notFound } from "next/navigation";
import { Shell, PageHero, RichText, excerpt } from "../../../components/Site";
import { listContent } from "../../../lib/db";
export const dynamic = "force-dynamic";
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const m = (await listContent("messages")).find(x => x.slug === slug);
  return m ? { title: `${m.title} | Divine Reconciliation Faith MIN.`, description: excerpt(m, 155) } : {};
}
export default async function Message({ params }) {
  const { slug } = await params;
  const m = (await listContent("messages")).find(x => x.slug === slug);
  if (!m) notFound();
  const when = m.dateLabel || m.date;
  return <Shell>
    <PageHero kicker={m.category || "Message"} title={m.title} text={m.theme || ""} />
    <section className="section detail messageDetail">
      <div className="meta">
        {when && <span><b>Date:</b> {when}</span>}
        {m.venue && <span><b>Venue:</b> {m.venue}</span>}
      </div>
      {m.image && <figure className="detailMedia"><img src={m.image} alt={`${m.title} flyer`} /></figure>}
      {m.description && <p className="lead darkLead">{m.description}</p>}
      <RichText text={m.body} />
      <p className="detailBack"><Link className="textLink" href="/messages">← All messages</Link></p>
    </section>
  </Shell>;
}
