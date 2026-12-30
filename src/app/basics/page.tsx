import { pageMetadata } from "@/lib/site";
import { contentDates } from "@/lib/content-dates";
import { featuredGuideSlugs, guideGroups, guides } from "@/lib/guides";
import Link from "next/link";
import { EditorialJsonLd } from "@/components/EditorialJsonLd";
import { PeptideBackbone } from "@/components/HomeFigures";
import { InsulinFigure } from "@/components/InsulinFigure";
import { GuideDirectory } from "../topics/GuideDirectory";
import { PrimerNav } from "./PrimerNav";
import { ResidueScale } from "./ResidueScale";
import { MonographLink } from "@/components/MonographLink";
import { getCompound } from "@/lib/catalog";

export const metadata = pageMetadata(
  "Protein and peptide basics",
  "Amino acids, peptide bonds, chain direction, folding, and chemical modifications illustrated with insulin and oxytocin.",
  "/basics",
);

function RecordExamples({ label, slugs }: { label: string; slugs: string[] }) {
  return (
    <div className="mt-5 border-t border-rule pt-4 text-sm">
      <h3 className="font-semibold text-ink">{label}</h3>
      <ul className="mt-1 grid gap-x-4 sm:grid-cols-2">
        {slugs.map(slug => {
          const record = getCompound(slug);
          return record && (
            <li key={slug} className="flex min-h-11 items-center">
              <MonographLink showStatus slug={slug} fragment="#architecture">{record.name}</MonographLink>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const concepts = [
  {
    id: "amino-acid", label: "Amino acid", terms: ["Amino acid"],
    question: "What is an amino acid?",
    answer: "An amino acid is an organic molecule with an amino group and a carboxyl group. In the amino acids that make up proteins, both groups attach to the same central carbon. A side chain attached to that carbon gives each amino acid its characteristic chemical properties.",
    detail: "In glycine the side chain is a hydrogen atom. In alanine it is a methyl group.",
  },
  {
    id: "peptide-bond", label: "Peptide bond", terms: ["Peptide bond"],
    question: "What is a peptide bond?",
    answer: "A peptide bond is a covalent link between the carbonyl carbon of one amino acid and the amino nitrogen of another. Repeated peptide bonds form the backbone of a chain. Each amino acid incorporated into the chain is called a residue, so a tripeptide contains three residues and two peptide bonds.",
    figure: <div className="mt-5"><PeptideBackbone /></div>,
    examples: <RecordExamples label="Sequences in the catalog" slugs={["ghk-cu", "bpc-157"]} />,
  },
  {
    id: "chain-length", label: "Peptides and proteins", terms: ["Oligopeptide", "Polypeptide", "Protein"],
    question: "What is the difference between an oligopeptide, a polypeptide, and a protein?",
    answer: "An oligopeptide is a short chain of amino acid residues joined by peptide bonds. A polypeptide is a longer chain with the same backbone chemistry. A protein consists of one or more polypeptide chains. Usage varies across fields, and no universal residue count separates peptides from proteins.",
    figure: <ResidueScale />,
  },
  {
    id: "termini", label: "Chain ends", terms: ["N-terminus", "C-terminus"],
    question: "What are the N-terminus and C-terminus?",
    answer: "The N-terminus is the end of a peptide chain defined by the amino group of its first residue. The C-terminus is the end defined by the carboxyl group of its last residue. By convention, a peptide sequence is written from the N-terminus to the C-terminus, even when either end is chemically modified.",
    detail: "In the sequence Gly–Ala–Ser, glycine is the N-terminal residue and serine is the C-terminal residue.",
  },
  {
    id: "disulfide-bridge", label: "Disulfide bridge", terms: ["Disulfide bridge"],
    question: "What is a disulfide bridge?",
    answer: "A disulfide bridge is a covalent bond between the sulfur atoms of two cysteine side chains. It can connect different parts of one chain or join separate chains. Mature human insulin has three disulfide bridges. Two connect the A and B chains, and one connects two residues within the A chain.",
    figure: (
      <>
        <InsulinFigure showStatus />
        <aside className="mt-4 rounded-lg bg-nitrogen-wash p-4 text-sm leading-relaxed text-ink-soft">
          <h3 className="font-semibold text-ink">How to read sequence &amp; structure notes</h3>
          <p className="mt-1">
            A source date tells you when a document was issued or revised. A registry lookup date tells you when we checked the entry.
            For insulin, compare residue B30 in the reference sequence and the crystal structure.{" "}
            <Link href="/method" className="text-nitrogen underline underline-offset-4">How we cite claims</Link>
          </p>
        </aside>
      </>
    ),
    examples: <RecordExamples label="Disulfide bridge positions in the catalog" slugs={["aod-9604", "igf-1-lr3"]} />,
  },
  {
    id: "post-translational-modification", label: "Modifications", terms: ["Post-translational modification"],
    question: "What is a post-translational modification?",
    answer: "A post-translational modification is a chemical change to a protein or peptide after its synthesis by a ribosome. Examples include the addition of a phosphate group, the attachment of a carbohydrate, and cleavage of the backbone. These changes can alter the molecule’s structure, activity, or location within a cell.",
    detail: <>During the maturation of <MonographLink showStatus slug="insulin">human insulin</MonographLink>, cleavage removes the connecting peptide from proinsulin.</>,
  },
  {
    id: "tertiary-structure", label: "Tertiary structure", terms: ["Tertiary structure"],
    question: "What is the tertiary structure of a protein?",
    answer: "Tertiary structure is the overall three-dimensional arrangement of a single polypeptide chain. Folding brings residues that are far apart in the sequence into contact. Interactions among side chains, the backbone, and the surrounding solvent help stabilize this arrangement. The association of multiple folded chains is called quaternary structure.",
    detail: <a className="text-nitrogen underline" href="https://www.ncbi.nlm.nih.gov/books/NBK26830/">Molecular Biology of the Cell on protein structure</a>,
  },
];

const links = concepts.map(({ id, label }) => ({ id, label }));
const terms = concepts.flatMap(({ id, terms }) => terms.map(name => ({ name, section: id })));
const featuredPaths = guides.filter(guide => featuredGuideSlugs.has(guide.slug)).map(guide => guide.path);
const updated = contentDates[metadata.openGraph.url];

export default function BasicsPage() {
  return <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
    <EditorialJsonLd metadata={metadata} type="FAQPage" entries={concepts} terms={terms}
      parent={{ name: "Learn", path: "/#basics" }} />
    <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">Protein and peptide basics</h1>
    <p className="mt-3 text-sm text-muted">Last updated <time dateTime={updated}>{updated}</time></p>
    <PrimerNav links={[...links, { id: "evidence-guides", label: "Evidence guides" }]} />
    {concepts.map(({ id, question, answer, figure, detail, examples }) => (
      <section key={id} id={id} tabIndex={-1} className="mt-8 scroll-mt-28 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
        <h2 className="font-serif text-2xl text-ink">{question}</h2>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">{answer}</p>
        {figure}
        {examples}
        {detail && <p className="mt-4 text-sm leading-relaxed text-muted">{detail}</p>}
        {id === "tertiary-structure" && <Link prefetch={false} href="/cinema/protein-folding#fold" className="mt-2 inline-flex min-h-11 items-center text-nitrogen underline">Explore how distant residues meet in the villin contact map →</Link>}
      </section>
    ))}
    <p className="mt-5 flex flex-wrap gap-x-5">
      <Link href="/cinema/protein-synthesis-1971" className="inline-flex min-h-11 items-center text-nitrogen underline">Watch protein synthesis in Molecular Cinema</Link>
      <Link href="/glossary" className="inline-flex min-h-11 items-center text-nitrogen underline">Explore the illustrated glossary</Link>
      <Link href="/complete-proteins" className="inline-flex min-h-11 items-center text-nitrogen underline">Read the complete-proteins primer</Link>
    </p>
    <section id="evidence-guides" tabIndex={-1} className="mt-6 scroll-mt-28 border-t border-rule pt-5">
      <div className="flex flex-wrap items-center justify-between gap-x-4">
        <h2 className="font-serif text-3xl text-ink">Evidence guides</h2>
        <Link prefetch={false} href="/topics" className="inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">
          Browse all {guides.length} guides
        </Link>
      </div>
      <GuideDirectory groups={guideGroups()} featuredPaths={featuredPaths} />
    </section>
  </article>;
}
