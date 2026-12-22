import type { Compound } from "./compound";
import { featuredPairs } from "./featured-pairs";

// Keep each short topic attached to its supporting claim even when records are reordered.
const topics: Record<string, string> = {
  "adiponectin-uniprot": "insulin sensitivity",
  "leptin-uniprot": "energy balance",
  "kit-ligand-uniprot": "stem cell maintenance",
  "thrombopoietin-uniprot": "megakaryocyte development",
  "bdnf-uniprot": "NTRK2 signaling",
  "ngf-uniprot": "sensory neuron development",
  "prolactin-uniprot": "lactation",
  "relaxin-1-uniprot": "relaxin chains",
  "fgf23-uniprot": "phosphate regulation",
  "parathyroid-hormone-uniprot": "calcium balance",
  "igfbp-1-uniprot": "IGF availability",
  "igfbp-3-uniprot": "IGF-dependent and independent effects",
  "fgf1-uniprot": "cell division and migration",
  "fgf2-uniprot": "fibroblast growth factor receptors",
  "fgf21-uniprot": "glucose transport in fat cells",
  "resistin-uniprot": "insulin response in fat cells",
  "amh-uniprot": "AMHR2 signaling",
  "shbg-uniprot": "androgen transport",
  "angiotensinogen-uniprot": "angiotensin precursor",
  "renin-uniprot": "angiotensin I formation",
  "apoa1-uniprot": "cholesterol transport",
  "apoe-uniprot": "lipid particles",
  "tbg-uniprot": "serum thyroid hormone transport",
  "transthyretin-uniprot": "thyroxine binding",
  "gm-csf-uniprot": "granulocyte and macrophage colonies",
  "il-3-uniprot": "blood cell differentiation",
  "nt-3-uniprot": "sensory neuron survival",
  "nt-4-uniprot": "peripheral neuron survival",
  "plgf-uniprot": "endothelial cell migration",
  "vegf-b-uniprot": "neuropilin binding",
  "lactoferrin-uniprot": "ferric iron binding",
  "transferrin-uniprot": "iron transport",
  "albumin-uniprot": "blood colloid osmotic pressure",
  "vitamin-d-binding-protein-uniprot": "vitamin D transport",
  "myoglobin-uniprot": "oxygen storage in muscle",
  "neuroglobin-uniprot": "heme binding",
  "catalase-uniprot": "peroxide breakdown",
  "sod1-uniprot": "superoxide conversion",
  "cardiac-troponin-i-uniprot": "inhibition in muscle contraction",
  "cardiac-troponin-t-uniprot": "tropomyosin binding",
  "ferritin-heavy-uniprot": "iron oxidation",
  "ferritin-light-uniprot": "iron storage",
  "mitochondrial-ferritin-uniprot": "mitochondrial iron storage",
  "hemoglobin-alpha-uniprot": "adult hemoglobin assembly",
  "hemoglobin-beta-uniprot": "oxygen transport in blood",
  "sod2-uniprot": "mitochondrial superoxide",
  "sod3-uniprot": "extracellular superoxide",
  "pmid-15292323": "serum IGF-I in adolescents",
  "pmid-17192294": "height velocity in children",
  "pmid-20554713": "visceral fat area on CT",
  "pmid-19704057": "time to tumor progression in PROMID",
  "octreotide-identity": "cyclic peptide identity",
  "insulin-uniprot": "mature chain structure",
  "semaglutide-step1": "weight change in STEP 1",
  "pmid-9000704": "hypoglycemia rates in a crossover trial",
  "pmid-17108343": "hemoglobin targets in CHOIR",
  "pmid-1711156": "fever with neutropenia during chemotherapy",
  "epo-uniprot": "red blood cell production",
  "gcsf-uniprot": "granulocyte production",
  "pmid-29902542": "diabetic foot ulcer healing",
  "pmid-26652766": "endogenous liver secretion",
  "pmid-8558223": "melanoma recurrence",
  "insulin-lispro-identity": "B-chain substitutions",
  "pmid-21457066": "HbA1c in a pump study",
  "pmid-28605603": "cardiovascular events in DEVOTE",
  "pmid-18204830": "HbA1c at 52 weeks",
  "pmid-19880844": "stroke in TREAT",
  "darbepoetin-identity": "carbohydrate chains",
  "pmid-15718314": "febrile neutropenia during docetaxel chemotherapy",
  "pegfilgrastim-identity": "protein conjugation",
  "pmid-15602019": "severe oral mucositis",
  "pmid-9589248": "ulcer closure",
  "pmid-9820297": "multiple sclerosis relapses",
  "pmid-25014687": "progression-free survival",
  "pmid-22397653": "urinary cortisol",
  "pmid-8772599": "childhood growth velocity",
  "liraglutide-victoza": "label indications",
  "pmid-27295427": "major cardiovascular events in LEADER",
  "pmid-21300339": "endometriosis-associated pelvic pain",
  "pmid-31189511": "cardiovascular events in REWIND",
  "dulaglutide-identity": "fusion protein structure",
  "pmid-28910237": "cardiovascular events in EXSCEL",
  "pmid-26630143": "cardiovascular events in ELIXA",
  "pmid-40353578": "weight change in SURMOUNT-5",
  "pmid-34170647": "HbA1c in SURPASS-2",
  "pmid-26681725": "glucose recovery",
  "leuprolide-lupron-375": "label indications",
  "pmid-25738668": "ovarian failure at two years",
  "pmid-26720025": "menstrual resumption",
  "pmid-24433825": "menarche after implant removal",
  "pmid-16038370": "endometriosis symptoms",
  "pmid-16009165": "premature LH surges",
  "pmid-29949473": "postpartum blood loss",
  "pmid-30485501": "stimulated cortisol",
  "pmid-31397969": "nocturnal voids",
  "pmid-11346808": "vertebral fracture incidence",
  "pmid-27533157": "vertebral fractures in ACTIVE",
  "pmid-10996576": "vertebral fractures in PROOF",
  "pmid-28097355": "parathyroid hormone levels",
  "pmid-22982184": "parenteral support volume",
  "pmid-21830967": "bowel movement frequency",
  "pmid-28169285": "durable response in constipation",
  "pmid-33137293": "weight change in genetic obesity",
  "pmid-31599840": "sexual desire scores",
  "pmid-26132941": "pain-free sunlight exposure",
  "pmid-16352683": "plasma growth hormone",
  "pmid-25331030": "meal tolerance after surgery",
  "pmid-15699539": "test meal intake",
  "pmid-9509075": "peak growth hormone",
  "pmid-15177700": "overnight hormone secretion",
  "aod-9604-igf": "serum IGF-I",
  "pmid-645904": "blood glucose in rats",
  "pmid-7561636": "kidney weight in guinea pigs",
  "pmid-2005410": "tracer clearance in rats",
  "pmid-22956346": "acute LH secretion",
  "pmid-8637402": "pigmentation in a pilot study",
  "pmid-34324435": "self-reported knee pain",
  "pmid-38382158": "a metabolite in cell culture",
  "pmid-39814420": "sepsis mortality",
  "pmid-34687253": "venous leg ulcer healing",
  "pmid-18454096": "anxiety symptom scores",
  "pmid-32342318": "MRI connectivity",
  "pmid-12195242": "retinal disease",
  "pmid-3622582": "nighttime sleep",
  "pmid-33473109": "exercise and endogenous levels",
  "pmid-32271093": "plasma levels after exercise",
  "pmid-34798060": "weight change with monotherapy",
  "pmid-38330987": "weight change at 46 weeks",
  "pmid-38092790": "weight change in adults in China",
  "pmid-37366315": "weight change at 24 weeks",
  "pmid-16847171": "redness after laser resurfacing",
};

// A shared trial can describe multiple compounds. Give each its own identity source.
const identityIds: Record<string, string> = {
  "insulin-aspart": "aspart-b28",
  "insulin-glulisine": "insulin-glulisine-pubchem",
  "insulin-glargine": "glargine-chain",
  "insulin-degludec": "insulin-degludec-pubchem",
  ganirelix: "ganirelix-pubchem",
  cetrorelix: "cetrorelix-pubchem",
};

export function comparisonEdit(a: Compound, b: Compound) {
  const pair = featuredPairs[[a.slug, b.slug].sort().join("-vs-")];
  if (pair) return pair.edited;
  return identityIds[a.slug] || identityIds[b.slug] ? "2026-12-14" : undefined;
}

export function comparisonFinding(record: Compound) {
  const claim = record.claims.find(c => !c.placeholder && c.source.trim() && topics[c.id]);
  const identity = record.claims.find(c => c.id === identityIds[record.slug] && c.tier === "reference" && !c.placeholder);
  return claim && { claim, topic: topics[claim.id], identity };
}

export function comparisonDescription(a: Compound, b: Compound) {
  const pair = featuredPairs[`${a.slug}-vs-${b.slug}`];
  if (pair) {
    const question = `${a.name} vs ${b.name}. ${pair.question}`;
    const detail = pair.shortAnswer ?? "Review both cited records and their evidence tiers.";
    const description = `${question} ${detail}`;
    return description.length <= 160 ? description : question;
  }
  const first = comparisonFinding(a);
  const second = comparisonFinding(b);
  if (!first || !second) return `Compare the cited records for ${a.name} and ${b.name}.`;
  return `Compare the evidence for ${a.name} (${first.topic}) and ${b.name} (${second.topic}). Check sources and study limits.`;
}
