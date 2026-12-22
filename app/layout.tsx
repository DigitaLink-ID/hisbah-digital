import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const geist = localFont({ src: "./fonts/GeistVF.woff", variable: "--font-geist-sans", weight: "100 900", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `Supply Chain Tracking System · ${SITE_NAME}`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  authors: [{ name: "Irwan Kurniadi" }, { name: "DigitaLink", url: "https://digitalink.id" }],
  creator: "DigitaLink",
  keywords: [
    "hisbah digital", "pelacakan rantai pasok", "supply chain tracking", "susu sekolah", "makan bergizi gratis", "MBG",
    "pengawasan pangan", "QR code", "al-Mawardi", "Ibnu Rusyd", "ekonomi syariah",
  ],
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: SITE_NAME,
    title: `Supply Chain Tracking System · ${SITE_NAME}`,
    description: SITE_DESCRIPTION,
    url: "/",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#0111BC" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className={`${geist.variable} font-sans`}>{children}</body>
    </html>
  );
}
