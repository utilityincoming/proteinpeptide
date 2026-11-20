import type { Metadata } from "next";
import { Source_Sans_3, Source_Serif_4 } from "next/font/google";
import Link from "next/link";
import { Analytics } from "@vercel/analytics/next";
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

export const metadata: Metadata = {
  title: {
    default: "Protein Peptide",
    template: "%s · Protein Peptide",
  },
  description:
    "Evidence-tiered reference for peptides and the bioactive proteins recorded with them. Every factual claim carries a provenance tier and a cited source.",
  metadataBase: new URL("https://proteinpeptide.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${sans.variable} ${serif.variable}`}>
      <body className="min-h-screen bg-stone-50 text-stone-900 antialiased">
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-10 focus:bg-stone-950 focus:px-3 focus:py-2 focus:text-sm focus:text-stone-50"
        >
          Skip to content
        </a>
        <header className="border-b border-stone-300">
          <div className="mx-auto flex w-full max-w-3xl items-baseline justify-between gap-4 px-5 py-4 sm:px-8">
            <Link href="/" className="font-serif text-lg text-stone-950">
              Protein Peptide
            </Link>
            <p className="font-sans text-xs tracking-wide text-stone-500 uppercase">
              Claim-level provenance
            </p>
          </div>
        </header>
        <main id="content">{children}</main>
        <footer className="border-t border-stone-300">
          <div className="mx-auto w-full max-w-3xl px-5 py-6 font-sans text-xs leading-relaxed text-stone-500 sm:px-8">
            Tiers, strongest provenance first: reference, clinical, preclinical,
            third party, vendor reported, community. Source date is recorded
            separately and does not change the tier. This site does not give
            dosing or medical advice.
          </div>
        </footer>
        <Analytics />
      </body>
    </html>
  );
}
