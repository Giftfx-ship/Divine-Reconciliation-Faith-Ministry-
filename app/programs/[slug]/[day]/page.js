import Link from "next/link";
import { Shell, PageHero } from "../../../../components/Site";
import { notFound } from "next/navigation";
import { getFasting } from "../../../../lib/fasting";
import { FASTING_PROGRAM_SLUG } from "../../../../lib/fastingBook";
export const dynamic = "force-dynamic";

function dayNumber(day) {
  const m = String(day || "").match(/^day-(\d{1,2})$/);
  return m ? Number(m[1]) : 0;
}

export async function generateMetadata({ params }) {
  const { slug, day } = await params;
  const n = dayNumber(day);
  if (slug !== FASTING_PROGRAM_SLUG || n < 1 || n > 21) return {};
  const { days } = await getFasting();
  const d = days.find(x => x.day === n);
  if (!d) return {};
  return {
    title: `Day ${d.day}: ${d.theme} | 21 Days Fasting and Prayer | Divine Reconciliation Faith MIN.`,
    description: `${d.date} 2027. ${d.scriptureRef}: "${d.scripture}" ${d.points.length} prayer points for Day ${d.day} of the Open Doors 21 Days Fasting and Prayers.`,
  };
}

export default async function FastingDay({ params }) {
  const { slug, day } = await params;
  const n = dayNumber(day);
  if (slug !== FASTING_PROGRAM_SLUG || n < 1 || n > 21) notFound();
  const { program, days } = await getFasting();
  if (!program) notFound();
  const d = days.find(x => x.day === n);
  if (!d) notFound();
  const prev = days.filter(x => x.day < n).pop();
  const next = days.find(x => x.day > n);
  return <Shell>
    <PageHero kicker={`21 Days Fasting and Prayer · ${d.date} 2027`} title={`Day ${d.day}: ${d.theme}`} text={d.subTheme ? `Sub-Theme: ${d.subTheme}` : ""} />
    <section className="section detail messageDetail">
      <p><Link className="textLink" href={`/programs/${FASTING_PROGRAM_SLUG}`}>← Back to contents, Day 1 to Day 21</Link></p>
      <blockquote className="scriptureBlock">
        {d.scriptureRef} - &ldquo;{d.scripture}&rdquo;
        {d.scripture2 && <><br /><br />{d.scripture2Ref} - &ldquo;{d.scripture2}&rdquo;</>}
      </blockquote>
      {d.items && <div className="bookItems"><h3>Items</h3><p>{d.items}</p></div>}
      <h3>Prayer Points</h3>
      <ol className="prayerList">
        {d.points.map((point, i) => <li key={i}><span>{point}</span></li>)}
      </ol>
      {d.covenant && <div className="bookDeclaration">
        <h3>Covenant Declaration</h3>
        <blockquote className="scriptureBlock">{d.covenant}</blockquote>
      </div>}
      <nav className="bookNav" aria-label="Book days">
        {prev
          ? <Link className="btn outlineDark" href={`/programs/${FASTING_PROGRAM_SLUG}/day-${prev.day}`}>← Day {prev.day}</Link>
          : <Link className="btn outlineDark" href={`/programs/${FASTING_PROGRAM_SLUG}`}>← Contents</Link>}
        {next
          ? <Link className="btn" href={`/programs/${FASTING_PROGRAM_SLUG}/day-${next.day}`}>Day {next.day} →</Link>
          : <Link className="btn" href={`/programs/${FASTING_PROGRAM_SLUG}`}>Back to contents</Link>}
      </nav>
    </section>
  </Shell>;
}
