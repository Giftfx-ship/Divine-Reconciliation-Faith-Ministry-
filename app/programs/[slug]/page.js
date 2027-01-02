import { Shell, PageHero, RichText } from "../../../components/Site";
import { notFound } from "next/navigation";
import { listContent } from "../../../lib/db";
import { getFasting } from "../../../lib/fasting";
import { FASTING_PROGRAM_SLUG } from "../../../lib/fastingBook";
import BookReader from "../../../components/BookReader";
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  if (slug === FASTING_PROGRAM_SLUG) return {
    title: "21 Days Fasting and Prayer | Open Doors 2027 | Divine Reconciliation Faith MIN.",
    description: "Open Doors: 21 Days Fasting and Prayers for the Year 2027, 11th to 31st January 2027. Read Day 1 to Day 21 with scripture and 20 prayer points for each day.",
  };
  return {};
}

export default async function Program({ params }) {
  const { slug } = await params;
  const programs = await listContent("programs");
  const p = programs.find(x => x.slug === slug);
  if (!p) notFound();
  const isFasting = slug === FASTING_PROGRAM_SLUG;
  const fasting = isFasting ? await getFasting() : null;
  return <Shell>
    <PageHero kicker={p.category || "Program"} title={p.title} text={p.theme ? `Theme: ${p.theme}` : ""} />
    <section className="section detail messageDetail">
      <div className="meta">
        {(p.dateLabel || p.date) && <span><b>Date:</b> {p.dateLabel || p.date}</span>}
        {p.time && <span><b>Time:</b> {p.time}</span>}
        {p.venue && <span><b>Venue:</b> {p.venue}</span>}
      </div>
      {p.image && !isFasting && <figure className="detailMedia"><img src={p.image} alt={`${p.title} flyer`} /></figure>}
      {p.description && <p className="lead darkLead">{p.description}</p>}
      {isFasting && fasting.days.length > 0 && <>
        <div className="bookIntro">
          <p className="kicker dark">Prayer Book</p>
          <h2>Open Doors</h2>
          <p className="lead darkLead">21 Days Fasting and Prayers for the Year 2027</p>
          <p>Open the book and turn the pages: contents first, then Day 1 to Day 21, each with its scripture and 20 prayer points.</p>
        </div>
        <BookReader
          cover={p.image}
          title="Open Doors"
          subtitle="21 Days Fasting and Prayers for the Year 2027"
          dateLabel={fasting.book.dateLabel}
          venue={p.venue}
          days={fasting.days}
          covenant={fasting.book.covenantDeclaration}
          programSlug={FASTING_PROGRAM_SLUG}
        />
      </>}
      {!isFasting && <RichText text={p.body} />}
    </section>
  </Shell>;
}
