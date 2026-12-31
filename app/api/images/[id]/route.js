import { getImage, parseDataUrl } from "../../../../lib/imagesDb";
import { ObjectId } from "../../../../lib/db";

// Public: site images (flyers, pastor photo) are meant to be seen.
// Ids are immutable — replacing an image creates a new id — so cache hard.
export async function GET(req, { params }) {
  const { id } = await params;
  if (!ObjectId.isValid(id)) return new Response("Not found", { status: 404 });
  const doc = await getImage(id);
  if (!doc || !doc.dataUrl) return new Response("Not found", { status: 404 });
  const parsed = parseDataUrl(doc.dataUrl);
  if (!parsed) return new Response("Not found", { status: 404 });
  return new Response(parsed.buffer, {
    headers: {
      "Content-Type": doc.mime || parsed.mime,
      "Content-Length": String(parsed.buffer.length),
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
