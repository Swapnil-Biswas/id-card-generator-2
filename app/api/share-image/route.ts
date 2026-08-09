import { NextRequest } from "next/server";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";

// In-memory store: token → { buffer, mimeType, expiresAt }
declare global {
  // eslint-disable-next-line no-var
  var __SHARE_IMAGE_STORE__: Map<string, { buffer: Buffer; mimeType: string; expiresAt: number }> | undefined;
}
if (!globalThis.__SHARE_IMAGE_STORE__) {
  globalThis.__SHARE_IMAGE_STORE__ = new Map();
}
const store = globalThis.__SHARE_IMAGE_STORE__!;

// Purge expired entries
function purgeExpired() {
  const now = Date.now();
  for (const [key, val] of store.entries()) {
    if (val.expiresAt < now) store.delete(key);
  }
}

export async function POST(request: NextRequest) {
  try {
    purgeExpired();
    const { image } = (await request.json()) as { image?: string };
    if (!image || !image.startsWith("data:image/")) {
      return Response.json({ error: "Invalid image data" }, { status: 400 });
    }

    const [header, base64Data] = image.split(",");
    const mimeType = header.match(/data:(image\/\w+);/)?.[1] ?? "image/png";
    const buffer = Buffer.from(base64Data, "base64");

    const token = randomUUID();
    // Keep for 10 minutes
    store.set(token, { buffer, mimeType, expiresAt: Date.now() + 10 * 60 * 1000 });

    const host = request.headers.get("host") ?? "id-card-generator-chi-ochre.vercel.app";
    const protocol = request.headers.get("x-forwarded-proto") ?? "https";
    const imageUrl = `${protocol}://${host}/api/share-image/${token}`;

    return Response.json({ ok: true, token, imageUrl });
  } catch {
    return Response.json({ error: "Upload failed" }, { status: 500 });
  }
}
