// The two citations follow the canonical slug order. Reuse claim IDs so a
// comparison cannot silently drift away from the underlying monographs.
export const featuredPairs: Record<string, {
  question: string;
  answer: string;
  citations: [string, string];
}> = {
  "insulin-vs-insulin-lispro": {
    question: "Which residues change in insulin lispro?",
    answer: "Positions B28 and B29 switch from Pro–Lys in human insulin to Lys–Pro in lispro. Both mature molecules contain 51 residues.",
    citations: ["insulin-uniprot", "insulin-lispro-identity"],
  },
  "insulin-vs-insulin-aspart": {
    question: "Where does insulin aspart differ from human insulin?",
    answer: "The mature B chain has proline at position 28 in human insulin and aspartic acid at that position in insulin aspart. The chain length stays the same.",
    citations: ["insulin-uniprot", "aspart-b28"],
  },
  "insulin-vs-insulin-glargine": {
    question: "Why does insulin glargine have two more residues?",
    answer: "Glargine adds two arginines to the end of the human insulin B chain. A separate Asn-to-Gly substitution at A21 leaves the A-chain length unchanged.",
    citations: ["insulin-uniprot", "glargine-chain"],
  },
  "ghrp-2-vs-ghrp-6": {
    question: "How do the GHRP-2 and GHRP-6 sequences differ?",
    answer: "The first two residues are D-Ala and D-2-Nal in GHRP-2, and His and D-Trp in GHRP-6. Both chains end with Ala–Trp–D-Phe–Lys–NH₂.",
    citations: ["ghrp-2-pubchem", "ghrp-6-sequence"],
  },
  "ghrp-2-vs-ipamorelin": {
    question: "Which residues do GHRP-2 and ipamorelin share?",
    answer: "Both contain D-2-Nal and end in D-Phe–Lys–NH₂. In GHRP-2, Ala–Trp separates D-2-Nal from D-Phe. In ipamorelin those two D-residues are adjacent.",
    citations: ["ghrp-2-pubchem", "ipamorelin-pubchem"],
  },
  "cjc-1295-vs-ipamorelin": {
    question: "What distinguishes the two growth hormone family entries?",
    answer: "The CJC-1295 record includes a modified terminal lysine at position 30. Ipamorelin has five residues and starts with Aib. The shared filing category gives no basis for combining the study results.",
    citations: ["cjc-1295-sequence", "ipamorelin-pubchem"],
  },
  "sermorelin-vs-tesamorelin": {
    question: "Where does the shared sequence end?",
    answer: "Both sequences start with the same 29 backbone residues. Sermorelin ends at Arg29. Tesamorelin continues to Leu44 and carries an N-terminal hexenoyl group.",
    citations: ["sermorelin-sequence", "tesamorelin-sequence"],
  },
  "bremelanotide-vs-melanotan-ii": {
    question: "Why do matching residue tracks show different molecules?",
    answer: "Both records show the same seven residues and an Asp2–Lys7 ring. The C-terminus is a free acid in bremelanotide and an amide in Melanotan II.",
    citations: ["bremelanotide-sequence", "melanotan-ii-pubchem"],
  },
  "afamelanotide-vs-setmelanotide": {
    question: "How do these melanocortin peptide structures differ?",
    answer: "Afamelanotide has a 13-residue chain containing norleucine at position 4. Setmelanotide has eight residues and a disulfide bridge joining Cys2 and Cys8.",
    citations: ["afamelanotide-sequence", "setmelanotide-sequence"],
  },
  "bpc-157-vs-tb-500": {
    question: "Which sequences do these names identify?",
    answer: "BPC-157 has a 15-residue sequence beginning Gly–Glu–Pro. The TB-500 entry covers the N-acetylated seven-residue fragment Ac-LKKTETQ. Their shared catalog section assigns no common mechanism.",
    citations: ["bpc-157-pubchem", "tb-500-pubchem"],
  },
  "semaglutide-vs-tirzepatide": {
    question: "What did SURPASS-2 compare directly?",
    answer: "SURPASS-2 compared change in HbA1c over 40 weeks in adults with type 2 diabetes. The mean decline was greater in each tirzepatide group than in the semaglutide group. This endpoint does not answer a weight-loss question in people without diabetes.",
    citations: ["pmid-34170647", "pmid-34170647"],
  },
  "retatrutide-vs-tirzepatide": {
    question: "Does the same residue count mean the same structure?",
    answer: "Each chain contains 39 residues. The lipid linker attaches at Lys17 in retatrutide and Lys20 in tirzepatide. The sequences also differ at position 13, with α-methylleucine in retatrutide and Aib in tirzepatide.",
    citations: ["retatrutide-identity", "tirzepatide-identity"],
  },
  "retatrutide-vs-semaglutide": {
    question: "Can the two placebo-controlled trials establish a direct comparison?",
    answer: "No. The retatrutide phase 2 trial and STEP 1 each used a separate placebo group. The 24-week retatrutide endpoint and 68-week STEP 1 endpoint come from different trials.",
    citations: ["pmid-37366315", "semaglutide-step1"],
  },
};

export function comparisonPeers(slug: string) {
  return new Set(Object.keys(featuredPairs)
    .map(pair => pair.split("-vs-"))
    .filter(pair => pair.includes(slug))
    .flat());
}
