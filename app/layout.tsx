import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { profile } from "@/lib/content";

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

export const metadata: Metadata = {
  title: `${profile.name} — Social Media & Influencer Marketing Specialist`,
  description:
    "Minith Reddy — Social Media & Influencer Marketing Specialist. Creator sourcing, creator relations, campaign management, social media, Shopify e-commerce and sales.",
  openGraph: {
    title: `${profile.name} — Social Media & Influencer Marketing Specialist`,
    description: profile.statement,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0e0d0b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${archivo.variable} ${instrument.variable}`}>
      <body className="grain bg-ink text-bone">{children}</body>
    </html>
  );
}
