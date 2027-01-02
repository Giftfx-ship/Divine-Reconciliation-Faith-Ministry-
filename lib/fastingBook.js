import book from "../data/open-doors-book-2027.json";
import { FASTING_FLYER } from "./fastingFlyerImage";

// The 21 Days Fasting and Prayer book lives inside its Program page:
// /programs/21-days-fasting-and-prayer with day readers under it.
// Seed content shows until it is imported into MongoDB from admin
// (flag importedFasting2027); after import, admin edits and deletes win
// and deleted items never resurrect.
export const FASTING_PROGRAM_SLUG = "21-days-fasting-and-prayer";
export const FASTING_BOOK = book;

export const seedFastingProgram = {
  type: "programs",
  slug: FASTING_PROGRAM_SLUG,
  title: "21 Days Fasting and Prayer",
  category: "Program",
  theme: "Open Doors",
  date: "2027-01-11",
  dateLabel: "11th to 31st January 2027",
  time: "",
  venue: book.venue,
  description: "Open Doors: 21 Days Fasting and Prayers for the Year 2027. Read the prayer book for each day, Day 1 to Day 21, with the scripture and 20 prayer points for every day.",
  body: "",
  image: FASTING_FLYER,
  seed: true,
};

export function fastingDayBody(d) {
  const parts = [];
  if (d.subTheme) parts.push(`## Sub-Theme\n${d.subTheme}`);
  if (d.scripture2) parts.push(`## ${d.scripture2Ref}\n"${d.scripture2}"`);
  if (d.items) parts.push(`## Items\n${d.items}`);
  parts.push(d.points.map((p, i) => `${i + 1}. ${p}`).join("\n"));
  if (d.day === 21) parts.push(`## Covenant Declaration\n${book.covenantDeclaration}`);
  return parts.join("\n\n");
}

export const seedFastingDays = book.days.map(d => ({
  type: "book-days",
  slug: `fasting-2027-day-${d.day}`,
  title: `Day ${d.day}: ${d.theme}`,
  category: "21 Days Fasting and Prayer",
  theme: d.theme,
  date: "",
  dateLabel: `${d.date} 2027`,
  time: "",
  venue: book.venue,
  year: 2027,
  lessonNumber: d.day,
  description: `${d.scriptureRef}: "${d.scripture}"`,
  body: fastingDayBody(d),
  image: "",
  seed: true,
}));

// Turn a stored day doc (seed or admin-edited) into reader fields.
// Prayer points are the numbered lines in the body, so editing the
// numbered list in admin changes the reader directly.
export function parseFastingDay(doc, useSeed = true) {
  const day = Number(doc.lessonNumber) || parseInt(String(doc.slug || "").match(/day-(\d+)/)?.[1]) || 0;
  const seed = useSeed ? book.days.find(d => d.day === day) : null;
  const body = String(doc.body || "");
  const points = body.split("\n").map(l => l.trim().match(/^\d+[.)]\s+(.*)$/)?.[1]).filter(Boolean);
  const section = name => {
    const m = body.match(new RegExp(`##\\s*${name}\\s*\\n([\\s\\S]*?)(?=\\n##\\s|$)`));
    return m ? m[1].trim() : "";
  };
  const desc = String(doc.description || "");
  const scriptureMatch = desc.match(/^([^:]+):\s*"?(.*?)"?$/s);
  return {
    day,
    date: seed?.date || String(doc.dateLabel || "").replace(/\s*2027$/, ""),
    theme: doc.theme || seed?.theme || doc.title,
    title: doc.title,
    scriptureRef: scriptureMatch ? scriptureMatch[1].trim() : (seed?.scriptureRef || ""),
    scripture: scriptureMatch ? scriptureMatch[2].trim() : (seed?.scripture || desc),
    subTheme: section("Sub-Theme") || seed?.subTheme || "",
    scripture2Ref: seed?.scripture2Ref || "",
    scripture2: seed?.scripture2 || "",
    items: section("Items") || seed?.items || "",
    covenant: section("Covenant Declaration") || (useSeed && day === 21 ? book.covenantDeclaration : ""),
    points: points.length ? points : (seed?.points || []),
  };
}
