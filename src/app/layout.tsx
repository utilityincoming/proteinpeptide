import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Link from "next/link";
import { ResearchAnalytics } from "@/components/ResearchAnalytics";
import { Analytics } from "@vercel/analytics/next";
import { ComparisonProvider, ComparisonTray } from "@/components/ComparisonState";
import { Mark } from "@/components/Mark";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { titleSuffix, SITE_URL } from "@/lib/site";
import { siteJsonLd } from "@/lib/structured-data";
import "./globals.css";

// Google Fonts WOFF2 subsets. Keep extended glyphs available on demand.
const sans = localFont({
  src: "./fonts/source-sans-3-latin.woff2",
  weight: "200 900",
  variable: "--source-sans",
  adjustFontFallback: false,
});
const sansExtended = localFont({
  src: "./fonts/source-sans-3-latin-ext.woff2",
  weight: "200 900",
  variable: "--source-sans-ext",
  preload: false,
  // Limit fallback probes to the extended font’s character blocks.
  declarations: [{
    prop: "unicode-range",
    value: "U+0100-036F, U+1D00-1EFF, U+2020, U+20A0-20BF, U+2113, U+2C60-2C7F, U+A720-A7FF",
  }],
});
const serif = localFont({
  src: "./fonts/source-serif-4-latin.woff2",
  weight: "400",
  variable: "--source-serif",
  adjustFontFallback: false,
});
const serifExtended = localFont({
  src: "./fonts/source-serif-4-latin-ext.woff2",
  weight: "400",
  variable: "--source-serif-ext",
  adjustFontFallback: "Times New Roman",
  preload: false,
  // Limit fallback probes to the extended font’s character blocks.
  declarations: [{
    prop: "unicode-range",
    value: "U+0100-036F, U+1D00-1EFF, U+2020, U+20A0-20BF, U+2113, U+2C60-2C7F, U+A720-A7FF",
  }],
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
    template: `%s${titleSuffix}`,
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en" className={`${sans.variable} ${sansExtended.variable} ${serif.variable} ${serifExtended.variable}`}>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html:
              "try{const theme=localStorage.getItem('pp-theme');if(theme==='dark'||theme==='light')document.documentElement.dataset.theme=theme}catch{}",
          }}
        />
      </head>
      <body className="min-h-screen font-sans lining-nums tabular-nums bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd()) }}
        />
        <ComparisonProvider>
          <a
            href="#content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
          >
            Skip to content
          </a>
          <header id="site-header" className="sticky top-0 z-40 border-b border-rule bg-paper-raised">
            <div data-nosnippet="" className="mx-auto flex min-h-16 w-full max-w-5xl items-center justify-between gap-1 px-4 sm:gap-6 sm:px-8 lg:min-h-[74px]">
              <Link prefetch={false}
                href="/"
                className="inline-flex min-h-11 items-center gap-2 font-serif text-lg tracking-tight whitespace-nowrap text-ink sm:gap-2.5 sm:text-2xl"
              >
                <Mark className="size-7 shrink-0" />
                Protein Peptide
              </Link>
              <SiteNav />
            </div>
          </header>
          <main id="content" tabIndex={-1} className="scroll-mt-24">{children}<ComparisonTray /></main>
          <SiteFooter />
        </ComparisonProvider>
        {process.env.VERCEL && <><Analytics /><ResearchAnalytics /></>}
      </body>
    </html>
  );
}
