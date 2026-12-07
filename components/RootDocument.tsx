import type { Metadata } from "next";

import "@/app/globals.css";
import { SITE_URL, type Lang } from "@/lib/site";

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: { icon: "/assets/favicon.png" },
};

const FONTS_URL: Record<Lang, string> = {
  en: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Schibsted+Grotesk:wght@500;600;700&display=swap",
  th: "https://fonts.googleapis.com/css2?family=Hanken+Grotesk:wght@400;500;600&family=Schibsted+Grotesk:wght@500;600;700&family=IBM+Plex+Sans+Thai:wght@400;500;600&display=swap",
};

// Fonts are loaded from Google (not self-hosted) because the privacy policy says so.
export default function RootDocument({ lang, children }: { lang: Lang; children: React.ReactNode }) {
  return (
    <html lang={lang}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link rel="stylesheet" href={FONTS_URL[lang]} />
      </head>
      <body>{children}</body>
    </html>
  );
}
