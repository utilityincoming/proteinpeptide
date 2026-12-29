import { getCompound } from "./catalog";
import { citedClaims } from "./compound";
import { featuredPairs } from "./featured-pairs";
import { isReviewedPair } from "./compare-pairs";

export const guideAreas = [
  "Metabolism and insulin",
  "Growth and tissue repair",
  "Hormones and reproduction",
  "Blood and immunity",
  "Transport and cell biology",
  "Clinical trial methods",
  "Peptide identity and evidence",
] as const;

type Guide = {
  area: typeof guideAreas[number];
  slug: string;
  title: string;
  searchDescription?: string;
  description: string;
  question: string;
  reading: string;
  pairs: string[];
  trials?: string[];
  sources?: { label: string; href: string }[];
  /** A page to read next, linked under the opening text. */
  more?: { label: string; href: string };
  /** Worked examples. Each one links to the filed claim it describes. */
  examples?: { compound: string; claim: string; title: string; text: string }[];
  /** What to look for in a paper. */
  checks?: string[];
};

const topics: Guide[] = [
  {
    area: "Hormones and reproduction",
    slug: "vascular-signaling-and-melanocortins",
    title: "Vascular signaling, PDE5 and melanocortin agonists",
    searchDescription: "How do nitric oxide, L-arginine, L-citrulline, vascular redox proteins and melanocortin signaling differ? Read the human evidence and safety limits.",
    description: "Nitric oxide supports vascular relaxation through cyclic GMP. PDE5 inhibitors preserve that signal, while melanocortin agonists act through a separate receptor system. These mechanisms do not establish a combination treatment.",
    question: "What separates vascular response, sexual desire and experimental combination evidence?",
    reading: "Endothelial and neuronal nitric oxide synthases use L-arginine; L-citrulline can be converted back to arginine. Soluble guanylate cyclase produces cyclic GMP in response to nitric oxide, and PDE5 breaks it down. SOD1, SOD2 and SOD3 remove superoxide in different cellular compartments; SOD3 is relevant to extracellular nitric oxide availability, but this is not evidence that ingesting the enzyme improves circulation. Hemoglobin transports oxygen, ferritin stores iron and catalase handles peroxide. None of these protein roles identifies an on-demand vasodilator.",
    pairs: ["sod2-vs-sod3", "bremelanotide-vs-melanotan-ii"],
    checks: [
      "A 2019 meta-analysis of ten randomized trials (540 participants with mild to moderate erectile dysfunction) reported improvements in erectile-function measures with arginine; sexual desire did not improve. A small 24-person single-blind study of citrulline used sequential month-long phases, not event-timed administration. A later network meta-analysis evaluated arginine alongside tadalafil and carnitine derivatives alongside sildenafil; indirect estimates do not establish head-to-head superiority, combination safety or acute timing.",
      "A 2005 randomized crossover pilot in 19 men who reported prior PDE5 inhibitor response compared intranasal PT-141 plus sildenafil with sildenafil alone and placebo. Instrument-recorded erectile response was greater with the combination. The small, short-term trial did not establish long-term safety, a modern injectable formulation, timing for combination use or efficacy with other melanocortin agonists.",
      "Receptor potency is not clinical benefit. Bremelanotide is authorized in the United States for acquired generalized low sexual desire in a defined premenopausal population, not for erectile dysfunction or sexual performance. It can temporarily raise blood pressure and reduce heart rate; its label excludes uncontrolled hypertension and known cardiovascular disease.",
      "PDE5 inhibitors can lower blood pressure. Sildenafil is contraindicated with organic nitrates or nitrites and guanylate cyclase stimulators such as riociguat. Opposing blood-pressure effects do not prove that agents cancel each other safely. No evidence-supported sequence or timing schedule was identified for combining amino acids, PDE5 inhibitors and potent or experimental melanocortin peptides. Discuss medication interactions and cardiovascular risk with a clinician.",
    ],
    sources: [
      { label: "Nitric oxide synthases: regulation and function", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3345541/" },
      { label: "Superoxide dismutases and vascular function", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3151424/" },
      { label: "Arginine randomized-trial meta-analysis · PMID 30770070", href: "https://pubmed.ncbi.nlm.nih.gov/30770070/" },
      { label: "Citrulline single-blind study · PMID 21195829", href: "https://pubmed.ncbi.nlm.nih.gov/21195829/" },
      { label: "Nutraceutical interventions network meta-analysis · PMID 39279185", href: "https://pubmed.ncbi.nlm.nih.gov/39279185/" },
      { label: "Historical PT-141 and sildenafil crossover pilot · PMID 15833522", href: "https://pubmed.ncbi.nlm.nih.gov/15833522/" },
      { label: "EAU erectile dysfunction guideline", href: "https://uroweb.org/guidelines/sexual-and-reproductive-health/chapter/management-of-erectile-dysfunction" },
      { label: "FDA Vyleesi prescribing information", href: "https://www.accessdata.fda.gov/drugsatfda_docs/label/2026/210557s005lbl.pdf" },
      { label: "DailyMed sildenafil contraindications", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=cac4f544-536c-4886-a379-99eed2d35240" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "ferritin-subunits",
    title: "Ferritin heavy and light chains",
    description: "A ferritin shell can contain both heavy and light chains. The heavy chain has a site that oxidizes iron. The proportion of each chain varies across tissues.",
    question: "How do ferritin heavy and light chains share the work of iron storage?",
    reading: "Start by checking whether the paper measured a subunit, an assembled shell or the iron inside it. The two early studies below describe sequences assigned to individual subunits. Even an exact count of the chains in one shell would leave its iron content unknown.",
    pairs: ["ferritin-heavy-vs-ferritin-light"],
    sources: [
      { label: "Costanzo et al., EMBO J · PMID 6323167", href: "https://pubmed.ncbi.nlm.nih.gov/6323167/" },
      { label: "Dörner et al., Proc Natl Acad Sci U S A · PMID 3858810", href: "https://pubmed.ncbi.nlm.nih.gov/3858810/" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "mitochondrial-iron-storage",
    title: "Mitochondrial ferritin and the heavy chain",
    description: "Both proteins can oxidize iron. Mitochondrial ferritin forms a shell of identical subunits, while ferritin heavy chains can assemble with light chains.",
    question: "How does mitochondrial ferritin differ from ferritin heavy chain?",
    reading: "Look at the gene symbol before comparing lengths. FTMT identifies the mitochondrial precursor. The Levi paper describes processing after entry into mitochondria. FTH1 identifies the heavy chain and has its own numbering. An apparent difference in size can reflect the segment removed during processing as well as the choice of gene.",
    pairs: ["ferritin-heavy-vs-mitochondrial-ferritin"],
    sources: [
      { label: "Costanzo et al., EMBO J · PMID 6323167", href: "https://pubmed.ncbi.nlm.nih.gov/6323167/" },
      { label: "Levi et al., J Biol Chem · PMID 11323407", href: "https://pubmed.ncbi.nlm.nih.gov/11323407/" },
    ],
  },
  {
    area: "Blood and immunity",
    slug: "adult-hemoglobin",
    title: "Alpha and beta chains of hemoglobin A",
    description: "Hemoglobin A contains two alpha chains and two beta chains. Each profile gives the length of one chain in the assembled protein.",
    question: "How many alpha and beta chains make up adult hemoglobin A?",
    reading: "The gene studies below use nucleotide sequences. The protein records use amino acid positions. To follow a reported variant, identify the gene, then check whether the numbering starts at the beginning of the translated sequence or at the first residue of the mature chain. Both mature chains here start at position 2.",
    pairs: ["hemoglobin-alpha-vs-hemoglobin-beta"],
    sources: [
      { label: "Liebhaber et al., Proc Natl Acad Sci U S A · PMID 6452630", href: "https://pubmed.ncbi.nlm.nih.gov/6452630/" },
      { label: "Lawn et al., Cell · PMID 6254664", href: "https://pubmed.ncbi.nlm.nih.gov/6254664/" },
    ],
  },
  {
    area: "Blood and immunity",
    slug: "hemoglobin-and-myoglobin",
    searchDescription: "How does hemoglobin carry oxygen in blood while myoglobin stores it in muscle? Compare myoglobin with the beta chain of hemoglobin A.",
    title: "Hemoglobin and myoglobin",
    description: "Hemoglobin A carries oxygen from the lungs to peripheral tissues. Myoglobin stores oxygen and helps it move within muscle. The comparison below uses the beta chain to represent one part of hemoglobin A.",
    question: "How do hemoglobin and myoglobin handle oxygen in different tissues?",
    reading: "A reader looking up a length will find one value for a beta chain and another for myoglobin. Before using those numbers, check what each record represents. The early gene papers identify the individual proteins. A study of oxygen delivery would also need evidence about the assembled proteins and their behavior in tissue.",
    pairs: ["hemoglobin-beta-vs-myoglobin"],
    sources: [
      { label: "Lawn et al., Cell · PMID 6254664", href: "https://pubmed.ncbi.nlm.nih.gov/6254664/" },
      { label: "Weller et al., EMBO J · PMID 6571704", href: "https://pubmed.ncbi.nlm.nih.gov/6571704/" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "superoxide-dismutase-locations",
    title: "Mitochondrial and extracellular superoxide dismutase",
    description: "SOD2 acts in mitochondria. Cells release SOD3 into the extracellular space. The location of a sample matters when interpreting an activity measurement.",
    question: "Where do SOD2 and SOD3 remove superoxide?",
    reading: "The SOD2 paper describes movement from the cytosol into the mitochondrial matrix. The SOD3 paper identifies a signal peptide before the mature extracellular enzyme. When reading a report of total superoxide dismutase activity, check the sampled compartment and whether the assay distinguishes individual enzymes.",
    pairs: ["sod2-vs-sod3"],
    sources: [
      { label: "Wispé et al., Biochim Biophys Acta · PMID 2462451", href: "https://pubmed.ncbi.nlm.nih.gov/2462451/" },
      { label: "Hjalmarsson et al., Proc Natl Acad Sci U S A · PMID 3476950", href: "https://pubmed.ncbi.nlm.nih.gov/3476950/" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "iron-binding-capacity",
    title: "Lactoferrin and serum transferrin",
    description: "Each protein can bind two ferric ions. That figure describes the capacity of one protein molecule. A sample can contain molecules with empty sites.",
    question: "How much iron can lactoferrin and transferrin bind?",
    reading: "Look for the denominator when a paper reports iron binding. A result per molecule describes site occupancy, while a result per volume also depends on how much protein the sample contains. The two early genetic studies below identify different genes and transcripts. Neither measures the saturation of a blood sample.",
    pairs: ["lactoferrin-vs-transferrin"],
    sources: [
      { label: "Siebert and Huang, Proc Natl Acad Sci U S A · PMID 9122171", href: "https://pubmed.ncbi.nlm.nih.gov/9122171/" },
      { label: "Schaeffer et al., Gene · PMID 3678832", href: "https://pubmed.ncbi.nlm.nih.gov/3678832/" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "albumin-and-vitamin-d",
    title: "Albumin and vitamin D-binding protein",
    description: "The proteins belong to the same gene family. Researchers linked them by comparing sequences, while their best documented roles in blood differ.",
    question: "How are albumin and vitamin D-binding protein related?",
    reading: "The 1985 paper compared vitamin D-binding protein with albumin and alpha-fetoprotein. For a separate question about chain length, the albumin paper shows why the full translated sequence can be misleading. Two segments at the beginning of that sequence disappear during processing.",
    pairs: ["albumin-vs-vitamin-d-binding-protein"],
    sources: [
      { label: "Dugaiczyk et al., Proc Natl Acad Sci U S A · PMID 6275391", href: "https://pubmed.ncbi.nlm.nih.gov/6275391/" },
      { label: "Cooke and David, J Clin Invest · PMID 2416779", href: "https://pubmed.ncbi.nlm.nih.gov/2416779/" },
    ],
  },
  {
    area: "Blood and immunity",
    slug: "muscle-and-brain-globins",
    searchDescription: "Myoglobin and neuroglobin both bind oxygen through heme. Compare the evidence for oxygen storage in muscle with open questions about neuroglobin.",
    title: "Myoglobin and neuroglobin",
    description: "Both proteins bind oxygen through heme. Myoglobin has a documented role in oxygen storage in muscle. The neuroglobin record leaves more room for uncertainty about its main role in tissue.",
    question: "Do myoglobin and neuroglobin store oxygen in the same way?",
    reading: "Separate three observations when reading a globin paper. Gene structure identifies the protein family. Tissue expression tells us where researchers detected it. A binding measurement tells us which molecules the protein can hold. Demonstrating oxygen storage in a particular tissue requires evidence that connects those observations to tissue function.",
    pairs: ["myoglobin-vs-neuroglobin"],
    sources: [
      { label: "Weller et al., EMBO J · PMID 6571704", href: "https://pubmed.ncbi.nlm.nih.gov/6571704/" },
      { label: "Burmester et al., Nature · PMID 11029004", href: "https://pubmed.ncbi.nlm.nih.gov/11029004/" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "superoxide-and-peroxide",
    title: "Superoxide dismutase and catalase",
    description: "SOD1 converts superoxide into hydrogen peroxide and oxygen. Catalase can then break down hydrogen peroxide into water and oxygen.",
    question: "How do SOD1 and catalase handle different reactive molecules?",
    reading: "Write down the starting molecule and the product for each reaction. Peroxide appears on opposite sides of the two reactions. Before interpreting a change in peroxide concentration, check whether the experiment measured production, removal or the net result of both. The gene studies below describe the enzymes without measuring those rates together.",
    pairs: ["catalase-vs-sod1"],
    sources: [
      { label: "Quan et al., Nucleic Acids Res · PMID 3755525", href: "https://pubmed.ncbi.nlm.nih.gov/3755525/" },
      { label: "Levanon et al., EMBO J · PMID 3160582", href: "https://pubmed.ncbi.nlm.nih.gov/3160582/" },
    ],
  },
  {
    area: "Blood and immunity",
    slug: "cardiac-troponin-subunits",
    searchDescription: "What distinguishes cardiac troponin I from troponin T? See how one inhibits contraction and the other binds tropomyosin in the same protein complex.",
    title: "Cardiac troponin I and T",
    description: "Troponin I provides the inhibitory component of the muscle regulatory complex. Troponin T binds tropomyosin. The letters identify different proteins within the same complex.",
    question: "What is the difference between cardiac troponin I and T?",
    reading: "The two studies illustrate why the measured material matters. One describes the predicted sequence of cardiac troponin I. The other follows cardiac troponin T messenger RNA during development. The canonical mature reference chains contain 209 (cardiac troponin I) and 297 (cardiac troponin T) residues. The I record includes experimentally supported modification sites; the displayed T modification annotations are based on similarity. Alternative splice forms and circulating fragments are not interchangeable with the canonical chains. Neither study supplies a reference interval for a blood assay. For laboratory results, check which subunit the assay detects, the units and the reporting laboratory’s reference range.",
    pairs: ["cardiac-troponin-i-vs-cardiac-troponin-t"],
    sources: [
      { label: "Vallins et al., FEBS Lett · PMID 2226790", href: "https://pubmed.ncbi.nlm.nih.gov/2226790/" },
      { label: "Mesnard et al., FEBS Lett · PMID 8344420", href: "https://pubmed.ncbi.nlm.nih.gov/8344420/" },
      { label: "UniProtKB P19429 · cardiac troponin I sequence and features", href: "https://rest.uniprot.org/uniprotkb/P19429.txt" },
      { label: "UniProtKB P45379 · cardiac troponin T sequence and features", href: "https://rest.uniprot.org/uniprotkb/P45379.txt" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "apolipoproteins",
    title: "ApoA-I and ApoE",
    description: "ApoA-I helps tissues release cholesterol for transport back to the liver. ApoE travels with lipid particles and helps move lipids between organs.",
    question: "How do ApoA-I and ApoE participate in lipid transport?",
    reading: "The early ApoA-I study examined the gene for a major protein of high-density lipoprotein. The ApoE study used human liver transcripts to identify the part that encodes the mature protein. For a study of circulating lipids, check the units and the assay. A measurement of protein abundance answers a different question from a measurement of cholesterol carried by particles.",
    pairs: ["apoa1-vs-apoe"],
    sources: [
      { label: "Shoulders et al., Nucleic Acids Res · PMID 6406984", href: "https://pubmed.ncbi.nlm.nih.gov/6406984/" },
      { label: "McLean et al., J Biol Chem · PMID 6327682", href: "https://pubmed.ncbi.nlm.nih.gov/6327682/" },
    ],
  },
  {
    area: "Transport and cell biology",
    slug: "thyroid-hormone-carriers",
    searchDescription: "Compare thyroxine-binding globulin (TBG) and transthyretin as thyroid hormone carriers. Learn why older papers call transthyretin prealbumin.",
    title: "Thyroxine-binding globulin and transthyretin",
    description: "Thyroxine-binding globulin, often shortened to TBG, is a major serum carrier. Transthyretin also binds thyroid hormone and appears under the name prealbumin in older papers.",
    question: "Which proteins carry thyroid hormones in blood?",
    reading: "Look for the analyte in the methods. A TBG assay measures the carrier, while a free thyroxine assay concerns hormone outside the bound fraction. The papers below describe how researchers identified the proteins. Neither study establishes a reference interval for interpreting a thyroid test.",
    pairs: ["tbg-vs-transthyretin"],
    sources: [
      { label: "Flink et al., Proc Natl Acad Sci U S A · PMID 3094014", href: "https://pubmed.ncbi.nlm.nih.gov/3094014/" },
      { label: "Mita et al., Biochem Biophys Res Commun · PMID 6093805", href: "https://pubmed.ncbi.nlm.nih.gov/6093805/" },
    ],
  },
  {
    area: "Blood and immunity",
    slug: "blood-cell-colonies",
    searchDescription: "Compare how a GM-CSF study counted colonies from human progenitor cells with how an early IL-3 study examined genetic material in stimulated lymphocytes.",
    title: "GM-CSF and interleukin-3",
    description: "The GM-CSF study counted colonies that developed from human progenitor cells. The early IL-3 study identified genetic material from a different population of cells, stimulated lymphocytes.",
    question: "What does a blood cell colony assay measure?",
    reading: "Track the source of the signal separately from the cells that respond. For example, finding a transcript in lymphocytes helps identify where a signal originates. Observing granulocyte and macrophage colonies gives evidence about a response. To compare two studies, check which cells entered each assay and which colonies the investigators counted.",
    pairs: ["gm-csf-vs-il-3"],
    sources: [
      { label: "Lee et al., Proc Natl Acad Sci U S A · PMID 3925454", href: "https://pubmed.ncbi.nlm.nih.gov/3925454/" },
      { label: "Dorssers et al., Gene · PMID 3497843", href: "https://pubmed.ncbi.nlm.nih.gov/3497843/" },
    ],
  },
  {
    area: "Growth and tissue repair",
    slug: "nt3-and-nt4",
    title: "Neurotrophin-3 and neurotrophin-4",
    description: "The 1990 paper by Kaisho and colleagues used NGF-2 for the factor now indexed as neurotrophin-3. Neurotrophin-4 belongs to a separate gene record.",
    question: "How do NGF-2, NT-3 and NT-4 relate to one another?",
    reading: "Start with the human gene symbols NTF3 and NTF4 when matching papers across decades. The NT-3 paper describes a precursor and the shorter chain within it. The NT-4 paper maps a gene and a related pseudogene. A chromosome location alone gives no measurement of protein abundance in a particular neuron.",
    pairs: ["nt-3-vs-nt-4"],
    sources: [
      { label: "Kaisho et al., FEBS Lett · PMID 2365067", href: "https://pubmed.ncbi.nlm.nih.gov/2365067/" },
      { label: "Ip et al., Proc Natl Acad Sci U S A · PMID 1313578", href: "https://pubmed.ncbi.nlm.nih.gov/1313578/" },
    ],
  },
  {
    area: "Growth and tissue repair",
    slug: "vascular-growth-factor-isoforms",
    searchDescription: "How can one gene produce several forms of a vascular growth factor? Learn why the specific form matters when interpreting sequence and binding studies.",
    title: "Placenta growth factor and VEGF-B",
    description: "One gene can give rise to several protein forms. In studies of vascular growth factors, a name without the form can leave the reader unsure which sequence or binding result applies.",
    question: "Why do PlGF and VEGF-B papers specify an isoform?",
    reading: "Hauser and Weich identified an extra segment in PlGF-2 compared with PlGF-1. Olofsson and colleagues traced two VEGF-B forms to alternative splicing involving exon 6. When reading a binding experiment, record the splice form and whether the protein underwent further processing before the measurement.",
    pairs: ["plgf-vs-vegf-b"],
    sources: [
      { label: "Hauser and Weich, Growth Factors · PMID 8148155", href: "https://pubmed.ncbi.nlm.nih.gov/8148155/" },
      { label: "Olofsson et al., J Biol Chem · PMID 8702615", href: "https://pubmed.ncbi.nlm.nih.gov/8702615/" },
    ],
  },
  {
    area: "Growth and tissue repair",
    slug: "igf-binding-proteins",
    searchDescription: "IGFBP-1 and IGFBP-3 bind insulin-like growth factors. Learn how measuring a binding protein differs from measuring IGF-1 itself.",
    title: "IGFBP-1 and IGFBP-3",
    description: "IGFBP-1 and IGFBP-3 bind insulin-like growth factors. A paper measuring one of these binding proteins answers a different question from a paper measuring IGF-1 itself.",
    question: "What do IGF binding proteins tell us about IGF activity?",
    reading: "First identify the molecule in the assay. Older papers use IBP-1 for IGFBP-1 and BP-53 for IGFBP-3. Then check whether the authors measured binding, receptor activity or a change in cell behavior. The early IBP-1 paper documented binding in a cell study. The BP-53 paper used protein from human plasma to describe its structure.",
    pairs: ["igfbp-1-vs-igfbp-3"],
    sources: [
      { label: "Brinkman et al., EMBO J · PMID 2461294", href: "https://pubmed.ncbi.nlm.nih.gov/2461294/" },
      { label: "Wood et al., Mol Endocrinol · PMID 2464130", href: "https://pubmed.ncbi.nlm.nih.gov/2464130/" },
    ],
  },
  {
    area: "Growth and tissue repair",
    slug: "acidic-and-basic-fgf",
    title: "Acidic and basic fibroblast growth factors",
    description: "Acidic FGF is FGF1. Basic FGF is FGF2. These older names appear in studies of different genes and their protein products.",
    question: "Which proteins do acidic FGF and basic FGF refer to?",
    reading: "The acidic FGF study located interruptions in the coding region of a gene. The basic FGF study compared the abundance of messenger RNA with the amount of protein in tissue. Those measurements cannot establish which factor has a stronger effect on cells. For that question, look for a common cell population and an outcome measured under comparable conditions.",
    pairs: ["fgf1-vs-fgf2"],
    sources: [
      { label: "Mergia et al., Biochem Biophys Res Commun · PMID 2590193", href: "https://pubmed.ncbi.nlm.nih.gov/2590193/" },
      { label: "Abraham et al., EMBO J · PMID 3780670", href: "https://pubmed.ncbi.nlm.nih.gov/3780670/" },
    ],
  },
  {
    area: "Metabolism and insulin",
    slug: "glucose-uptake-and-tolerance",
    title: "FGF21 and resistin",
    description: "A cell study can measure how much glucose enters fat cells. A glucose tolerance study follows the response of a whole organism over time.",
    question: "How does glucose uptake differ from glucose tolerance?",
    reading: "Look at the species and tissue next to each result. The original FGF21 paper measured messenger RNA in mouse tissues. The resistin paper reported a change in glucose tolerance in mice. Even within the same species, the abundance of a transcript cannot tell us how much glucose an animal clears.",
    pairs: ["fgf21-vs-resistin"],
    sources: [
      { label: "Nishimura et al., Biochim Biophys Acta · PMID 10858549", href: "https://pubmed.ncbi.nlm.nih.gov/10858549/" },
      { label: "Steppan et al., Nature · PMID 11201732", href: "https://pubmed.ncbi.nlm.nih.gov/11201732/" },
    ],
  },
  {
    area: "Hormones and reproduction",
    slug: "amh-and-shbg",
    searchDescription: "Anti-Müllerian hormone (AMH) signals through a receptor. Sex hormone-binding globulin (SHBG) carries steroids in blood. Compare their roles in reproduction.",
    title: "Anti-Müllerian hormone and SHBG",
    description: "Anti-Müllerian hormone signals through a receptor. Sex hormone-binding globulin carries steroid hormones in blood. Both appear in reproductive research, where their abbreviations can obscure the different roles.",
    question: "What is the difference between AMH and SHBG?",
    reading: "In older literature, Müllerian inhibiting substance refers to AMH. The original gene study discusses embryonic development. The SHBG study describes a protein that the liver releases into plasma. Before interpreting a laboratory value, identify the measured protein and check whether the study actually examined the outcome of interest.",
    pairs: ["amh-vs-shbg"],
    sources: [
      { label: "Cate et al., Cell · PMID 3754790", href: "https://pubmed.ncbi.nlm.nih.gov/3754790/" },
      { label: "Gershagen et al., Nucleic Acids Res · PMID 2587256", href: "https://pubmed.ncbi.nlm.nih.gov/2587256/" },
    ],
  },
  {
    area: "Hormones and reproduction",
    slug: "renin-and-angiotensinogen",
    title: "Renin and angiotensinogen",
    description: "Renin is the enzyme. Angiotensinogen is the larger protein on which it acts. The released peptide comes from the beginning of the angiotensinogen chain.",
    question: "How does renin release angiotensin I from angiotensinogen?",
    reading: "The precursor numbering explains a common source of confusion. The mature angiotensinogen chain starts at position 25. Positions 25 through 34 therefore correspond to its first ten residues. In the early studies, one group examined material from human liver to characterize the substrate and another used kidney material to describe the enzyme.",
    pairs: ["angiotensinogen-vs-renin"],
    sources: [
      { label: "Kageyama et al., Biochemistry · PMID 6089875", href: "https://pubmed.ncbi.nlm.nih.gov/6089875/" },
      { label: "Imai et al., Proc Natl Acad Sci U S A · PMID 6324167", href: "https://pubmed.ncbi.nlm.nih.gov/6324167/" },
    ],
  },
  {
    area: "Metabolism and insulin",
    slug: "adipokines",
    title: "Leptin and adiponectin",
    description: "Leptin connects energy balance to signaling through LEPR. Adiponectin acts through ADIPOR1 and ADIPOR2 and helps regulate insulin sensitivity.",
    question: "How do leptin and adiponectin relate to metabolism?",
    reading: "The early studies asked different questions. One mapped a human gene called GBP28. The other examined the effect of a mutation in mice. To interpret a paper about weight change, look for measured body weight, a stated follow-up period and a comparison group. Neither gene location nor receptor identity supplies those results.",
    pairs: ["adiponectin-vs-leptin"],
    sources: [
      { label: "Saito et al., Gene · PMID 10095105", href: "https://pubmed.ncbi.nlm.nih.gov/10095105/" },
      { label: "Zhang et al., Nature · PMID 7984236", href: "https://pubmed.ncbi.nlm.nih.gov/7984236/" },
    ],
  },
  {
    area: "Blood and immunity",
    slug: "blood-cell-development",
    title: "KIT ligand and thrombopoietin",
    description: "KIT ligand supports stem cell maintenance. Thrombopoietin acts on cells committed to the megakaryocyte lineage, which produces platelets.",
    question: "Which stage of blood cell development does each protein affect?",
    reading: "Start with the cell population in the methods. A study of stem cell maintenance can track survival, while a study of later development can count mature megakaryocytes or circulating platelets. A change in one count cannot establish a change in the others. Check the species as well. The early Mpl ligand paper described material isolated from pig plasma.",
    pairs: ["kit-ligand-vs-thrombopoietin"],
    sources: [
      { label: "Anderson et al., Cell Growth Differ · PMID 1724381", href: "https://pubmed.ncbi.nlm.nih.gov/1724381/" },
      { label: "de Sauvage et al., Nature · PMID 8202154", href: "https://pubmed.ncbi.nlm.nih.gov/8202154/" },
    ],
  },
  {
    area: "Growth and tissue repair",
    slug: "neurotrophins",
    title: "BDNF and nerve growth factor",
    description: "A precursor includes regions that the mature protein lacks. The choice of form changes the length even when two papers cite the same gene.",
    question: "Why do papers report different lengths for BDNF and NGF?",
    reading: "For BDNF, the precursor form starting at position 19 and the mature chain starting at 129 share the same endpoint, 247. Check whether a study measured RNA, precursor protein or mature protein. Detecting BDNF messenger RNA in adult brain tissue leaves the amount of mature protein unresolved.",
    pairs: ["bdnf-vs-ngf"],
    sources: [
      { label: "Jones et al., Proc Natl Acad Sci U S A · PMID 2236018", href: "https://pubmed.ncbi.nlm.nih.gov/2236018/" },
      { label: "Ullrich et al., Nature · PMID 6688123", href: "https://pubmed.ncbi.nlm.nih.gov/6688123/" },
    ],
  },
  {
    area: "Hormones and reproduction",
    slug: "reproductive-hormone-precursors",
    title: "Prolactin and relaxin-1",
    description: "Human prolactin has one annotated mature chain. The human relaxin-1 record identifies two chains separated by a stretch of precursor sequence.",
    question: "How do prolactin and relaxin-1 differ after processing?",
    reading: "Look for the gene symbol before using a study about relaxin. The original human gene study distinguished H1 from H2 and described ovarian expression of H2 during pregnancy. That observation cannot establish the same expression pattern for H1. The prolactin study instead examined genetic material from pituitary adenomas.",
    pairs: ["prolactin-vs-relaxin-1"],
    sources: [
      { label: "Cooke et al., J Biol Chem · PMID 6260780", href: "https://pubmed.ncbi.nlm.nih.gov/6260780/" },
      { label: "Hudson et al., EMBO J · PMID 6548702", href: "https://pubmed.ncbi.nlm.nih.gov/6548702/" },
    ],
  },
  {
    area: "Hormones and reproduction",
    slug: "phosphate-hormones",
    title: "FGF23 and parathyroid hormone",
    description: "FGF23 reduces phosphate transport in kidney tubules. Parathyroid hormone acts on bone and kidney and helps regulate both calcium and phosphate.",
    question: "How do FGF23 and parathyroid hormone regulate mineral balance?",
    reading: "When a paper reports a hormone concentration, identify the molecule recognized by the assay. The FGF23 record lists an intact chain and two fragments. A result that includes fragments can answer a different question from a measurement restricted to intact hormone. For PTH, distinguish the endogenous hormone from any analog used in a study.",
    pairs: ["fgf23-vs-parathyroid-hormone"],
    sources: [
      { label: "Yamashita et al., Biochem Biophys Res Commun · PMID 11032749", href: "https://pubmed.ncbi.nlm.nih.gov/11032749/" },
      { label: "Hendy et al., Proc Natl Acad Sci U S A · PMID 6950381", href: "https://pubmed.ncbi.nlm.nih.gov/6950381/" },
    ],
  },
  {
    area: "Growth and tissue repair",
    slug: "growth-factors",
    title: "Growth factors and follistatin",
    description: "Compare IGF-1 and Long R3 IGF-I, then examine the evidence for EGF, follistatin, becaplermin and palifermin.",
    question: "Which molecule and tissue did the study examine?",
    reading: "Start with the exact protein or analog. Check whether investigators measured a protein produced by the body or studied an administered formulation. For wound studies, compare each result with its own control before interpreting percentages from different trials.",
    pairs: ["igf-1-vs-igf-1-lr3", "egf-vs-follistatin", "becaplermin-vs-egf", "becaplermin-vs-palifermin"],
  },
  {
    area: "Hormones and reproduction",
    slug: "reproductive-peptides",
    trials: ["CHAMPION"],
    title: "Reproductive peptides",
    description: "Compare cetrorelix, ganirelix, kisspeptin-10 and oxytocin by study design, hormone measurements and obstetric outcomes.",
    question: "What counts as a reproductive outcome?",
    reading: "Trace the endpoint from a hormone measurement to a clinical event. Check whether a study counted hormone surges, measured a short-term response or recorded blood loss after birth. Each question requires a different observation period.",
    pairs: ["cetrorelix-vs-ganirelix", "ganirelix-vs-kisspeptin-10", "kisspeptin-10-vs-oxytocin"],
  },
  {
    area: "Blood and immunity",
    slug: "immune-signaling",
    trials: ["PRISMS"],
    title: "Interferons and immune signaling peptides",
    description: "Compare interferon alfa-2b and beta-1a trial endpoints, then review human evidence for LL-37 and thymosin alpha-1.",
    question: "How does the definition of an event change the comparison?",
    reading: "Distinguish the time to a first event from the number of events over a fixed period. For the sepsis studies in the thymosin alpha-1 record, check the interval around each estimate and whether it includes 1, the value for equal relative risk or hazard.",
    pairs: ["interferon-alfa-vs-interferon-beta", "ll-37-vs-thymosin-alpha-1"],
  },
  {
    area: "Metabolism and insulin",
    slug: "insulin-analogs",
    trials: ["DEVOTE"],
    title: "Human insulin and insulin analog sequences",
    description: "Compare insulin lispro, aspart and glargine with human insulin, then examine the direct comparison of degludec and glargine in DEVOTE.",
    question: "Where does a sequence comparison end?",
    reading: "Use human insulin as the reference for chain numbering. Follow B28 and B29 through the first three comparisons, then look at the end of the B chain in glargine. For cardiovascular outcomes, turn to the trial comparison and check the confidence interval.",
    pairs: ["insulin-vs-insulin-lispro", "insulin-vs-insulin-aspart", "insulin-aspart-vs-insulin-lispro", "insulin-vs-insulin-glargine", "insulin-degludec-vs-insulin-glargine"],
  },
  {
    area: "Hormones and reproduction",
    slug: "melanocortin-agonists",
    title: "Melanocortin agonists",
    description: "Compare Melanotan II, bremelanotide, afamelanotide and setmelanotide by terminal chemistry, ring structure and clinical endpoints.",
    question: "How much can a shared sequence tell us?",
    reading: "Check the terminal group as well as the order of residues. Then look at the bonds that close each ring. To interpret the clinical papers, identify the study population and ask whether investigators compared the endpoint with placebo or with baseline.",
    pairs: ["bremelanotide-vs-melanotan-ii", "afamelanotide-vs-setmelanotide", "afamelanotide-vs-bremelanotide", "bremelanotide-vs-setmelanotide"],
  },
  {
    area: "Transport and cell biology",
    slug: "mitochondrial-peptides",
    title: "Mitochondrial peptides",
    description: "Compare Humanin, MOTS-c and SHLP2 in human exercise studies, mouse research and cell experiments.",
    question: "What can a change after exercise establish?",
    reading: "Start with two peptides measured in the same participants. Next compare findings across separate exercise studies. Keep the measured tissue and timing in view. A change in circulating peptide concentration alone cannot establish an effect on performance or lifespan.",
    pairs: ["humanin-vs-shlp2", "humanin-vs-mots-c", "mots-c-vs-shlp2"],
  },
  {
    area: "Metabolism and insulin",
    slug: "glp-1-agonists",
    trials: ["STEP 1", "SURPASS-2", "SURMOUNT-5"],
    title: "GLP-1 agonists and related peptides in trials",
    searchDescription: "Which trials directly compared semaglutide and tirzepatide? See how the comparator, endpoint and follow-up differ across five metabolic peptides.",
    description: "Compare semaglutide, tirzepatide, retatrutide, mazdutide and survodutide by trial comparator, endpoint and follow-up.",
    question: "Which trials allow a direct comparison?",
    reading: "SURMOUNT-5 directly compared weight change with tirzepatide and semaglutide at 72 weeks. For the placebo-controlled studies, check who received placebo and when investigators measured weight. A matching percentage across trials can conceal different follow-up periods and analysis methods.",
    pairs: ["semaglutide-vs-tirzepatide", "semaglutide-vs-survodutide", "mazdutide-vs-semaglutide", "retatrutide-vs-semaglutide"],
  },
  {
    area: "Growth and tissue repair",
    slug: "growth-hormone-secretagogues",
    title: "Growth hormone secretagogues in clinical studies",
    searchDescription: "What did studies of GHRP-2, GHRP-6, hexarelin, ipamorelin and CJC-1295 measure? Compare study populations, peak hormone levels and response duration.",
    description: "Compare GHRP-2, GHRP-6, hexarelin, ipamorelin and CJC-1295 by sequence, study population and measured outcome.",
    question: "What did the investigators measure?",
    reading: "Follow the sequence comparisons first, then check the population in each clinical paper. A peak hormone concentration and the duration of a hormone response answer different questions. Neither measure alone tells us whether symptoms changed.",
    pairs: ["ghrp-2-vs-ghrp-6", "ghrp-6-vs-hexarelin", "cjc-1295-vs-ghrp-6", "ghrp-6-vs-ipamorelin"],
  },
  {
    area: "Growth and tissue repair",
    slug: "research-peptides",
    title: "Research peptides and tissue repair",
    description: "Compare BPC-157, TB-500 and GHK-Cu evidence from molecular identification, fibroblast assays and human studies.",
    question: "What counts as evidence of tissue repair?",
    reading: "Check the molecule tested, the model and the endpoint in that order. Cell migration, collagen synthesis and self-reported pain are distinct observations. To evaluate a claim about healing in people, look for a human study that measured healing in the tissue of interest.",
    pairs: ["bpc-157-vs-tb-500", "ghk-cu-vs-tb-500", "bpc-157-vs-ghk-cu"],
  },
  {
    area: "Metabolism and insulin",
    slug: "insulin-trial-endpoints",
    title: "Insulin analog trial endpoints",
    description: "The pump study tracked episodes of unexplained hyperglycemia and suspected infusion set blockages. The detemir and glargine trial followed HbA1c over 52 weeks.",
    question: "What can HbA1c tell us about pump performance?",
    reading: "HbA1c summarizes blood glucose over time. Similar averages can leave a separate question unanswered. How often did participants report a possible blockage or an unexplained rise in glucose during each pump period?",
    pairs: ["insulin-aspart-vs-insulin-glulisine", "insulin-detemir-vs-insulin-glargine"],
  },
  {
    area: "Metabolism and insulin",
    slug: "incretin-sequences",
    title: "Modified incretin peptide sequences",
    description: "Compare the backbone residues and lipid attachment sites of retatrutide, tirzepatide, mazdutide and survodutide.",
    question: "Can equal residue counts hide structural differences?",
    reading: "Retatrutide and tirzepatide have the same chain length. Their lipid linkers attach to different lysines. Mazdutide and survodutide differ in both chain length and attachment site. The sequence notation below identifies each modification by position.",
    pairs: ["retatrutide-vs-tirzepatide", "mazdutide-vs-survodutide"],
  },
  {
    area: "Metabolism and insulin",
    slug: "metabolic-trial-design",
    trials: ["STEP 1", "ELIXA"],
    title: "Comparing placebo groups across metabolic trials",
    description: "Two cardiovascular trials and two weight studies illustrate how the choice of comparator and the handling of treatment interruptions shape a result.",
    question: "What does a shared placebo comparator establish?",
    reading: "Each placebo group describes outcomes in its own trial population. ELIXA enrolled people after a recent coronary event. In the weight studies, the researchers also made different assumptions about whether participants continued treatment. These differences limit comparisons across trials.",
    pairs: ["exenatide-vs-lixisenatide", "cagrilintide-vs-semaglutide"],
  },
  {
    area: "Growth and tissue repair",
    slug: "growth-hormone-sequences",
    title: "GHRH and GHRP peptide sequences",
    description: "Compare the shared backbone of sermorelin and tesamorelin, the spacing of residues in GHRP-2 and ipamorelin, and the terminal modification in CJC-1295.",
    question: "Where does the shared sequence end?",
    reading: "Sermorelin and tesamorelin share a continuous stretch that ends at the last residue of sermorelin. GHRP-2 and ipamorelin illustrate a different pattern. They share several residues, but the spacing between them changes. The cited sequences preserve those distinctions.",
    pairs: ["sermorelin-vs-tesamorelin", "ghrp-2-vs-ipamorelin", "cjc-1295-vs-ipamorelin"],
  },
  {
    area: "Growth and tissue repair",
    slug: "fragments-and-variants",
    title: "Growth hormone fragments and IGF variants",
    description: "Trace the findings for human growth hormone, fragment 176–191 and two IGF-I variants to the molecule and species each study examined.",
    question: "Which findings can be compared across variants?",
    reading: "The growth hormone and fragment studies measured different blood markers in different species. Even the two animal studies of IGF-I variants asked separate questions. One measured how quickly a tracer left plasma. The other measured relative kidney weight.",
    pairs: ["hgh-vs-hgh-fragment-176-191", "igf-1-des-vs-igf-1-lr3"],
  },
  {
    area: "Hormones and reproduction",
    slug: "endocrine-trial-definitions",
    trials: ["ACTIVE", "CLARINET"],
    title: "Endocrine trial definitions",
    description: "Three comparisons examine how investigators defined ovarian outcomes, selected tumor or hormone measurements and chose a fracture comparator.",
    question: "How does the trial design change the meaning of an outcome?",
    reading: "The ovarian studies used different criteria and follow-up periods. The lanreotide and pasireotide studies tracked outcomes in different diseases. In ACTIVE, the key distinction is which groups the investigators selected for the primary fracture comparison.",
    pairs: ["goserelin-vs-triptorelin", "lanreotide-vs-pasireotide", "abaloparatide-vs-teriparatide"],
  },
  {
    area: "Metabolism and insulin",
    slug: "insulin-time-action",
    title: "Insulin onset, peak and duration",
    searchDescription: "Compare the Humalog and Lantus labels to see why peak insulin concentration and peak glucose lowering can occur at different times.",
    question: "Why can two insulin curves peak at different times?",
    description: "One curve tracks insulin in serum. Another tracks how much glucose lowering occurs over time. The peak on one curve need not coincide with the peak on the other.",
    reading: "The Humalog label reports earlier onset and shorter activity for lispro than for regular human insulin. The Lantus label compares glargine with NPH insulin and describes a serum concentration profile without a pronounced peak. Those studies used different comparators. Neither comparison gives a direct lispro–glargine time difference.",
    pairs: ["insulin-vs-insulin-lispro", "insulin-vs-insulin-glargine"],
    sources: [
      { label: "Humalog · Clinical Pharmacology", href: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=c8ecbd7a-0e22-4fc7-a503-faa58c1b6f3f&version=87" },
      { label: "Lantus · Pharmacokinetics", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=3a97c40f-0c83-42d7-a8ee-484b208db4e3" },
    ],
  },
  {
    area: "Growth and tissue repair",
    slug: "ghrh-vs-ghrp",
    title: "GHRH analogs vs GHRPs",
    searchDescription: "Why are GHRH analogs and GHRPs both called growth hormone secretagogues? Compare the terminology and the evidence from laboratory studies.",
    question: "Why do GHRH analogs and GHRPs appear in the same class?",
    description: "Growth hormone release is the shared outcome. The names describe different relationships to growth hormone–releasing hormone (GHRH). Sermorelin corresponds to its first 29 residues. Tesamorelin modifies the 44-residue backbone.",
    reading: "GHRP stands for growth hormone–releasing peptide. In rat pituitary cells, investigators studied GHRP-2 and GHRP-6 alongside growth hormone–releasing factor and reported synergy. That preclinical observation cannot establish the size of a response in people.",
    pairs: ["sermorelin-vs-tesamorelin", "ghrp-2-vs-ghrp-6"],
    sources: [
      { label: "Cheng et al. · rat pituitary cell study", href: "https://pubmed.ncbi.nlm.nih.gov/9096259/" },
      { label: "Sermorelin · identity record", href: "https://pubchem.ncbi.nlm.nih.gov/compound/16132413" },
    ],
  },
  {
    area: "Peptide identity and evidence",
    slug: "peptide-half-life",
    searchDescription: "What does plasma half-life measure? See why the time for a peptide concentration to fall by half can differ from the duration of a hormone response.",
    title: "Peptide half-life and duration of effect",
    question: "Does a prolonged hormone response reveal a peptide’s half-life?",
    description: "Plasma half-life describes the time for the measured concentration to fall by half during a specified phase. A downstream hormone can follow a different time course.",
    reading: "The CJC-1295 study in healthy adults reported an estimated half-life of 5.8 to 8.1 days and separately tracked growth hormone and IGF-I. A peak hormone measurement alone supplies no concentration decline for the peptide. A registry sequence supplies no time measurements at all. An empty catalog field cannot establish that nobody measured the value.",
    pairs: ["cjc-1295-vs-ghrp-6", "igf-1-des-vs-igf-1-lr3"],
    sources: [
      { label: "CJC-1295 · study abstract and pharmacokinetic estimate", href: "https://pubmed.ncbi.nlm.nih.gov/16352683/" },
    ],
  },
  {
    area: "Peptide identity and evidence",
    slug: "fragment-vs-analog",
    searchDescription: "A fragment comes from a stretch of a parent chain. An analog has a structural change. See how one modified peptide can fit both descriptions.",
    title: "Fragments and analogs",
    question: "Can a peptide be both a fragment and an analog?",
    description: "A fragment identifies a stretch of a parent chain. An analog describes a structural change relative to a reference molecule. A modified stretch can fit both descriptions.",
    reading: "The numbers in growth hormone fragment 176–191 identify positions in the mature hormone. Insulin lispro illustrates a different change. Two neighboring amino acids exchange positions while the chain length stays the same. Neither relationship transfers a clinical finding from one molecule to another.",
    pairs: ["hgh-vs-hgh-fragment-176-191", "insulin-vs-insulin-lispro"],
    sources: [
      { label: "Somatotropin fragment · PubChem record", href: "https://pubchem.ncbi.nlm.nih.gov/compound/16131230" },
    ],
  },
  {
    area: "Peptide identity and evidence",
    slug: "research-use-only",
    searchDescription: "What does “research use only” mean in this catalog? See why diagnostic labeling rules alone cannot establish whether a peptide has approval as a medicine.",
    title: "Research use only across jurisdictions",
    question: "Does “research use only” have the same meaning in every country?",
    description: "In this catalog, the phrase is a filing label. Two diagnostic regulations illustrate why the product category and the manufacturer’s intended use matter. Neither provision determines whether a particular peptide has authorization as a medicine.",
    reading: "The U.S. rule specifies research labeling for certain laboratory-stage diagnostic products without claims of diagnostic effectiveness. The EU regulation excludes research-use products from its scope unless their characteristics and the manufacturer’s intended use specifically point to in vitro diagnostic examination. A clinical paper alone settles neither classification.",
    pairs: ["selank-vs-semax", "bpc-157-vs-tb-500"],
    sources: [
      { label: "United States · 21 CFR 809.10(c)(2)(i)", href: "https://www.law.cornell.edu/cfr/text/21/809.10#c_2_i" },
      { label: "European Union · Regulation 2017/746, Article 1(3)(a)", href: "https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:32017R0746#001.003" },
    ],
  },
  {
    area: "Peptide identity and evidence",
    slug: "reading-registry-records",
    searchDescription: "Compare PubChem CIDs with UniProt accessions. Learn how to check which precursor or processed protein chain a paper studied.",
    title: "Reading a peptide registry record",
    question: "What does a registry identifier actually identify?",
    description: "A PubChem CID points to a compound record. A UniProt accession points to a protein entry that can include a precursor and its processed chains. The identifier alone does not say which chain a paper studied.",
    reading: "Selank and Semax share a three-residue ending but have different PubChem records. For insulin, the mature hormone contains two chains. The registry lookup date records when the catalog consulted the entry. The date of a paper and the date a reviewer checked a passage answer separate questions.",
    pairs: ["selank-vs-semax", "insulin-vs-insulin-lispro"],
    sources: [
      { label: "UniProt · human insulin entry", href: "https://www.uniprot.org/uniprotkb/P01308/entry" },
    ],
  },
  {
    area: "Blood and immunity",
    slug: "blood-cell-protein-modifications",
    searchDescription: "Compare the N-linked carbohydrate chains on darbepoetin alfa with the polyethylene glycol attached to filgrastim in pegfilgrastim.",
    title: "Darbepoetin and pegfilgrastim modifications",
    description: "Darbepoetin alfa and pegfilgrastim illustrate two ways a protein can carry additional material. The labels describe carbohydrate chains in one case and an attached polymer in the other.",
    question: "What does an amino acid count leave out?",
    reading: "Darbepoetin alfa has 165 amino acids and five N-linked carbohydrate chains. Recombinant human erythropoietin has three such chains. For pegfilgrastim, the label identifies filgrastim as the protein and polyethylene glycol as the attached polymer. A sequence length counts amino acids alone. To compare whole molecules, check what else each label includes in its description.",
    pairs: ["darbepoetin-vs-epo", "filgrastim-vs-pegfilgrastim"],
    sources: [
      { label: "DailyMed · Aranesp, section 11", href: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=0fd36cb9-c4f6-4167-93c9-8530865db3f9&version=161" },
      { label: "DailyMed · Neulasta, section 11", href: "https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=fdfe5d72-6b80-435a-afa4-c5d74dd852ce&version=161" },
    ],
  },
  {
    area: "Metabolism and insulin",
    slug: "award-6-noninferiority",
    trials: ["AWARD-6"],
    searchDescription: "Read the AWARD-6 confidence interval for HbA1c change alongside the noninferiority margin for dulaglutide versus liraglutide.",
    title: "Dulaglutide and liraglutide in AWARD-6",
    description: "AWARD-6 compared changes in HbA1c after 26 weeks in people with type 2 diabetes taking metformin. The trial specified how much smaller a reduction with dulaglutide could be and still meet its primary goal.",
    question: "How could AWARD-6 meet its goal when the confidence interval included zero?",
    reading: "The estimated difference in HbA1c change, dulaglutide minus liraglutide, was −0.06 percentage points. The 95% confidence interval ran from −0.19 to 0.07. Its upper end fell below the prespecified noninferiority margin of 0.4 percentage points. The interval also included zero, so the trial left open the possibility of no difference between groups.",
    pairs: ["dulaglutide-vs-liraglutide"],
    sources: [
      { label: "Dungan et al. · PMID 25018121", href: "https://pubmed.ncbi.nlm.nih.gov/25018121/" },
    ],
  },
  {
    area: "Clinical trial methods",
    slug: "constipation-trial-endpoints",
    searchDescription: "How linaclotide and plecanatide trials used weekly bowel movement counts to assess response over 12 weeks.",
    title: "Linaclotide and plecanatide trial endpoints",
    description: "The linaclotide and plecanatide studies tracked complete spontaneous bowel movements over 12 weeks. Their response rates depend on how investigators combined weekly observations.",
    question: "How does a weekly count become a trial response?",
    reading: "In the linaclotide trials, a qualifying week required at least three complete spontaneous bowel movements and at least one more than at baseline. Participants needed nine qualifying weeks out of twelve. The plecanatide study reported the proportion meeting a durable response criterion. Before comparing percentages, check the timing requirements and the placebo response in each study. The trials compared each drug with placebo. None compared the two drugs directly.",
    pairs: ["linaclotide-vs-plecanatide"],
    sources: [
      { label: "Lembo et al. · PMID 21830967", href: "https://pubmed.ncbi.nlm.nih.gov/21830967/" },
      { label: "Miner et al. · PMID 28169285", href: "https://pubmed.ncbi.nlm.nih.gov/28169285/" },
    ],
  },
  {
    area: "Hormones and reproduction",
    slug: "reproductive-study-timing",
    searchDescription: "Compare time to a first period after histrelin implant removal with symptom assessment schedules in leuprolide and nafarelin studies.",
    title: "Histrelin, leuprolide and nafarelin study timelines",
    description: "A study can report how long participants waited for an event or when researchers assessed symptoms. These three papers use months, weeks and days to answer different questions.",
    question: "When does a study duration tell us how long an event took?",
    reading: "After histrelin implant removal, 26 of 30 girls treated for central precocious puberty reached their first period during follow-up. The average of 12.75 months uses the 24 cases with a known month and year. In two endometriosis trials, investigators followed pelvic pain over 48 weeks or compared symptom and sign scores at 90 and 180 days. Those schedules alone cannot tell us when participants first felt relief.",
    pairs: ["histrelin-vs-leuprolide", "leuprolide-vs-nafarelin"],
    sources: [
      { label: "Fisher et al. · PMID 24433825", href: "https://pubmed.ncbi.nlm.nih.gov/24433825/" },
      { label: "Guzick et al. · PMID 21300339", href: "https://pubmed.ncbi.nlm.nih.gov/21300339/" },
      { label: "Cheng et al. · PMID 16038370", href: "https://pubmed.ncbi.nlm.nih.gov/16038370/" },
    ],
  },
  {
    area: "Clinical trial methods",
    slug: "promid-and-clarinet",
    trials: ["PROMID", "CLARINET"],
    title: "Octreotide and lanreotide in PROMID and CLARINET",
    description: "PROMID measured time to tumor progression. CLARINET counted progression or death. The trials also enrolled different groups of patients.",
    question: "Why can’t the CLARINET hazard ratio tell us how many months patients gained in PROMID?",
    reading: "In PROMID, patients with metastatic midgut neuroendocrine tumors had a median time to progression of 14.3 months with octreotide LAR and 6 months with placebo. CLARINET enrolled patients with nonfunctioning neuroendocrine tumors from several sites. Its hazard ratio of 0.47 compares the rate of progression or death with lanreotide versus placebo among patients still at risk over time. That ratio has no unit of time. Neither trial compared the two drugs directly.",
    pairs: ["lanreotide-vs-octreotide"],
    sources: [
      { label: "Rinke et al. · PMID 19704057", href: "https://pubmed.ncbi.nlm.nih.gov/19704057/" },
      { label: "Caplin et al. · PMID 25014687", href: "https://pubmed.ncbi.nlm.nih.gov/25014687/" },
    ],
  },
  {
    area: "Metabolism and insulin",
    slug: "glucagon-crossover-trial",
    title: "Glucagon and insulin in a crossover trial",
    description: "In a study of 75 adults with type 1 diabetes, insulin and glucagon served different purposes. The investigators compared two ways of giving glucagon.",
    question: "Which comparison did the researchers randomize?",
    reading: "Insulin induced the low blood glucose that researchers studied. Each participant received intranasal glucagon at one visit and intramuscular glucagon at another. Randomization determined the order. The investigators counted recovery within 30 minutes if glucose reached 70 mg/dL or rose at least 20 mg/dL from its lowest point. The result describes recovery under the study conditions. It cannot establish how often people recover during emergencies outside the study.",
    pairs: ["glucagon-vs-insulin"],
    sources: [
      { label: "Rickels et al. · PMID 26681725", href: "https://pubmed.ncbi.nlm.nih.gov/26681725/" },
    ],
  },
  {
    area: "Clinical trial methods",
    slug: "weekly-trial-measures",
    title: "Weekly measures in linaclotide and teduglutide trials",
    description: "The linaclotide studies counted qualifying weeks. The teduglutide study measured a weekly volume of fluid and assessed change at two visits.",
    question: "What does a week measure in each trial?",
    reading: "In chronic constipation, the linaclotide trials required participants to meet a bowel movement goal in at least nine of twelve weeks. In short bowel syndrome with intestinal failure, the teduglutide trial tracked parenteral support, the fluid and nutrition patients received through a vein. A response required a reduction of more than 20% in support volume from baseline at both week 20 and week 24. A single measurement at week 24 cannot establish that a participant met both requirements.",
    pairs: ["linaclotide-vs-teduglutide"],
    sources: [
      { label: "Lembo et al. · PMID 21830967", href: "https://pubmed.ncbi.nlm.nih.gov/21830967/" },
      { label: "Jeppesen et al. · PMID 22982184", href: "https://pubmed.ncbi.nlm.nih.gov/22982184/" },
    ],
  },
  {
    area: "Hormones and reproduction",
    slug: "fractures-and-hormone-endpoints",
    trials: ["PROOF"],
    title: "Calcitonin and etelcalcetide trial endpoints",
    description: "The PROOF trial counted new vertebral fractures. Two etelcalcetide trials counted participants whose parathyroid hormone levels fell past a threshold.",
    question: "What does each percentage count in a fracture or hormone study?",
    reading: "In one PROOF comparison, 51 of 287 women in a salmon calcitonin group and 70 of 270 in the placebo group had new vertebral fractures. In the etelcalcetide trials, patients receiving hemodialysis qualified as responders if their mean parathyroid hormone level during weeks 20 to 27 fell more than 30% from baseline. The 30% defines the change required for one person to qualify. It gives no estimate of how many fractures occurred.",
    pairs: ["calcitonin-vs-etelcalcetide"],
    sources: [
      { label: "Chesnut et al. · PMID 10996576", href: "https://pubmed.ncbi.nlm.nih.gov/10996576/" },
      { label: "Block et al. · PMID 28097355", href: "https://pubmed.ncbi.nlm.nih.gov/28097355/" },
    ],
  },
  {
    area: "Clinical trial methods",
    slug: "predictors-and-outcomes",
    title: "Cosyntropin testing and desmopressin trial outcomes",
    description: "One study asked whether a cortisol test could predict a treatment response. Another measured how long participants slept before waking to urinate.",
    question: "How does a predictor differ from an outcome?",
    reading: "In patients with pneumonia, investigators asked whether the effect of prednisone on time to clinical stability varied with cortisol response to cosyntropin. They found no evidence of that interaction. In a Japanese trial of women with nocturia, researchers compared desmopressin with placebo. The time to first awakening to urinate increased significantly, while the difference in the number of nighttime trips did not reach statistical significance. Even within one trial, the answer depends on the outcome.",
    pairs: ["cosyntropin-vs-desmopressin"],
    sources: [
      { label: "Blum et al. · PMID 30485501", href: "https://pubmed.ncbi.nlm.nih.gov/30485501/" },
      { label: "Yamaguchi et al. · PMID 31397969", href: "https://pubmed.ncbi.nlm.nih.gov/31397969/" },
    ],
  },
  {
    area: "Peptide identity and evidence",
    slug: "peptide-sequence-identity",
    title: "Sequence identity in DSIP, Epitalon and AOD-9604",
    description: "DSIP and Epitalon illustrate why residue order matters. AOD-9604 and growth hormone fragment 176–191 show what a length comparison can miss.",
    question: "Can two peptides share amino acids or a chain length and still differ?",
    reading: "DSIP contains all four amino acid types in Epitalon, but they never occur together in the same order. For the growth hormone comparison, start with the mature chain in UniProt. The natural segment from positions 176 through 191 and AOD-9604 each contain 16 residues. The first residue differs. These records support a comparison of molecular identity. They cannot establish whether the peptides have similar effects in people.",
    pairs: ["dsip-vs-epitalon", "aod-9604-vs-hgh-fragment-176-191"],
    sources: [
      { label: "PubChem · DSIP, CID 68816", href: "https://pubchem.ncbi.nlm.nih.gov/compound/68816" },
      { label: "PubChem · Epitalon, CID 219042", href: "https://pubchem.ncbi.nlm.nih.gov/compound/219042" },
      { label: "PubChem · AOD-9604, CID 71300630", href: "https://pubchem.ncbi.nlm.nih.gov/compound/71300630" },
      { label: "UniProt · human growth hormone, P01241", href: "https://www.uniprot.org/uniprotkb/P01241/entry" },
    ],
  },
  {
    area: "Clinical trial methods",
    slug: "primary-endpoint-not-met",
    trials: ["TREAT", "TESTS"],
    title: "When a trial misses its main outcome",
    searchDescription: "What can a trial show when its main result finds no significant difference? Worked examples from TESTS, TREAT and a trial of LL-37.",
    description: "A trial with no significant difference in its main result can still show how large the effect might be, and it can reveal harms. It can also raise new questions, but answering those takes another trial.",
    question: "What can a trial still tell you when its main result shows no difference?",
    reading: "Researchers name a main outcome, called the primary endpoint, before the trial starts. “Not significant” means the results are compatible with no difference. They are usually compatible with a range of other effects too, and the confidence interval shows that range. Each trial below missed its main goal but still taught us something.",
    more: { href: "/null-results", label: "See the figures for more trials like these" },
    examples: [
      { compound: "thymosin-alpha-1", claim: "pmid-39814420", title: "How large could the effect be?",
        text: "TESTS compared thymosin alpha-1 with placebo in 1,089 adults with sepsis. By day 28, 23.4% had died with the drug and 24.1% with placebo. A hazard ratio compares death rates over time, and 1 means no difference. The corrected hazard ratio was 0.97, with a 95% confidence interval from 0.76 to 1.24. That range runs from a 24% lower death rate to a 24% higher one. The trial found no clear benefit, but it could not rule out a modest benefit or a modest harm." },
      { compound: "darbepoetin", claim: "pmid-19880844", title: "Did the trial find a harm?",
        text: "TREAT compared darbepoetin alfa with placebo in 4,038 people with type 2 diabetes, chronic kidney disease and anemia. It had two main outcomes. One was death or a cardiovascular event, and the other was death or end-stage kidney disease. Neither differed significantly. But 101 of 2,012 people assigned to darbepoetin alfa had a stroke, compared with 53 of 2,026 assigned to placebo. The hazard ratio was 1.92, with a 95% confidence interval from 1.38 to 2.68. The whole range is above 1, so it points to a higher risk of stroke." },
      { compound: "ll-37", claim: "pmid-34687253", title: "Did it raise a new question?",
        text: "Researchers tested two strengths of LL-37 on slow-healing venous leg ulcers. Across all participants, neither healed ulcers significantly better than placebo. The researchers then looked only at people with large ulcers and reported better healing with LL-37. They ran that analysis after the trial, so it can suggest an idea but can’t confirm it. The authors call for another trial to test it." },
    ],
    checks: [
      "Find the main outcome in the methods. Check that it matches the one in the trial’s registry entry.",
      "Read the confidence interval as well as the P value. Does it include effects large enough to matter?",
      "Look at the harms, even when the main result shows no difference.",
      "For any subgroup or secondary result, check whether it was planned before the trial began.",
    ],
    pairs: ["ll-37-vs-thymosin-alpha-1"],
    sources: [
      { label: "Wu et al. · TESTS · PMID 39814420", href: "https://pubmed.ncbi.nlm.nih.gov/39814420/" },
      { label: "BMJ · TESTS correction", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12123687/" },
      { label: "Pfeffer et al. · TREAT · PMID 19880844", href: "https://pubmed.ncbi.nlm.nih.gov/19880844/" },
      { label: "Mahlapuu et al. · LL-37 · PMID 34687253", href: "https://pubmed.ncbi.nlm.nih.gov/34687253/" },
    ],
  },
  {
    area: "Clinical trial methods",
    slug: "no-difference-vs-equivalence",
    title: "No significant difference or equivalent?",
    searchDescription: "Why a nonsignificant difference does not show that two drugs match, with examples from studies of Selank, leuprolide and GHK-Cu.",
    description: "A nonsignificant result means a study could not rule out chance as the reason for the difference it saw. It doesn’t show that two drugs match, because the same data may also fit a difference large enough to matter.",
    question: "Why does a nonsignificant difference not show that two drugs match?",
    reading: "What a trial can show depends on how it was designed. A superiority trial asks whether one treatment is better than another. A noninferiority trial asks whether a treatment is worse by no more than a set margin. An equivalence trial asks whether the difference stays within a margin in both directions. Researchers must choose the margin before the trial. A superiority trial that finds no significant difference hasn’t answered either of the other two questions.",
    more: { href: "/topics/award-6-noninferiority", label: "See how AWARD-6 met a noninferiority margin" },
    examples: [
      { compound: "selank", claim: "pmid-26356395", title: "A 17-point gap that was not significant",
        text: "An open study compared Selank plus phenazepam with phenazepam alone in 70 people with anxiety and related disorders. At day 14, 40% of the combination group and 23% of the other group met the study’s response criterion. That is a gap of 17 percentage points, but it was not statistically significant (P = 0.14). The two results don’t match. The study just couldn’t tell whether the gap was real or due to chance." },
      { compound: "leuprolide", claim: "pmid-21300339", title: "A conclusion that goes further than the test",
        text: "A trial of 47 women with endometriosis pain compared continuous birth control pills with leuprolide plus a hormone called norethindrone acetate. Pain scores fell in both groups, and the falls did not differ significantly. The abstract concludes that the treatments “appear to be equally effective.” But it gives no margin and no confidence interval for the difference. Without them, a reader can’t tell how far apart the treatments might be." },
      { compound: "ghk-cu", claim: "pmid-16847171", title: "Too few people to tell",
        text: "After laser skin treatment, people were assigned to skin care with or without GHK-Cu. Only 13 completed the study. Researchers found no significant difference in how soon the redness cleared. A study this small can easily miss a real difference, so it can’t show that the two regimens work equally well." },
    ],
    checks: [
      "Look in the methods for the word superiority, noninferiority or equivalence.",
      "If a paper says two treatments match, find the margin. Check that it was set before the trial and that the authors explain why they chose it.",
      "Compare the whole confidence interval with that margin. A P value above 0.05 is not enough.",
      "Check how many people took part and how many finished.",
    ],
    pairs: ["leuprolide-vs-nafarelin", "ll-37-vs-selank"],
    sources: [
      { label: "Medvedev et al. · Selank · PMID 26356395", href: "https://pubmed.ncbi.nlm.nih.gov/26356395/" },
      { label: "Guzick et al. · Leuprolide · PMID 21300339", href: "https://pubmed.ncbi.nlm.nih.gov/21300339/" },
      { label: "Miller et al. · GHK-Cu · PMID 16847171", href: "https://pubmed.ncbi.nlm.nih.gov/16847171/" },
    ],
  },
  {
    area: "Clinical trial methods",
    slug: "corrected-trial-reports",
    trials: ["TESTS"],
    title: "When a journal corrects a study",
    searchDescription: "Does a journal correction change what a study found? Worked examples from the TESTS sepsis trial, the first Humanin paper and PRISMS.",
    description: "Sometimes, but you have to read the notice to know. A correction can change a number, change what the authors say the result means, or fix a detail that affects neither.",
    question: "Does a journal correction change what a study found?",
    reading: "Journals publish a correction, also called an erratum, when a paper contains an error that needs fixing. The notice often appears separately from the paper, so a reader can miss it. A correction is not a retraction. A retraction tells readers not to rely on the paper, while a corrected paper still stands with the changes made. The three examples below show a changed figure, a changed interpretation and a notice we could not read.",
    more: { href: "/compounds/interferon-beta#lesson", label: "Practice checking a correction with the PRISMS lesson" },
    examples: [
      { compound: "thymosin-alpha-1", claim: "pmid-39814420", title: "The figure changed, but the conclusion didn’t",
        text: "TESTS compared thymosin alpha-1 with placebo in adults with sepsis. The BMJ first reported a hazard ratio of 0.99 for death within 28 days, with a 95% confidence interval from 0.77 to 1.27. The authors later recovered survival data for nine people who had been counted as lost to follow-up. The corrected hazard ratio is 0.97, with an interval from 0.76 to 1.24. Both intervals include 1, so neither version shows a clear survival benefit. The PubMed abstract still gives the older figures." },
      { compound: "humanin", claim: "humanin-correction", title: "The meaning changed",
        text: "In 2001, researchers described a DNA sequence that could code for a small peptide, which they named Humanin. Their correction fixed two swapped letters in a database accession number. It also said the paper should have discussed how closely the sequence matched mitochondrial RNA. The authors wrote that there was no proof the body produces the peptide. The correction didn’t change the cell experiments. It changed what a reader could conclude from them." },
      { compound: "interferon-beta", claim: "pmid-9820297", title: "We couldn’t read the notice",
        text: "PRISMS tested interferon beta-1a in people with multiple sclerosis. PubMed lists a 1999 correction, but we couldn’t open its text. We checked the figures we quote against another source instead. The abstract and the U.S. label for Rebif both report an average of 1.82 and 1.73 relapses over two years in the two treatment groups, and 2.56 with placebo. That supports those three numbers. It doesn’t tell us what the correction changed." },
    ],
    checks: [
      "Look for a correction or retraction link on the paper’s PubMed page and on the journal’s own page.",
      "Read the notice itself. Find out which number, figure or sentence it changes.",
      "Check whether the figure you want to quote is the one that changed. If it is, use the corrected version and say so.",
      "Compare the abstract with the current full article. An abstract may still show the older figure.",
    ],
    pairs: ["humanin-vs-thymosin-alpha-1"],
    sources: [
      { label: "Wu et al. · TESTS · PMID 39814420", href: "https://pubmed.ncbi.nlm.nih.gov/39814420/" },
      { label: "BMJ · TESTS correction", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12123687/" },
      { label: "Hashimoto et al. · Humanin · PMID 11371646", href: "https://pubmed.ncbi.nlm.nih.gov/11371646/" },
      { label: "PNAS · Humanin correction", href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC60143/" },
      { label: "PRISMS Study Group · PMID 9820297", href: "https://pubmed.ncbi.nlm.nih.gov/9820297/" },
      { label: "DailyMed · Rebif, Table 4", href: "https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=c6fcb5d2-8fcd-44fa-a838-b84ee5f44f0f" },
    ],
  },
];

function guideExample({ compound, claim, ...example }: NonNullable<Guide["examples"]>[number]) {
  const record = getCompound(compound);
  if (!record || !citedClaims(record).some(({ id }) => id === claim)) throw new Error(`Missing guide claim: ${compound}#${claim}`);
  return { ...example, record, claim, href: `/compounds/${compound}#claim-${claim}` };
}

export const guides = topics.map(topic => {
  const examples = (topic.examples ?? []).map(guideExample);
  const comparisons = topic.pairs.map(key => {
    const [first, second] = key.split("-vs-").map(getCompound);
    if (!first || !second || !isReviewedPair(first, second) || !featuredPairs[key]) {
      throw new Error(`Missing guide comparison: ${key}`);
    }
    return { key, first, second };
  });
  // Every record the guide links to, from its examples and its comparisons.
  const records = [...new Set([
    ...examples.map(({ record }) => record),
    ...comparisons.flatMap(({ first, second }) => [first, second]),
  ])];
  return { ...topic, path: `/topics/${topic.slug}`, examples, comparisons, records };
});

// Only include trials discussed in the guide or its embedded comparisons.
export function guideSearchTerms(guide: typeof guides[number]) {
  const names = guide.records.flatMap(record => [record.name, ...record.aliases]);
  return [...new Set([guide.area, ...(guide.trials ?? []), ...names])].join(" ");
}

export const featuredGuideSlugs = new Set(["insulin-trial-endpoints", "metabolic-trial-design", "fragment-vs-analog"]);

export function guideGroups() {
  return guideAreas.map(area => ({
    area,
    entries: guides.filter(guide => guide.area === area)
      .sort((a, b) => a.title.localeCompare(b.title, "en"))
      .map(guide => ({
        title: guide.title, question: guide.question, path: guide.path, terms: guideSearchTerms(guide),
      })),
  }));
}

// Guides can share a research question even when they cover different compounds.
const readingGroups = [
  ["corrected-trial-reports", "primary-endpoint-not-met", "no-difference-vs-equivalence"],
  ["corrected-trial-reports", "reading-registry-records"],
  ["primary-endpoint-not-met", "no-difference-vs-equivalence", "award-6-noninferiority"],
  ["promid-and-clarinet", "endocrine-trial-definitions"],
  ["glucagon-crossover-trial", "insulin-trial-endpoints"],
  ["weekly-trial-measures", "constipation-trial-endpoints"],
  ["fractures-and-hormone-endpoints", "phosphate-hormones"],
  ["predictors-and-outcomes", "endocrine-trial-definitions"],
  ["peptide-sequence-identity", "reading-registry-records"],
  ["blood-cell-protein-modifications", "blood-cell-colonies"],
  ["award-6-noninferiority", "metabolic-trial-design"],
  ["constipation-trial-endpoints", "endocrine-trial-definitions"],
  ["reproductive-study-timing", "reproductive-peptides"],

  ["ferritin-subunits", "mitochondrial-iron-storage", "iron-binding-capacity"],
  ["adult-hemoglobin", "hemoglobin-and-myoglobin", "muscle-and-brain-globins"],
  ["superoxide-dismutase-locations", "superoxide-and-peroxide"],
  ["albumin-and-vitamin-d", "thyroid-hormone-carriers", "apolipoproteins"],
  ["cardiac-troponin-subunits", "muscle-and-brain-globins"],
  ["blood-cell-colonies", "blood-cell-development", "immune-signaling"],
  ["nt3-and-nt4", "neurotrophins"],
  ["vascular-growth-factor-isoforms", "acidic-and-basic-fgf", "growth-factors"],
  ["igf-binding-proteins", "fragments-and-variants", "growth-factors"],
  ["glucose-uptake-and-tolerance", "adipokines"],
  ["amh-and-shbg", "reproductive-hormone-precursors", "reproductive-peptides"],
  ["renin-and-angiotensinogen", "reproductive-hormone-precursors"],
  ["phosphate-hormones", "acidic-and-basic-fgf"],
  ["insulin-analogs", "insulin-time-action", "insulin-trial-endpoints"],
  ["melanocortin-agonists", "fragment-vs-analog", "reading-registry-records", "vascular-signaling-and-melanocortins"],
  ["superoxide-and-peroxide", "superoxide-dismutase-locations", "vascular-signaling-and-melanocortins"],
  ["mitochondrial-peptides", "mitochondrial-iron-storage"],
  ["glp-1-agonists", "incretin-sequences", "metabolic-trial-design"],
  ["growth-hormone-secretagogues", "ghrh-vs-ghrp", "growth-hormone-sequences", "peptide-half-life"],
  ["research-peptides", "research-use-only", "reading-registry-records"],
  ["endocrine-trial-definitions", "metabolic-trial-design", "insulin-trial-endpoints"],
  ["fragment-vs-analog", "fragments-and-variants"],
];

export function relatedGuides(slug: string) {
  const related = new Set(readingGroups.filter(group => group.includes(slug)).flat());
  return guides.filter(guide => guide.slug !== slug && related.has(guide.slug));
}
