import "./globals.css";
import type { Metadata, Viewport } from "next";
import { Anuphan, Caveat, Geist, Geist_Mono } from "next/font/google";
import { site } from "@/content/site";
import { getJournalWeeks } from "@/lib/journal";
import { weekColour } from "@/content/week-colours";
import { SiteHeader } from "@/components/site/header";
import { SiteFooter } from "@/components/site/footer";
import { PageMotion } from "@/components/motion/page-motion";
import { Cursor } from "@/components/motion/cursor";
import { PhotoViewer } from "@/components/chapter/photo-viewer";

// Fonts are downloaded at build time and served from this site (no request to Google at runtime).
const sans = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
// Thai text only: fetched by the browser only when a page contains Thai characters.
// Handwriting for the captions on printed photos.
const hand = Caveat({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-hand", display: "swap" });
const thai = Anuphan({ subsets: ["thai"], variable: "--font-thai", display: "swap", preload: false });

const siteTitle = `${site.courseCode} Viewbook · ${site.courseName}`;
const description =
  site.tagline ||
  `${site.courseCode} ${site.courseName}, KMUTT Computer Engineering, week by week: what each of the 15 weeks taught, the two team projects, and what ${site.groupName} made of it.`;

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: { default: siteTitle, template: `%s · ${site.courseCode} Viewbook` },
  description,
  // The preview picture is app/opengraph-image.jpg (Next.js adds it to every page).
  openGraph: { title: siteTitle, description, url: "/", siteName: siteTitle, type: "website" },
  twitter: { card: "summary_large_image", title: siteTitle, description },
};

export const viewport: Viewport = {
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const weeks = getJournalWeeks().map((w) => ({
    n: w.id,
    slug: w.slug,
    title: w.heading,
    date: w.dateLabel ?? "",
    colour: weekColour(w.id),
    photo: w.photos[0]?.src,
    upcoming: w.upcoming,
  }));

  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${hand.variable} ${thai.variable}`}>
      <body>
        <a href="#main" className="skip">
          Skip to content
        </a>
        <SiteHeader weeks={weeks} />
        <main id="main">{children}</main>
        <SiteFooter weeks={weeks} />
        <PageMotion />
        <PhotoViewer />
        <Cursor />
      </body>
    </html>
  );
}
