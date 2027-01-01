import { Shell, PageHero, RichText } from "../../../components/Site";
import { notFound } from "next/navigation";
import { listContent } from "../../../lib/db";
export const dynamic = "force-dynamic";
export default async function Program({ params }) {
  const { slug } = await params;
  const programs = await listContent("programs");
  const p = programs.find(x => x.slug === slug);
  if (!p) notFound();
  return <Shell><PageHero kicker={p.category || "Program"} title={p.title} text={p.theme ? `Theme: ${p.theme}` : ""} /><section className="section detail messageDetail"><div className="meta">{(p.dateLabel || p.date) && <span><b>Date:</b> {p.dateLabel || p.date}</span>}{p.time && <span><b>Time:</b> {p.time}</span>}{p.venue && <span><b>Venue:</b> {p.venue}</span>}</div>{p.image && <figure className="detailMedia"><img src={p.image} alt={`${p.title} flyer`} /></figure>}{p.description && <p className="lead darkLead">{p.description}</p>}<RichText text={p.body} /></section></Shell>;
}
