import { NextResponse } from "next/server";
import { getDb, logActivity, ObjectId } from "../../../lib/db";
import { currentAdmin } from "../../../lib/auth";

const TOPICS = ["General enquiry", "Prayer request", "Visit", "Programs", "Sunday School", "Other"];
const attempts = new Map(); // ip -> {n, until}
const clean = (v, max) => String(v ?? "").trim().slice(0, max);
const validId = id => typeof id === "string" && /^[a-f0-9]{24}$/i.test(id);

export async function POST(req) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const now = Date.now();
  const rec = attempts.get(ip) || { n: 0, until: 0 };
  if (rec.until > now) return NextResponse.json({ error: "Too many enquiries sent. Please wait a few minutes and try again, or visit us in person." }, { status: 429 });

  let body;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Please fill in the form and try again." }, { status: 400 }); }

  // Honeypot: bots fill the hidden field — pretend success, store nothing.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 100);
  const contact = clean(body.contact, 120);
  const topic = TOPICS.includes(body.topic) ? body.topic : "General enquiry";
  const message = clean(body.message, 3000);

  if (name.length < 2) return NextResponse.json({ error: "Please enter your name." }, { status: 400 });
  if (!contact) return NextResponse.json({ error: "Please enter an email address or phone number so the church can reply." }, { status: 400 });
  if (contact.includes("@")) {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(contact)) return NextResponse.json({ error: "That email address does not look complete — please check it." }, { status: 400 });
  } else if (contact.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ error: "That phone number looks too short — please check it." }, { status: 400 });
  }
  if (message.length < 3) return NextResponse.json({ error: "Please write your message." }, { status: 400 });

  const db = await getDb();
  if (!db) return NextResponse.json({ error: "Enquiries cannot be received right now. Please try again later, or visit us in person at No 9 Umusedeli, Kwale, Delta State." }, { status: 503 });

  try {
    await db.collection("enquiries").insertOne({ name, contact, topic, message, status: "new", createdAt: new Date() });
  } catch {
    return NextResponse.json({ error: "Your enquiry could not be saved. Please try again, or visit us in person at No 9 Umusedeli, Kwale, Delta State." }, { status: 503 });
  }
  rec.n++;
  if (rec.n >= 5) { rec.until = now + 15 * 60 * 1000; rec.n = 0; }
  attempts.set(ip, rec);
  return NextResponse.json({ ok: true });
}

export async function GET() {
  const user = await currentAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await getDb();
  if (!db) return NextResponse.json({ enquiries: [], unread: 0, db: false });
  const rows = await db.collection("enquiries").find({}).sort({ createdAt: -1 }).limit(500).toArray();
  const enquiries = rows.map(r => ({ ...r, _id: String(r._id) }));
  return NextResponse.json({ enquiries, unread: enquiries.filter(e => e.status !== "read").length, db: true });
}

export async function PATCH(req) {
  const user = await currentAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await getDb();
  if (!db) return NextResponse.json({ error: "Database not connected." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  if (!validId(body.id)) return NextResponse.json({ error: "Unknown enquiry." }, { status: 400 });
  const status = body.status === "read" ? "read" : "new";
  await db.collection("enquiries").updateOne({ _id: new ObjectId(body.id) }, { $set: { status, updatedAt: new Date() } });
  return NextResponse.json({ ok: true, status });
}

export async function DELETE(req) {
  const user = await currentAdmin();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const db = await getDb();
  if (!db) return NextResponse.json({ error: "Database not connected." }, { status: 503 });
  const body = await req.json().catch(() => ({}));
  const ids = (Array.isArray(body.ids) ? body.ids : [body.id]).filter(validId);
  if (!ids.length) return NextResponse.json({ error: "Nothing selected to delete." }, { status: 400 });
  const res = await db.collection("enquiries").deleteMany({ _id: { $in: ids.map(id => new ObjectId(id)) } });
  await logActivity(user, "enquiries_deleted", `${res.deletedCount} enquiry(ies) deleted from inbox`);
  return NextResponse.json({ ok: true, deleted: res.deletedCount });
}
