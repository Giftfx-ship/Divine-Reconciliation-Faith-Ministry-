import { getDb } from "./db";
import { DEFAULT_SETTINGS } from "./settingsDefaults";

// Stored overrides live in settings collection, doc {_id:"site", values:{...}, flags:{...}}.
// Frontend always falls back to DEFAULT_SETTINGS, so the site never breaks.
export async function getSettingsDoc() {
  const db = await getDb();
  if (!db) return { values: {}, flags: {} };
  try {
    const doc = await db.collection("settings").findOne({ _id: "site" });
    return { values: doc?.values || {}, flags: doc?.flags || {} };
  } catch { return { values: {}, flags: {} }; }
}
export async function getSettings() {
  const { values } = await getSettingsDoc();
  const merged = { ...DEFAULT_SETTINGS };
  for (const [k, v] of Object.entries(values)) {
    if (v !== undefined && v !== null) merged[k] = v;
  }
  return merged;
}
export function lines(text) {
  return String(text || "").split("\n").map(s => s.trim()).filter(Boolean);
}
export function paragraphs(text) {
  return String(text || "").split(/\n{2,}/).map(s => s.trim()).filter(Boolean);
}
