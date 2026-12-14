import { getCompound } from "./catalog";
import { featuredPairs } from "./featured-pairs";
import { isIndexablePair } from "./compare-pairs";

type Guide = {
  slug: string;
  title: string;
  description: string;
  question: string;
  reading: string;
  pairs: string[];
};

const topics: Guide[] = [
  {
    slug: "growth-factors",
    title: "Growth factors and follistatin",
    description: "Compare IGF-1 and Long R3 IGF-I, then examine the evidence for EGF, follistatin, becaplermin and palifermin.",
    question: "Which molecule and tissue did the study examine?",
    reading: "Start with the exact protein or analog. Check whether investigators measured a protein produced by the body or studied an administered formulation. For wound studies, compare each result with its own control before interpreting percentages from different trials.",
    pairs: ["igf-1-vs-igf-1-lr3", "egf-vs-follistatin", "becaplermin-vs-egf", "becaplermin-vs-palifermin"],
  },
  {
    slug: "reproductive-peptides",
    title: "Reproductive peptides",
    description: "Compare cetrorelix, ganirelix, kisspeptin-10 and oxytocin by study design, hormone measurements and obstetric outcomes.",
    question: "What counts as a reproductive outcome?",
    reading: "Trace the endpoint from a hormone measurement to a clinical event. Check whether a study counted hormone surges, measured a short-term response or recorded blood loss after birth. Each question requires a different observation period.",
    pairs: ["cetrorelix-vs-ganirelix", "ganirelix-vs-kisspeptin-10", "kisspeptin-10-vs-oxytocin"],
  },
  {
    slug: "immune-signaling",
    title: "Interferons and immune signaling peptides",
    description: "Compare interferon alfa-2b and beta-1a trial endpoints, then review human evidence for LL-37 and thymosin alpha-1.",
    question: "How does the definition of an event change the comparison?",
    reading: "Distinguish the time to a first event from the number of events over a fixed period. For the sepsis studies in the thymosin alpha-1 record, check the interval around each estimate and whether it includes 1, the value for equal relative risk or hazard.",
    pairs: ["interferon-alfa-vs-interferon-beta", "ll-37-vs-thymosin-alpha-1"],
  },
  {
    slug: "insulin-analogs",
    title: "Human insulin and insulin analogs",
    description: "Compare insulin lispro, aspart and glargine with human insulin, then examine the direct comparison of degludec and glargine in DEVOTE.",
    question: "Where does a sequence comparison end?",
    reading: "Use human insulin as the reference for chain numbering. Follow B28 and B29 through the first three comparisons, then look at the end of the B chain in glargine. For cardiovascular outcomes, turn to the trial comparison and check the confidence interval.",
    pairs: ["insulin-vs-insulin-lispro", "insulin-vs-insulin-aspart", "insulin-aspart-vs-insulin-lispro", "insulin-vs-insulin-glargine", "insulin-degludec-vs-insulin-glargine"],
  },
  {
    slug: "melanocortin-agonists",
    title: "Melanocortin agonists",
    description: "Compare Melanotan II, bremelanotide, afamelanotide and setmelanotide by terminal chemistry, ring structure and clinical endpoints.",
    question: "How much can a shared sequence tell us?",
    reading: "Check the terminal group as well as the order of residues. Then look at the bonds that close each ring. To interpret the clinical papers, identify the study population and ask whether investigators compared the endpoint with placebo or with baseline.",
    pairs: ["bremelanotide-vs-melanotan-ii", "afamelanotide-vs-setmelanotide", "afamelanotide-vs-bremelanotide", "bremelanotide-vs-setmelanotide"],
  },
  {
    slug: "mitochondrial-peptides",
    title: "Mitochondrial peptides",
    description: "Compare Humanin, MOTS-c and SHLP2 in human exercise studies, mouse research and cell experiments.",
    question: "What can a change after exercise establish?",
    reading: "Start with two peptides measured in the same participants. Next compare findings across separate exercise studies. Keep the measured tissue and timing in view. A change in circulating peptide concentration alone cannot establish an effect on performance or lifespan.",
    pairs: ["humanin-vs-shlp2", "humanin-vs-mots-c", "mots-c-vs-shlp2"],
  },
  {
    slug: "glp-1-agonists",
    title: "GLP-1 agonists and related peptides",
    description: "Compare semaglutide, tirzepatide, retatrutide, mazdutide and survodutide by trial comparator, endpoint and follow-up.",
    question: "Which trials allow a direct comparison?",
    reading: "Start with the comparator. In the first example both records point to the same trial. For the weight studies, check who received placebo and when investigators measured weight. A matching percentage across trials can conceal different follow-up periods and analysis methods.",
    pairs: ["semaglutide-vs-tirzepatide", "semaglutide-vs-survodutide", "mazdutide-vs-semaglutide", "retatrutide-vs-semaglutide"],
  },
  {
    slug: "growth-hormone-secretagogues",
    title: "Growth hormone secretagogues",
    description: "Compare GHRP-2, GHRP-6, hexarelin, ipamorelin and CJC-1295 by sequence, study population and measured outcome.",
    question: "What did the investigators measure?",
    reading: "Follow the sequence comparisons first, then check the population in each clinical paper. A peak hormone concentration and the duration of a hormone response answer different questions. Neither measure alone tells us whether symptoms changed.",
    pairs: ["ghrp-2-vs-ghrp-6", "ghrp-6-vs-hexarelin", "cjc-1295-vs-ghrp-6", "ghrp-6-vs-ipamorelin"],
  },
  {
    slug: "research-peptides",
    title: "Research peptides and tissue repair",
    description: "Compare BPC-157, TB-500 and GHK-Cu evidence from molecular identification, fibroblast assays and human studies.",
    question: "What counts as evidence of tissue repair?",
    reading: "Check the molecule tested, the model and the endpoint in that order. Cell migration, collagen synthesis and self-reported pain are distinct observations. To evaluate a claim about healing in people, look for a human study that measured healing in the tissue of interest.",
    pairs: ["bpc-157-vs-tb-500", "ghk-cu-vs-tb-500", "bpc-157-vs-ghk-cu"],
  },
  {
    slug: "insulin-trial-endpoints",
    title: "Insulin analog trial endpoints",
    description: "The pump study tracked episodes of unexplained hyperglycemia and suspected infusion set blockages. The detemir and glargine trial followed HbA1c over 52 weeks.",
    question: "What can HbA1c tell us about pump performance?",
    reading: "HbA1c summarizes blood glucose over time. Similar averages can leave a separate question unanswered. How often did participants report a possible blockage or an unexplained rise in glucose during each pump period?",
    pairs: ["insulin-aspart-vs-insulin-glulisine", "insulin-detemir-vs-insulin-glargine"],
  },
  {
    slug: "incretin-sequences",
    title: "Modified incretin peptide sequences",
    description: "Compare the backbone residues and lipid attachment sites of retatrutide, tirzepatide, mazdutide and survodutide.",
    question: "Can equal residue counts hide structural differences?",
    reading: "Retatrutide and tirzepatide have the same chain length. Their lipid linkers attach to different lysines. Mazdutide and survodutide differ in both chain length and attachment site. The sequence notation below identifies each modification by position.",
    pairs: ["retatrutide-vs-tirzepatide", "mazdutide-vs-survodutide"],
  },
  {
    slug: "metabolic-trial-design",
    title: "Reading separate metabolic trials",
    description: "Two cardiovascular trials and two weight studies illustrate how the choice of comparator and the handling of treatment interruptions shape a result.",
    question: "What does a shared placebo comparator establish?",
    reading: "Each placebo group describes outcomes in its own trial population. ELIXA enrolled people after a recent coronary event. In the weight studies, the researchers also made different assumptions about whether participants continued treatment. These differences limit comparisons across trials.",
    pairs: ["exenatide-vs-lixisenatide", "cagrilintide-vs-semaglutide"],
  },
  {
    slug: "growth-hormone-sequences",
    title: "Growth hormone signaling sequences",
    description: "Compare the shared backbone of sermorelin and tesamorelin, the spacing of residues in GHRP-2 and ipamorelin, and the terminal modification in CJC-1295.",
    question: "Where does the shared sequence end?",
    reading: "Sermorelin and tesamorelin share a continuous stretch that ends at the last residue of sermorelin. GHRP-2 and ipamorelin illustrate a different pattern. They share several residues, but the spacing between them changes. The cited sequences preserve those distinctions.",
    pairs: ["sermorelin-vs-tesamorelin", "ghrp-2-vs-ipamorelin", "cjc-1295-vs-ipamorelin"],
  },
  {
    slug: "fragments-and-variants",
    title: "Growth hormone fragments and IGF variants",
    description: "Trace the findings for human growth hormone, fragment 176–191 and two IGF-I variants to the molecule and species each study examined.",
    question: "Which findings can be compared across variants?",
    reading: "The growth hormone and fragment studies measured different blood markers in different species. Even the two animal studies of IGF-I variants asked separate questions. One measured how quickly a tracer left plasma. The other measured relative kidney weight.",
    pairs: ["hgh-vs-hgh-fragment-176-191", "igf-1-des-vs-igf-1-lr3"],
  },
  {
    slug: "endocrine-trial-definitions",
    title: "Endocrine trial definitions",
    description: "Three comparisons examine how investigators defined ovarian outcomes, selected tumor or hormone measurements and chose a fracture comparator.",
    question: "How does the trial design change the meaning of an outcome?",
    reading: "The ovarian studies used different criteria and follow-up periods. The lanreotide and pasireotide studies tracked outcomes in different diseases. In ACTIVE, the key distinction is which groups the investigators selected for the primary fracture comparison.",
    pairs: ["goserelin-vs-triptorelin", "lanreotide-vs-pasireotide", "abaloparatide-vs-teriparatide"],
  },
];

export const guides = topics.map(topic => ({
  ...topic,
  path: `/topics/${topic.slug}`,
  comparisons: topic.pairs.map(key => {
    const [first, second] = key.split("-vs-").map(getCompound);
    if (!first || !second || !isIndexablePair(first, second) || !featuredPairs[key]) {
      throw new Error(`Missing guide comparison: ${key}`);
    }
    return { key, first, second };
  }),
}));
