import { CinemaNote, SignalNote } from "@/components/CinemaDiscovery";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { pageMetadata } from "@/lib/site";
import { GlossaryDiagrams } from "@/components/EditorialDiagrams";
import { GlossaryIllustrations } from "@/components/GlossaryIllustrations";
import Link from "next/link";
import { PeptideBackbone } from "@/components/HomeFigures";
import { TierBadge } from "@/components/TierBadge";

export const metadata = pageMetadata(
  "Illustrated glossary",
  "Explore illustrated definitions of peptide bonds, residues, termini, helices and sheets. Learn how to read sequence alignments and evidence tiers.",
  "/glossary",
);

const linkStyle = "text-nitrogen underline decoration-nitrogen/40 underline-offset-4 hover:decoration-nitrogen";
const termStyle = "scroll-mt-24 py-4";
const definitionStyle = "mt-1 text-base leading-relaxed text-ink-soft";

export default function GlossaryPage() {
  return (
    <article className="mx-auto w-full max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
      <EditorialJsonLd metadata={metadata} type="CollectionPage" />
      <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">Illustrated glossary</h1>
      <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
        Read a molecular diagram, follow a sequence, and understand the source labels on a compound record.
      </p>
      <nav aria-label="Glossary sections" className="mt-4 space-y-2 text-base">
        <ul className="flex flex-wrap gap-x-5">
          <li><a href="#molecular-terms" className={`inline-flex min-h-11 items-center ${linkStyle}`}>Molecular terms</a></li>
          <li><a href="#evidence-terms" className={`inline-flex min-h-11 items-center ${linkStyle}`}>Evidence terms</a></li>
        </ul>
        <ul className="flex gap-3 overflow-x-auto">
          {["#residue", "#peptide-bond", "#disulfide-bridge", "#polypeptide", "#termini", "#alpha-helix", "#beta-sheet", "#substitution", "#stereochemistry", "#cyclization", "#evidence-tier", "#preclinical", "#source-date"].map((href) => (
            <li key={href}>
              <a href={href} className={`inline-flex min-h-11 items-center ${linkStyle}`}>{href.slice(1)}</a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="molecular-terms" aria-labelledby="molecular-title" className="mt-8 scroll-mt-24 border-t border-rule pt-6">
        <h2 id="molecular-title" className="font-serif text-3xl text-ink">Molecular terms</h2>
        <div className="mt-4 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
          <dl className="divide-y divide-rule">
            <div id="residue" className={termStyle}>
              <dt className="font-serif text-xl text-ink">Residue</dt>
              <dd className={definitionStyle}>
                An amino acid unit within a chain. The drawing has three residues, each with a side chain marked R.
              </dd>
            </div>
            <div id="peptide-bond" className={termStyle}>
              <dt className="font-serif text-xl text-ink">Peptide bond</dt>
              <dd className={definitionStyle}>
                The bond from the carbonyl carbon of one residue to the nitrogen of the next. The two thick blue lines mark these bonds.
                <CinemaNote />
              </dd>
            </div>
            <div id="disulfide-bridge" className={termStyle}>
              <dt className="font-serif text-xl text-ink">Disulfide bridge</dt>
              <dd className={definitionStyle}>
                A covalent bond between the sulfur atoms of two cysteine side chains. It can join parts of one chain or two chains. The insulin figure on{" "}
                <Link href="/basics#disulfide-bridge" className={linkStyle}>basics</Link> shows the three bridges in mature human insulin.
                <SignalNote />
              </dd>
            </div>
            <div id="polypeptide" className={termStyle}>
              <dt className="font-serif text-xl text-ink">Polypeptide</dt>
              <dd className={definitionStyle}>
                A chain of amino acid residues linked by peptide bonds. A protein can contain several polypeptide chains.{" "}
                <Link href="/compounds/insulin" className={linkStyle}>Human insulin</Link> has two.
              </dd>
            </div>
          </dl>
          <PeptideBackbone />
        </div>
        <GlossaryIllustrations />
        <GlossaryDiagrams />
        <p className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          <a href="https://www.ncbi.nlm.nih.gov/books/NBK26830/" className={linkStyle}>Molecular Biology of the Cell on protein structure</a>
          <Link href="/story#milestone-1958" prefetch={false} className={`inline-flex min-h-11 items-center ${linkStyle}`}>
            Who determined the sequence of insulin?
          </Link>
          <a href="https://pdb101.rcsb.org/global-health/diabetes-mellitus/drugs/insulin/insulin" className={linkStyle}>RCSB PDB on human insulin</a>
        </p>
      </section>

      <section id="evidence-terms" aria-labelledby="evidence-title" className="mt-10 scroll-mt-24 border-t border-rule pt-6">
        <h2 id="evidence-title" className="font-serif text-3xl text-ink">Evidence terms</h2>
        <div className="mt-4 grid items-start gap-6 lg:grid-cols-2 lg:gap-10">
          <dl className="divide-y divide-rule">
            <div id="evidence-tier" className={termStyle}>
              <dt className="font-serif text-xl text-ink">Evidence tier</dt>
              <dd className={definitionStyle}>
                A label for the kind of source behind an individual claim. One compound can have claims from several tiers.
              </dd>
            </div>
            <div id="preclinical" className={termStyle}>
              <dt className="font-serif text-xl text-ink">Preclinical</dt>
              <dd className={definitionStyle}>
                Evidence from animal studies or experiments outside a living organism, such as studies in cultured cells.{" "}
                <Link href="/compounds/tb-500#tier-preclinical" className={linkStyle}>Read the TB-500 cell study</Link> or{" "}
                <Link href="/compounds/ipamorelin#tier-preclinical" className={linkStyle}>compare ipamorelin evidence tiers</Link>.
              </dd>
            </div>
            <div id="source-date" className={termStyle}>
              <dt className="font-serif text-xl text-ink">Source date</dt>
              <dd className={definitionStyle}>
                The date of the document behind a claim. Two documents in the same tier can have different dates.{" "}
                <Link href="/compounds/semaglutide#tier-clinical" className={linkStyle}>See the STEP 1 and SURPASS-2 citations</Link>.
              </dd>
            </div>
          </dl>
          <figure className="rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
            <figcaption className="font-serif text-xl text-ink">How a claim is labeled</figcaption>
            <div className="mt-4 grid grid-cols-2 gap-2 rounded-lg bg-nitrogen-wash p-4 text-sm">
              <p className="font-semibold text-ink">Evidence tier</p>
              <p className="font-semibold text-ink">Source date</p>
              <p><TierBadge tier="preclinical" /></p>
              <p className="text-ink-soft">2024 (example)</p>
            </div>
            <p className="mt-4 text-base leading-relaxed text-ink-soft">
              The badge names the kind of evidence. The date belongs to the source.
            </p>
            <Link href="/method#evidence-tiers" className={`mt-3 inline-block text-sm ${linkStyle}`}>See all six evidence tiers</Link>
          </figure>
        </div>
      </section>
    </article>
  );
}
