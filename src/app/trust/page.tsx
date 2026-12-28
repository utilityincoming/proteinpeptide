import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { editorial } from "@/lib/editorial";
import { compounds } from "@/lib/catalog";
import { passageReport, reminderDays } from "@/lib/passage-review";
import { methodology } from "@/lib/methodology";
import { pageMetadata } from "@/lib/site";
import { EvidenceTierSpectrum } from "@/components/EditorialDiagrams";
import Link from "next/link";

export const metadata = pageMetadata(
  "Editorial standards and trust",
  "How Protein Peptide decides what goes on a page: reference and education only, provenance kept separate from freshness, and unchecked citations withheld.",
  "/trust",
);

const linkStyle =
  "text-nitrogen underline decoration-nitrogen/40 underline-offset-4 hover:decoration-nitrogen";

const principles = [
  {
    id: "scope",
    title: "Reference and education, not medical advice",
    body: "The catalog records what proteins and peptides are and what their cited sources say. It does not give dosing, recommend products, or offer medical advice. Catalog labels describe how entries are filed. Dated product citations document specific regulatory decisions where available. Research-use-only entries have a separate listing.",
  },
  {
    id: "provenance",
    title: "Provenance and freshness are kept apart",
    body: "Cited entries list an evidence tier and a date label. A Clinical entry from 2019 appears before a Community entry from 2024 because records follow the catalog tier order.",
  },
  {
    id: "placeholders",
    title: "Unverified citations are withheld until checked",
    body: "Peptide and protein science moves quickly, and some citations take time to confirm. Until a citation has been checked against its original document, the catalog marks the claim as a placeholder and withholds it from the public record. The claim appears once its wording has been confirmed against the source.",
  },
  {
    id: "stubs",
    title: "A record with no sourced claim stays a stub",
    body: "A compound is a stub until at least one claim names a source. A stub identifies the compound and states that no cited claims are available.",
  },
  {
    id: "sources",
    title: "Sources are named and linked",
    body: "Every cited claim names its source, with a link where one is available, so a reader can go to the original record rather than take the page's word for it. Registry entries cite sources such as UniProtKB and PubChem. Clinical entries cite and summarize regulatory labels or primary research.",
  },
  {
    id: "corrections",
    title: "Corrections policy",
    body: "A correction starts with the claim link, the disputed wording and the source passage or updated decision. Use Copy citation on a record to capture the link. Editors check the document version and scope, withhold unsupported wording and check related summaries and comparisons. Material corrections belong in the publication history with the date, affected record, change and supporting source. A link check alone never advances a scientific review date.",
  },
] as const;

export default function TrustPage() {
  const report = passageReport(compounds, new Date().toISOString().slice(0, 10));
  return (
    <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
      <EditorialJsonLd metadata={metadata} type="WebPage" />
      <h1 className="mt-2 font-serif text-4xl leading-tight text-ink">
        Editorial standards and trust
      </h1>
      <p className="mt-6 text-[1.075rem] leading-relaxed text-ink-soft">
        These standards explain how the catalog labels cited evidence, handles unverified citations, and presents records without cited claims.
      </p>

      <section id="passage-checks" className="mt-8 scroll-mt-24 rounded-xl border border-rule bg-paper-raised p-5">
        <h2 className="font-serif text-2xl">What a passage check means</h2>
        <p className="mt-3">
          <strong>{report.checked} of {report.total} cited claims</strong> have a recorded passage check in this edition.
          {report.checked > 0 && <> Check dates range from {report.oldest} to {report.latest}.</>}
        </p>
        <p className="mt-3">
          A check compares the wording of a claim with the cited passage. It can cover a study abstract,
          a registry entry or one section of a product label. Open the claim to see its source and scope.
        </p>
        <p className="mt-3">
          <Link href="/brand" className={linkStyle}>Protein Peptide</Link> publishes this educational catalog. {!editorial.reviewedBy && "No individual medical reviewer is credited."}
          A check date does not establish clinical consensus, safety or suitability for an individual.
        </p>
        <p className="mt-3">
          The weekly maintenance report flags passages after {reminderDays} days for another look.
          A reminder leaves the original check date intact. For current product information,
          <Link className={linkStyle} href="/regulatory"> consult the regulatory sources</Link>.
        </p>
      </section>

      <EvidenceTierSpectrum />
      <ol className="mt-10 space-y-8">
        {principles.map((principle) => (
          <li key={principle.id} id={principle.id} className="scroll-mt-24 border-t border-rule pt-6">
            <h2 className="font-serif text-2xl text-ink">{principle.title}</h2>
            <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
              {principle.body}
            </p>
          </li>
        ))}
      </ol>

      <section id="contributors" className="mt-10 scroll-mt-24 border-t border-rule pt-6">
        <h2 className="font-serif text-2xl">Editorial credits</h2>
        <h3 className="mt-4 font-semibold">Protein Peptide · Publisher</h3>
        <p className="mt-2">Protein Peptide maintains the catalog, links findings to source passages and publishes corrections.
          The investigators named in a paper receive credit for the original research. Their citation does not imply review of this site.</p>
        {Object.entries(editorial).map(([role, person]) => person && (
          <article key={role} className="mt-4">
            <h3 className="font-semibold">{person.name} · {role === "author" ? "Author" : "Medical reviewer"}</h3>
            {person.url && <a className={linkStyle} href={person.url}>Contributor profile →</a>}
          </article>
        ))}
      </section>

      <section id="publication-history" className="mt-10 scroll-mt-24 border-t border-rule pt-6">
        <h2 className="font-serif text-2xl">Publication history</h2>
        <p className="mt-2 text-sm text-muted">Selected catalog changes by edition date. Individual records list their own review dates.</p>
        <ul className="mt-4 space-y-3">
          <li>2026-12-23 · Added U.S. label or FDA citations to 26 records. Every approved or discontinued record
            now links to a document in the <Link className={linkStyle} href="/regulatory">regulatory explorer</Link>.</li>
          <li>2026-12-23 · Rebuilt the comparison table and added evidence downloads to every record. Records and guides now list their
            dates and <Link className={linkStyle} href="/method#version">method version</Link>. No cited claim changed.</li>
          <li>2026-12-16 · Added the afamelanotide trials, RECONNECT and <Link className={linkStyle} href="/trials/prisms">PRISMS</Link>. The PRISMS chart links to the prescribing information that confirms the relapse counts.</li>
          <li>2026-12-16 · Added CHAMPION, the glucagon crossover trial and both <Link className={linkStyle} href="/trials/linaclotide">linaclotide trials</Link> with links to their separate results.</li>
          <li>2026-12-16 · Added pooled tesamorelin data and trial results for ipamorelin and <Link className={linkStyle} href="/trials/desmopressin">desmopressin</Link>. The desmopressin chart links to the table with both groups’ results.</li>
          <li>2026-12-16 · Added the 4B and BEGIN VICTOZA ADD-ON comparisons. The <Link className={linkStyle} href="/trials/etelcalcetide">etelcalcetide report</Link> shows each trial alongside its own placebo group.</li>
          <li>2026-12-16 · Added the EGF foot ulcer trial, CHOIR and <Link className={linkStyle} href="/trials/tests">TESTS</Link>. The TESTS citation now gives the BMJ’s corrected estimate for 28-day mortality.</li>
          <li>2026-12-16 · Added phase 2 <Link className={linkStyle} href="/clinical-research?endpoint=weight">weight change charts</Link> for cagrilintide, mazdutide and survodutide. The mazdutide chart shows weight gain and loss on opposite sides of zero.</li>
          <li>2026-12-16 · Added eight trial charts, including <Link className={linkStyle} href="/trials/poems-s0230">POEMS/S0230</Link> and <Link className={linkStyle} href="/trials/treat">TREAT</Link>. The PROOF and TREAT charts show percentages calculated from published counts.</li>
          <li>2026-12-16 · Added <Link className={linkStyle} href="/trials/surmount-5">SURMOUNT-5</Link> to
            the semaglutide and tirzepatide records. The <Link className={linkStyle} href="/clinical-research">clinical directory</Link> now
            links each chart to a trial record and distinguishes trial duration from median follow-up.</li>
          <li>2026-12-14 · The catalog completed passage checks for the remaining PubChem claims and clarified that
            the <Link className={linkStyle} href="/compounds/calcitonin#claim-calcitonin-pubchem">calcitonin record</Link> cites
            <a className={linkStyle} href="https://pubchem.ncbi.nlm.nih.gov/compound/16220016"> salmon calcitonin</a>.</li>
          <li>2026-12-13 · Comparison pages began tracking article edits separately from scientific reviews.</li>
          <li>2026-12-13 · The catalog added evidence guides, completed ten evidence summaries and introduced automated citation integrity checks.</li>
        </ul>
      </section>

      <section className="mt-10 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
        <h2 className="font-serif text-2xl text-ink">The standard behind the tiers</h2>
        <p className="mt-2 text-[1.05rem] leading-relaxed text-ink-soft">
          Evidence tiers follow{" "}
          <Link href="/method#evidence-tiers" className={linkStyle}>
            Evidence Tier Schema {methodology.tierSchema}
          </Link>
          . For how each tier is applied to a specific claim, see{" "}
          <Link href="/method" className={linkStyle}>
            how we cite claims
          </Link>
          . For the terms used on a record, see the{" "}
          <Link href="/glossary" className={linkStyle}>
            illustrated glossary
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
