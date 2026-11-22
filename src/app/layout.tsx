import type { Metadata, Viewport } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
import { Mark } from "@/components/Mark";
import "./globals.css";

const sans = Source_Sans_3({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const serif = Source_Serif_4({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#f4f0e8",
};

export const metadata: Metadata = {
  title: {
    default: "Protein Peptide",
    template: "%s · Protein Peptide",
  },
  description:
    "A reference that records peptides and the bioactive proteins beside them claim by claim. Each claim carries a provenance tier and the date of its source.",
  metadataBase: new URL("https://proteinpeptide.com"),
  openGraph: {
    title: "Protein Peptide",
    description:
      "Peptides and the bioactive proteins beside them, claim by claim. Provenance and source date stay separate.",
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
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-ink focus:px-3 focus:py-2 focus:text-sm focus:text-paper"
        >
          Skip to content
        </a>
        <header className="sticky top-0 z-20 border-b border-rule bg-paper/95 backdrop-blur-sm">
          <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 px-4 py-2 sm:gap-4 sm:px-8 sm:py-3.5">
            <Link
              href="/"
              className="flex min-w-0 items-center gap-2 font-serif text-[1.05rem] tracking-tight whitespace-nowrap text-ink sm:gap-2.5 sm:text-lg"
            >
              <Mark className="h-6 w-6 shrink-0 sm:h-7 sm:w-7" />
              Protein Peptide
            </Link>
            <nav className="flex shrink-0 items-center">
              <Link
                href="/story"
                className="px-2 py-2.5 font-sans text-[0.68rem] tracking-[0.08em] whitespace-nowrap text-muted uppercase hover:text-ink sm:px-3 sm:text-[0.7rem] sm:tracking-[0.14em]"
              >
                <span className="sm:hidden">Story</span>
                <span className="hidden sm:inline">The story</span>
              </Link>
              <Link
                href="/method"
                className="px-2 py-2.5 font-sans text-[0.68rem] tracking-[0.08em] whitespace-nowrap text-muted uppercase hover:text-ink sm:px-3 sm:text-[0.7rem] sm:tracking-[0.14em]"
              >
                <span className="sm:hidden">Method</span>
                <span className="hidden sm:inline">How to read</span>
              </Link>
              <p className="hidden pl-3 font-sans text-[0.7rem] tracking-[0.16em] whitespace-nowrap text-muted uppercase sm:block">
                proteinpeptide.com
              </p>
            </nav>
          </div>
        </header>
        <main id="content">{children}</main>
        <footer className="border-t border-rule">
          <div className="mx-auto flex w-full max-w-5xl items-start gap-3 px-5 py-6 font-sans text-xs leading-relaxed text-muted sm:px-8">
            <Mark className="mt-0.5 h-5 w-5 shrink-0 text-ink" />
            <p>
              Provenance runs reference, clinical, preclinical, third party,
              vendor reported, community. The source date is a separate mark and
              does not change the tier. This record describes what a source says.
              It does not set a dose or give medical advice.
            </p>
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
