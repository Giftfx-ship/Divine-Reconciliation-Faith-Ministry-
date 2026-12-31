import { MongoClient, ObjectId } from "mongodb";

// Images-only database (second free Atlas M0) so flyers/photos do not eat the
// main database's 512MB. Configured via env:
//   MONGODB_IMAGES_URI  - connection string for the images cluster
//   MONGODB_IMAGES_DB   - database name (default "drfm_images")
// When MONGODB_IMAGES_URI is not set, everything falls back to the old
// behaviour (images stored inline as data URLs in the main database), so the
// site keeps working before the env vars are configured.
//
// Main-DB docs then hold only a reference: image = "/api/images/<id>",
// imageId = "<id>", imageSize = bytes. Existing inline data-URL images keep
// displaying as before; only new/replaced uploads go to the images DB.

let clientPromise;

export function imagesDbConfigured() {
  return !!process.env.MONGODB_IMAGES_URI;
}

export async function getImagesDb() {
  if (!process.env.MONGODB_IMAGES_URI) return null;
  try {
    if (!clientPromise) {
      const c = new MongoClient(process.env.MONGODB_IMAGES_URI, { serverSelectionTimeoutMS: 4000 });
      clientPromise = c.connect();
    }
    const client = await clientPromise;
    return client.db(process.env.MONGODB_IMAGES_DB || "drfm_images");
  } catch (e) {
    clientPromise = null;
    console.error("Images MongoDB unavailable", e.message);
    return null;
  }
}

export function isDataUrl(v) {
  return typeof v === "string" && v.startsWith("data:image/");
}

// Extract the image id from a stored reference ("/api/images/<id>"), else null.
export function imageRefId(v) {
  if (typeof v !== "string") return null;
  const m = v.match(/^\/api\/images\/([a-f0-9]{24})$/i);
  return m ? m[1] : null;
}

export function parseDataUrl(dataUrl) {
  const m = String(dataUrl || "").match(/^data:([^;,]+)(;base64)?,([\s\S]*)$/);
  if (!m) return null;
  const mime = m[1] || "application/octet-stream";
  const buffer = m[2] ? Buffer.from(m[3], "base64") : Buffer.from(decodeURIComponent(m[3]), "utf8");
  return { mime, buffer, size: buffer.length };
}

// Store a data-URL image in the images DB. Returns {id,url,size} or null when
// the images DB is not configured (caller then stores inline as before).
// Throws when configured but unreachable, so a save never silently bloats the
// main database.
export async function storeImage(dataUrl, refType = "content") {
  if (!imagesDbConfigured()) return null;
  const parsed = parseDataUrl(dataUrl);
  if (!parsed) throw new Error("That image could not be read. Try a JPG or PNG under 2.5MB.");
  const db = await getImagesDb();
  if (!db) throw new Error("Images database is not reachable right now. Try again in a moment.");
  const doc = { dataUrl, mime: parsed.mime, size: parsed.size, refType, createdAt: new Date() };
  const res = await db.collection("images").insertOne(doc);
  const id = String(res.insertedId);
  return { id, url: `/api/images/${id}`, size: parsed.size };
}

export async function getImage(id) {
  if (!ObjectId.isValid(id)) return null;
  const db = await getImagesDb();
  if (!db) return null;
  try {
    return await db.collection("images").findOne({ _id: new ObjectId(id) });
  } catch {
    return null;
  }
}

// Best-effort cascade delete; never blocks the main operation.
export async function deleteImages(ids) {
  const valid = [...new Set((ids || []).filter(x => x && ObjectId.isValid(x)))].map(x => new ObjectId(x));
  if (!valid.length || !imagesDbConfigured()) return 0;
  try {
    const db = await getImagesDb();
    if (!db) return 0;
    const res = await db.collection("images").deleteMany({ _id: { $in: valid } });
    return res.deletedCount || 0;
  } catch {
    return 0;
  }
}

export async function imagesStorageStats() {
  if (!imagesDbConfigured()) return null;
  const db = await getImagesDb();
  if (!db) return { configured: true, unavailable: true, limitBytes: 512 * 1024 * 1024 };
  try {
    const s = await db.stats();
    let imageBytes = 0, imageCount = 0;
    try {
      const agg = await db.collection("images").aggregate([
        { $group: { _id: null, bytes: { $sum: "$size" }, count: { $sum: 1 } } },
      ]).toArray();
      if (agg[0]) { imageBytes = agg[0].bytes || 0; imageCount = agg[0].count || 0; }
    } catch {}
    return {
      configured: true,
      dataSize: s.dataSize || 0,
      storageSize: s.storageSize || 0,
      indexSize: s.indexSize || 0,
      totalSize: (s.storageSize || 0) + (s.indexSize || 0),
      objects: s.objects || 0,
      imageBytes,
      imageCount,
      limitBytes: 512 * 1024 * 1024,
    };
  } catch {
    return { configured: true, unavailable: true, limitBytes: 512 * 1024 * 1024 };
  }
}
