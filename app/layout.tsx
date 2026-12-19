import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile, SITE_URL } from "@/lib/content";

// Self-hosted variable fonts (no runtime requests to Google, no layout shift).
// Archivo carries weight + width axes — the condensed display cut comes from "wdth".
const archivo = localFont({
  src: [{ path: "./fonts/Archivo-Variable.woff2", weight: "100 900", style: "normal" }],
  variable: "--font-archivo",
  display: "swap",
  declarations: [{ prop: "font-stretch", value: "62% 125%" }],
});

const instrument = localFont({
  src: [
    { path: "./fonts/InstrumentSerif-Regular.woff2", weight: "400", style: "normal" },
    { path: "./fonts/InstrumentSerif-Italic.woff2", weight: "400", style: "italic" },
  ],
  variable: "--font-instrument",
  display: "swap",
});

const pageTitle = `${profile.name} — Influencer Marketing Executive, South India`;
const pageDescription =
  "Minith Reddy is an Influencer Marketing Executive in South India building regional creator campaigns across Telugu, Tamil, Kannada, Hindi & English with an active 1,000+ creator network.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: SITE_URL,
    siteName: `${profile.name} — Portfolio`,
    type: "website",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} — Influencer Marketing Executive, South India`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
    images: ["/og-image.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
  width: "device-width",
  initialScale: 1,
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: "Influencer Marketing Executive",
  description: pageDescription,
  url: SITE_URL,
  image: `${SITE_URL}/og-image.png`,
  email: `mailto:${profile.email}`,
  telephone: profile.phone,
  sameAs: [profile.linkedin, profile.instagram].filter(Boolean),
  knowsLanguage: profile.languages.map((l) => l.name),
  areaServed: "South India",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable}`}>
      <body className="grain bg-ink text-bone">
        <a
          href="#main-content"
          className="sr-only fixed left-4 top-4 z-[100] rounded-full bg-flare px-5 py-2.5 text-sm font-semibold text-ink focus:not-sr-only focus:outline-none focus-visible:ring-2 focus-visible:ring-bone"
        >
          Skip to content
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
      </body>
    </html>
  );
}
