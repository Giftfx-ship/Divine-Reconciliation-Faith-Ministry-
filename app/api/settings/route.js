import { NextResponse } from "next/server";
import { getDb, logActivity } from "../../../lib/db";
import { currentAdmin } from "../../../lib/auth";
import { DEFAULT_SETTINGS, SETTINGS_GROUPS, SETTINGS_KEYS } from "../../../lib/settingsDefaults";
import { storeImage, deleteImages, imageRefId, isDataUrl } from "../../../lib/imagesDb";

const IMAGE_KEYS = new Set(SETTINGS_GROUPS.flatMap(g => g.fields.filter(f => f.type === "image").map(f => f.key)));

async function requireAdmin() {
  const user = await currentAdmin();
  if (!user) throw new Error("unauthorized");
  return user;
}
function groupKeys(groupId) {
  const g = SETTINGS_GROUPS.find(x => x.id === groupId);
  return g ? g.fields.map(f => f.key) : null;
}
export async function GET() {
  const user = await currentAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await getDb();
  let values = {};
  if (db) {
    try { const doc = await db.collection("settings").findOne({ _id: "site" }); values = doc?.values || {}; } catch {}
  }
  const merged = { ...DEFAULT_SETTINGS };
  for (const [k, v] of Object.entries(values)) if (v !== undefined && v !== null) merged[k] = v;
  return NextResponse.json({ db: !!db, values: merged, overridden: Object.keys(values) });
}
export async function POST(req) {
  try {
    const user = await requireAdmin();
    const db = await getDb();
    if (!db) return NextResponse.json({ error: "Database not connected. Set MONGODB_URI." }, { status: 503 });
    const body = await req.json();
    const keys = groupKeys(body.group);
    if (!keys) return NextResponse.json({ error: "Unknown section." }, { status: 400 });
    const existingDoc = await db.collection("settings").findOne({ _id: "site" }, { projection: { values: 1 } });
    const existingValues = existingDoc?.values || {};
    const set = {};
    const replacedImageIds = [];
    const newImageIds = [];
    for (const k of keys) {
      if (!(k in (body.values || {}))) continue;
      let v = body.values[k];
      if (typeof v === "string" && v.length > 3500000) return NextResponse.json({ error: "Image too large. Use an image under about 2.5MB." }, { status: 413 });
      if (IMAGE_KEYS.has(k)) {
        // Images (e.g. pastor photo) go to the images-only database when
        // configured; settings keep only "/api/images/<id>". Unchanged
        // references stay; cleared/replaced photos cascade-delete.
        const oldId = imageRefId(existingValues[k]);
        if (isDataUrl(v)) {
          const stored = await storeImage(v, k);
          if (stored) { v = stored.url; newImageIds.push(stored.id); }
          if (oldId && oldId !== imageRefId(v)) replacedImageIds.push(oldId);
        } else if (!v && oldId) {
          replacedImageIds.push(oldId);
        }
      }
      if (SETTINGS_KEYS.has(k)) set[`values.${k}`] = v;
    }
    if (!Object.keys(set).length) return NextResponse.json({ error: "Nothing to save." }, { status: 400 });
    set.updatedAt = new Date();
    try {
      await db.collection("settings").updateOne({ _id: "site" }, { $set: set }, { upsert: true });
    } catch (e) {
      if (newImageIds.length) await deleteImages(newImageIds);
      throw e;
    }
    if (replacedImageIds.length) await deleteImages(replacedImageIds);
    const title = SETTINGS_GROUPS.find(g => g.id === body.group)?.title || body.group;
    await logActivity(user, "settings_updated", `Website section edited: ${title}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message === "unauthorized" ? "Unauthorized" : e.message }, { status: e.message === "unauthorized" ? 401 : 500 });
  }
}
export async function DELETE(req) {
  // Reset a whole group back to default copy (deletes the stored overrides).
  try {
    const user = await requireAdmin();
    const db = await getDb();
    if (!db) return NextResponse.json({ error: "Database not connected." }, { status: 503 });
    const body = await req.json();
    const keys = groupKeys(body.group);
    if (!keys) return NextResponse.json({ error: "Unknown section." }, { status: 400 });
    const existingDoc = await db.collection("settings").findOne({ _id: "site" }, { projection: { values: 1 } });
    const imageIds = keys.filter(k => IMAGE_KEYS.has(k)).map(k => imageRefId(existingDoc?.values?.[k])).filter(Boolean);
    const unset = {};
    for (const k of keys) unset[`values.${k}`] = "";
    await db.collection("settings").updateOne({ _id: "site" }, { $unset: unset, $set: { updatedAt: new Date() } }, { upsert: true });
    if (imageIds.length) await deleteImages(imageIds);
    const title = SETTINGS_GROUPS.find(g => g.id === body.group)?.title || body.group;
    await logActivity(user, "settings_reset", `Website section reset to default: ${title}`);
    return NextResponse.json({ ok: true });
  } catch (e) {
    return NextResponse.json({ error: e.message === "unauthorized" ? "Unauthorized" : e.message }, { status: e.message === "unauthorized" ? 401 : 500 });
  }
}
