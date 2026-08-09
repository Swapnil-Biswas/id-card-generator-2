import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://id-card-generator-chi-ochre.vercel.app"),
  title: "HH Goa 2026 | ID Card & Profile Frame Generator",
  description: "Official Hacker House Goa 2026 profile frame & verified builder ID card generator with Web3 blockchain verification.",
  icons: {
    icon: [
      { url: "/icon.png", type: "image/png" },
      { url: "/favicon.ico", type: "image/x-icon" }
    ],
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    title: "HH Goa 2026 | ID Card & Profile Frame Generator",
    description: "Generate your official Hacker House Goa 2026 builder ID card & profile frame. Web3 verified.",
    images: [{ url: "/og-preview.png", width: 1200, height: 630, alt: "HH Goa 2026 ID Card Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "HH Goa 2026 | ID Card & Profile Frame Generator",
    description: "Generate your official Hacker House Goa 2026 builder ID card & profile frame. Web3 verified.",
    images: ["/og-preview.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/icon.png" type="image/png" sizes="any" />
        <link rel="shortcut icon" href="/icon.png" />
        <link rel="apple-touch-icon" href="/icon.png" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Archivo+Black&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=Space+Mono:ital,wght@0,400;0,700;1,400&family=Syne:wght@700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased selection:bg-[#f4c93b] selection:text-[#062c1b]">
        {children}
      </body>
    </html>
  );
}
