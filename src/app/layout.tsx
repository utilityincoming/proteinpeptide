import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { ResearchAnalytics } from "@/components/ResearchAnalytics";
import { Analytics } from "@vercel/analytics/next";
import { ComparisonProvider } from "@/components/ComparisonState";
import { compounds } from "@/lib/catalog";
import { Mark } from "@/components/Mark";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { SITE_URL } from "@/lib/site";
import { siteJsonLd } from "@/lib/structured-data";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  weight: "400",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f8fc" },
    { media: "(prefers-color-scheme: dark)", color: "#111a29" },
  ],
};

const description =
  "Protein and peptide identities, evidence tiers, and source dates. Research-use-only entries are listed separately.";

export const metadata: Metadata = {
  title: {
    default: "Protein Peptide",
    template: "%s · Protein Peptide",
  },
  description,
  metadataBase: new URL(SITE_URL),
  openGraph: {
    title: "Protein Peptide",
    description,
    siteName: "Protein Peptide",
    type: "website",
  },
};

const compoundSlugs = compounds.map(({ slug }) => slug);

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
        />
        <ComparisonProvider slugs={compoundSlugs}>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
          >
            Skip to content
          </a>
          <header id="site-header" className="sticky top-0 z-20 border-b border-rule bg-paper/95 backdrop-blur-sm">
            <div data-nosnippet="" className="mx-auto w-full max-w-5xl px-4 sm:flex sm:min-h-16 sm:items-center sm:justify-between sm:gap-4 sm:px-8">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center gap-2 font-serif text-lg tracking-tight whitespace-nowrap text-ink sm:gap-2.5 sm:text-xl"
              >
                <Mark className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
                Protein Peptide
              </Link>
              <SiteNav />
            </div>
          </header>
          <main id="content" tabIndex={-1} className="scroll-mt-24">{children}</main>
          <SiteFooter />
        </ComparisonProvider>
        <Analytics />
        <ResearchAnalytics />
      </body>
    </html>
  );
}
