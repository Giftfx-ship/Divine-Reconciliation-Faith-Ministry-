import { getDb, getFlags, listContent } from "./db";
import { FASTING_BOOK, FASTING_PROGRAM_SLUG, seedFastingDays, parseFastingDay } from "./fastingBook";

// Program + its book days. Before admin import, the built-in seed shows
// (with any database copies winning by slug). After import, only the
// database counts, so edits and deletes in admin stay final.
export async function getFasting() {
  const programs = await listContent("programs");
  const program = programs.find(p => p.slug === FASTING_PROGRAM_SLUG) || null;
  const db = await getDb();
  if (!db) return { program, days: seedFastingDays.map(d => parseFastingDay(d)), book: FASTING_BOOK };
  try {
    const flags = await getFlags(db);
    const rows = await db.collection("content").find({ type: "book-days" }).toArray();
    const mapped = rows.map(r => ({ ...r, _id: String(r._id) }));
    if (flags.importedFasting2027) {
      const days = mapped.map(d => parseFastingDay(d, false)).filter(d => d.day >= 1 && d.day <= 21).sort((a, b) => a.day - b.day);
      return { program, days, book: FASTING_BOOK };
    }
    const bySlug = new Map(mapped.map(d => [d.slug, d]));
    const days = seedFastingDays.map(d => parseFastingDay(bySlug.get(d.slug) || d)).sort((a, b) => a.day - b.day);
    return { program, days, book: FASTING_BOOK };
  } catch {
    return { program, days: seedFastingDays.map(d => parseFastingDay(d)), book: FASTING_BOOK };
  }
}
