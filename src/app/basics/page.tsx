import { pageMetadata } from "@/lib/site";
import { GuideLinks } from "@/components/GuideLinks";
import type { Metadata } from "next";
import Link from "next/link";
import { EditorialFaq } from "@/components/EditorialFaq";
import { PeptideBackbone } from "@/components/HomeFigures";
import { InsulinFigure } from "@/components/InsulinFigure";
import { ResidueComparison } from "@/components/ProteinPeptideGuide";
import { MonographLink } from "@/components/MonographLink";

export const metadata: Metadata = pageMetadata(
  "Protein and peptide basics",
  "Amino acids, peptide bonds, chain direction, folding, and chemical modifications illustrated with insulin and oxytocin.",
  "/basics",
);

const concepts = [
  {
    question: "What is an amino acid?",
    answer: "An amino acid is an organic molecule with an amino group and a carboxyl group. In the amino acids that make up proteins, both groups attach to the same central carbon. A side chain attached to that carbon gives each amino acid its characteristic chemical properties.",
    detail: "In glycine the side chain is a hydrogen atom. In alanine it is a methyl group.",
  },
  {
    question: "What is a peptide bond?",
    answer: "A peptide bond is a covalent link between the carbonyl carbon of one amino acid and the amino nitrogen of another. Repeated peptide bonds form the backbone of a chain. Each amino acid incorporated into the chain is called a residue, so a tripeptide contains three residues and two peptide bonds.",
    figure: <PeptideBackbone />,
    detail: <>Read the sequence in the <MonographLink slug="ghk-cu">GHK-Cu record</MonographLink> or inspect the <MonographLink slug="bpc-157">BPC-157 sequence</MonographLink>.</>,
  },
  {
    question: "What is the difference between an oligopeptide, a polypeptide, and a protein?",
    answer: "An oligopeptide is a short chain of amino acid residues joined by peptide bonds. A polypeptide is a longer chain with the same backbone chemistry. A protein consists of one or more polypeptide chains. Usage varies across fields, and no universal residue count separates peptides from proteins.",
    figure: <ResidueComparison />,
  },
  {
    question: "What are the N-terminus and C-terminus?",
    answer: "The N-terminus is the end of a peptide chain defined by the amino group of its first residue. The C-terminus is the end defined by the carboxyl group of its last residue. By convention, a peptide sequence is written from the N-terminus to the C-terminus, even when either end is chemically modified.",
    detail: "In the sequence Gly–Ala–Ser, glycine is the N-terminal residue and serine is the C-terminal residue.",
  },
  {
    question: "What is a disulfide bridge?",
    answer: "A disulfide bridge is a covalent bond between the sulfur atoms of two cysteine side chains. It can connect different parts of one chain or join separate chains. Mature human insulin has three disulfide bridges. Two connect the A and B chains, and one connects two residues within the A chain.",
    figure: <InsulinFigure />,
    detail: <>See the bridge positions for <MonographLink slug="aod-9604">AOD-9604</MonographLink> and <MonographLink slug="igf-1-lr3">IGF-1 LR3</MonographLink>.</>,
  },
  {
    question: "What is a post-translational modification?",
    answer: "A post-translational modification is a chemical change to a protein or peptide after its synthesis by a ribosome. Examples include the addition of a phosphate group, the attachment of a carbohydrate, and cleavage of the backbone. These changes can alter the molecule’s structure, activity, or location within a cell.",
    detail: <>During the maturation of <MonographLink slug="insulin">human insulin</MonographLink>, cleavage removes the connecting peptide from proinsulin.</>,
  },
  {
    question: "What is the tertiary structure of a protein?",
    answer: "Tertiary structure is the overall three-dimensional arrangement of a single polypeptide chain. Folding brings residues that are far apart in the sequence into contact. Interactions among side chains, the backbone, and the surrounding solvent help stabilize this arrangement. The association of multiple folded chains is called quaternary structure.",
    detail: <a className="text-nitrogen underline" href="https://www.ncbi.nlm.nih.gov/books/NBK26830/">Molecular Biology of the Cell on protein structure</a>,
  },
];

export default function BasicsPage() {
  return <article className="mx-auto w-full max-w-3xl px-5 py-10 sm:px-8 sm:py-14">
    <EditorialFaq path="/basics" entries={concepts} />
    <h1 className="font-serif text-4xl leading-tight text-ink sm:text-5xl">Protein and peptide basics</h1>
    {concepts.map(({ question, answer, figure, detail }) => (
      <section key={question} id={question === "What is a disulfide bridge?" ? "disulfide-bridge" : undefined} className="mt-8 scroll-mt-28 rounded-xl border border-rule bg-paper-raised p-5 sm:p-6">
        <h2 className="font-serif text-2xl text-ink">{question}</h2>
        <p className="mt-3 font-sans text-base leading-relaxed text-ink-soft">{answer}</p>
        {figure}
        {detail && <p className="mt-4 text-sm leading-relaxed text-muted">{detail}</p>}
      </section>
    ))}
    <Link href="/glossary" className="mt-5 inline-flex min-h-11 items-center text-nitrogen underline">Explore the illustrated glossary</Link>
    <GuideLinks />
  </article>;
}
