import { NextRequest } from "next/server";

export const runtime = "nodejs";

declare global {
  // eslint-disable-next-line no-var
  var __SHARE_IMAGE_STORE__: Map<string, { buffer: Buffer; mimeType: string; expiresAt: number }> | undefined;
}

export async function GET(_request: NextRequest, { params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const store = globalThis.__SHARE_IMAGE_STORE__;
  const entry = store?.get(token);

  if (!entry) {
    return new Response("Image not found or expired", { status: 404 });
  }

  if (entry.expiresAt < Date.now()) {
    store?.delete(token);
    return new Response("Image expired", { status: 410 });
  }

  return new Response(new Uint8Array(entry.buffer), {
    headers: {
      "Content-Type": entry.mimeType,
      "Cache-Control": "public, max-age=600",
    },
  });
}
