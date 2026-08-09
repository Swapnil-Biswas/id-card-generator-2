import { NextRequest } from "next/server";

export const runtime = "nodejs";

// This page is a minimal redirect wrapper that carries Twitter Card OG meta tags
// so that when Twitter scrapes this URL it picks up the card image.
// After a short delay it redirects the user to the Vercel home.
export async function GET(request: NextRequest) {
  const imageUrl = request.nextUrl.searchParams.get("img") ?? "";
  const title = "Hacker House Goa 2026 Builder ID Card";
  const desc = "Official Verified Builder ID Card · HH Goa 2026 · Built for Builders";
  const home = "https://id-card-generator-chi-ochre.vercel.app";

  const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <title>${title}</title>
  <meta name="description" content="${desc}" />
  <meta property="og:title" content="${title}" />
  <meta property="og:description" content="${desc}" />
  <meta property="og:image" content="${imageUrl}" />
  <meta property="og:image:width" content="420" />
  <meta property="og:image:height" content="720" />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content="${title}" />
  <meta name="twitter:description" content="${desc}" />
  <meta name="twitter:image" content="${imageUrl}" />
  <meta http-equiv="refresh" content="0;url=${home}" />
</head>
<body>
  <p>Redirecting…</p>
</body>
</html>`;

  return new Response(html, {
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "public, max-age=600",
    },
  });
}
