import { citedClaims, type Compound } from "./compound";
import { regulatoryRecord } from "./regulatory";

/** A claim ID on the same record, with the link text readers see. */
type Citation = readonly [claimId: string, label: string];

export type SummarySentence =
  | { text: string; cites: readonly [Citation, ...Citation[]] }
  /** Describes what the record holds, such as a missing label. It cites no source. */
  | { text: string; aboutRecord: true };

export type CompoundSummary = {
  /** Date the published summary last changed. */
  edited: string;
  identity: readonly SummarySentence[];
  status: readonly SummarySentence[];
  humanEvidence: readonly SummarySentence[];
  unknown: readonly SummarySentence[];
};

export const summarySections = [
  ["identity", "What it is"],
  ["status", "U.S. status"],
  ["humanEvidence", "Best human evidence"],
  ["unknown", "What’s unknown"],
] as const;

export const noHumanStudy = "No human study is cited in this record.";

const summaries: Partial<Record<string, CompoundSummary>> = {
  semaglutide: {
    edited: "2026-12-26",
    identity: [
      { text: "Semaglutide is a 31-amino-acid peptide with a fatty acid chain attached.", cites: [["semaglutide-identity", "PubChem"]] },
      { text: "It activates the GLP-1 receptor.", cites: [["semaglutide-wegovy", "Wegovy label"]] },
    ],
    status: [
      { text: "Ozempic is approved for adults with type 2 diabetes, to control blood sugar and to lower cardiovascular and kidney risk in some.", cites: [["semaglutide-label", "Ozempic label"]] },
      { text: "Wegovy is approved for long-term weight reduction, cardiovascular risk and a fatty liver disease called MASH, each in specific groups.", cites: [["semaglutide-wegovy", "Wegovy label"]] },
    ],
    humanEvidence: [
      { text: "STEP 1 enrolled 1,961 adults with overweight or obesity but no diabetes.", cites: [["semaglutide-step1", "STEP 1"]] },
      { text: "At 68 weeks, body weight had changed by an average of −14.9% with semaglutide and −2.4% with placebo, both alongside lifestyle changes.", cites: [["semaglutide-step1", "STEP 1"]] },
    ],
    unknown: [
      { text: "STEP 1 left out people with diabetes, so its weight result may not apply to them.", cites: [["semaglutide-step1", "STEP 1"]] },
      { text: "Group averages can’t predict one person’s result.", cites: [["pmid-40353578", "SURMOUNT-5"]] },
    ],
  },
  "bpc-157": {
    edited: "2026-12-26",
    identity: [
      { text: "BPC-157 is a peptide made of 15 amino acids.", cites: [["bpc-157-pubchem", "PubChem"]] },
      { text: "In a laboratory study, it increased the movement of cultured rat tendon cells.", cites: [["pmid-21030672", "Cell study"]] },
    ],
    status: [
      { text: "This record cites no U.S. label or FDA approval for BPC-157. The catalog lists it as research use only.", aboutRecord: true },
    ],
    humanEvidence: [
      { text: "The only human study cited here is a phone survey of people who had received knee injections, with no placebo or untreated group.", cites: [["pmid-34324435", "Knee survey"]] },
      { text: "Of 12 people who received BPC-157 alone, 11 reported less knee pain.", cites: [["pmid-34324435", "Knee survey"]] },
    ],
    unknown: [
      { text: "The survey can’t show whether BPC-157 caused the improvement or repaired any tissue.", cites: [["pmid-34324435", "Knee survey"]] },
    ],
  },
};

export function summarySentences(summary: CompoundSummary) {
  return summarySections.flatMap(([key]) => summary[key]);
}

/** Throws during the build when a sentence cites a claim the record does not hold. */
export function checkSummary(compound: Compound, summary: CompoundSummary) {
  const fail = (reason: string) => { throw new Error(`Summary for ${compound.slug}: ${reason}`); };
  const filed = new Map(citedClaims(compound).filter(claim => !claim.placeholder).map(claim => [claim.id, claim]));
  for (const [key] of summarySections) if (!summary[key].length) fail(`${key} is empty`);
  for (const sentence of summarySentences(summary)) {
    if ("aboutRecord" in sentence) continue;
    if (!sentence.cites.length) fail(`no claim for "${sentence.text}"`);
    for (const [id] of sentence.cites) if (!filed.has(id)) fail(`missing claim ${id}`);
  }
  // A statement about the record has to match the record.
  if (summary.status.every(sentence => "aboutRecord" in sentence) && regulatoryRecord(compound).documents.length) {
    fail("status cites none of the regulatory documents on file");
  }
  const clinical = [...filed.values()].some(claim => claim.tier === "clinical");
  const saysNone = summary.humanEvidence.some(sentence => sentence.text === noHumanStudy);
  if (saysNone && clinical) fail("a human study is on file");
  if (!saysNone && summary.humanEvidence.some(sentence => "aboutRecord" in sentence)) fail("human evidence needs a claim");
  return summary;
}

export function compoundSummary(compound: Compound) {
  const summary = summaries[compound.slug];
  return summary && checkSummary(compound, summary);
}

/** Edit date alone, for page metadata. */
export const summaryEdited = (slug: string) => summaries[slug]?.edited;
export const summarySlugs = Object.keys(summaries);
