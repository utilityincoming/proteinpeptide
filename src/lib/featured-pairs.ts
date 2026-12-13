// The two citations follow the canonical slug order. Reuse claim IDs so a
// comparison cannot silently drift away from the underlying monographs.
export const featuredPairs: Record<string, {
  question: string;
  answer: string;
  citations: [string, string];
}> = {
  "cetrorelix-vs-oxytocin": {
    question: "Which sequence contains a disulfide ring?",
    answer: "Oxytocin folds back on itself through a bond between cysteines 1 and 6. Proline, leucine and glycinamide form its three-residue tail. Cetrorelix has no cysteines. Its sixth position contains D-citrulline, and its ten-residue chain ends in D-alaninamide.",
    citations: ["cetrorelix-backbone", "oxytocin-backbone"],
  },
  "ganirelix-vs-oxytocin": {
    question: "Why do positions 6 and 8 look different in these two peptides?",
    answer: "Ganirelix uses the same modified amino acid twice. Diethylhomoarginine has the D configuration at position 6 and the L configuration at 8. Oxytocin has a cysteine at 6 that closes a disulfide ring and a leucine at 8 outside the ring.",
    citations: ["ganirelix-backbone", "oxytocin-backbone"],
  },
  "cetrorelix-vs-goserelin": {
    question: "Which residues flank the shared Leu–Arg–Pro segment?",
    answer: "The sequences agree at positions 7 through 9. In cetrorelix, D-citrulline precedes that segment and D-alaninamide follows it. Goserelin places O-tert-butyl-D-serine before the segment and azaglycinamide at the end.",
    citations: ["cetrorelix-backbone", "goserelin-backbone"],
  },
  "ganirelix-vs-goserelin": {
    question: "Do the two ten-residue sequences share an arginine at position 8?",
    answer: "Goserelin has arginine between leucine and proline. In ganirelix that position holds L-diethylhomoarginine, a modified residue. Its D counterpart also appears two positions earlier, where goserelin carries a modified serine.",
    citations: ["ganirelix-backbone", "goserelin-backbone"],
  },
  "cetrorelix-vs-leuprolide": {
    question: "Why is leuprolide one residue shorter?",
    answer: "Both chains reach proline at position 9. Leuprolide ends there with an N-ethylamide group on proline. Cetrorelix continues to a tenth residue, D-alaninamide. The ethyl group on leuprolide contributes no additional amino acid.",
    citations: ["cetrorelix-backbone", "leuprolide-backbone"],
  },
  "ganirelix-vs-leuprolide": {
    question: "Which peptide has consecutive leucines of opposite configuration?",
    answer: "Leuprolide has D-leucine followed by L-leucine at positions 6 and 7. Ganirelix keeps leucine at 7, between the D and L forms of diethylhomoarginine. Reading just the seventh position misses both differences.",
    citations: ["ganirelix-backbone", "leuprolide-backbone"],
  },
  "cetrorelix-vs-histrelin": {
    question: "Where does histrelin contain histidine?",
    answer: "Histrelin has histidine at position 2 and N-benzyl-D-histidine at 6. The corresponding positions in cetrorelix are 4-chloro-D-phenylalanine and D-citrulline. The intervening Ser–Tyr pair at positions 4 and 5 is shared.",
    citations: ["cetrorelix-backbone", "histrelin-backbone"],
  },
  "ganirelix-vs-histrelin": {
    question: "How do the first three residues differ?",
    answer: "Histrelin opens with pyroglutamate, histidine and tryptophan. Ganirelix begins with three D residues, an acetylated naphthylalanine followed by chlorophenylalanine and pyridylalanine. The first identical residue in the two sequences is serine at position 4.",
    citations: ["ganirelix-backbone", "histrelin-backbone"],
  },
  "cetrorelix-vs-triptorelin": {
    question: "Does triptorelin use the same form of tryptophan twice?",
    answer: "Triptorelin contains L-tryptophan at position 3 and D-tryptophan at 6. Cetrorelix has a pyridylalanine derivative at 3 and D-citrulline at 6. Neither of those residues is tryptophan.",
    citations: ["cetrorelix-backbone", "triptorelin-backbone"],
  },
  "ganirelix-vs-triptorelin": {
    question: "Which positions match in the second half of the chains?",
    answer: "Only leucine at 7 and proline at 9 match between positions 6 and 10. Triptorelin has D-tryptophan, arginine and glycinamide at 6, 8 and 10. Ganirelix has two forms of diethylhomoarginine and a terminal D-alaninamide at those positions.",
    citations: ["ganirelix-backbone", "triptorelin-backbone"],
  },
  "cetrorelix-vs-nafarelin": {
    question: "Is D-2-naphthylalanine in the same position?",
    answer: "Cetrorelix starts with acetylated D-2-naphthylalanine. Nafarelin places D-2-naphthylalanine at position 6, just after tyrosine. The matching abbreviation D-2-Nal therefore identifies a residue at different locations in the two chains.",
    citations: ["cetrorelix-backbone", "nafarelin-backbone"],
  },
  "ganirelix-vs-nafarelin": {
    question: "What follows the shared Ser–Tyr pair?",
    answer: "In nafarelin, D-2-naphthylalanine follows Tyr5 and leads into Leu–Arg–Pro. Ganirelix places D-diethylhomoarginine directly after Tyr5. Its naphthylalanine is instead at the acetylated start of the chain.",
    citations: ["ganirelix-backbone", "nafarelin-backbone"],
  },
  "insulin-aspart-vs-lixisenatide": {
    question: "Where are the lysines near the ends of the chains?",
    answer: "The final three residues of insulin aspart’s B chain are aspartic acid, lysine and threonine. That puts LysB29 one position before the end. Lixisenatide ends with six consecutive lysines at positions 39 through 44, with the last one amidated.",
    citations: ["insulin-aspart-backbone", "lixisenatide-backbone"],
  },
  "insulin-glulisine-vs-lixisenatide": {
    question: "How does the placement of lysine distinguish the two sequences?",
    answer: "Insulin glulisine has a lysine near the start of its B chain at B3. Glutamic acid occupies B29, just before the terminal threonine. In lixisenatide a stretch of six lysines forms the end of a single 44-residue chain.",
    citations: ["insulin-glulisine-backbone", "lixisenatide-backbone"],
  },
  "glucagon-vs-insulin-aspart": {
    question: "Does position 28 refer to the same residue?",
    answer: "Position 28 in glucagon is asparagine, the penultimate residue of its single chain. B28 in insulin aspart is aspartic acid, followed by lysine and threonine. The B prefix identifies which of insulin’s two chains supplies the numbering.",
    citations: ["glucagon-backbone", "insulin-aspart-backbone"],
  },
  "glucagon-vs-insulin-glulisine": {
    question: "Why does threonine have two different terminal numbers?",
    answer: "Glucagon begins with histidine and ends at Thr29. The B chain of insulin glulisine begins with phenylalanine and ends at ThrB30, immediately after GluB29. The separate 21-residue A chain has its own numbering.",
    citations: ["glucagon-backbone", "insulin-glulisine-backbone"],
  },
  "insulin-aspart-vs-liraglutide": {
    question: "How does the chemistry at lysine differ?",
    answer: "Liraglutide carries a palmitoyl group through a glutamyl spacer on the twentieth residue of its 31-residue backbone. In insulin aspart, the lysine at B29 follows the aspartic acid that distinguishes position B28. The B-chain sequence ends one residue later.",
    citations: ["insulin-aspart-backbone", "liraglutide-backbone"],
  },
  "insulin-glulisine-vs-liraglutide": {
    question: "Does a lysine symbol capture the full molecule?",
    answer: "In glulisine, the letter K at B3 identifies lysine between valine and glutamine. In liraglutide, K at chain position 20 also marks the attachment site for a glutamyl spacer and palmitoyl group. A one-letter sequence alone leaves out that attachment.",
    citations: ["insulin-glulisine-backbone", "liraglutide-backbone"],
  },
  "dulaglutide-vs-insulin-aspart": {
    question: "What does a two-chain structure mean for each record?",
    answer: "Dulaglutide repeats the same 275-residue sequence twice, with corresponding cysteines linking the subunits at positions 55 and 58. Insulin aspart has two distinct sequences of 21 and 30 residues. Only the longer one contains the AspB28 site.",
    citations: ["dulaglutide-backbone", "insulin-aspart-backbone"],
  },
  "dulaglutide-vs-insulin-glulisine": {
    question: "Can the two subunits be compared by the same position numbers?",
    answer: "In dulaglutide, both subunits have glutamic acid at residue 3 and repeat the same sequence throughout. In glulisine, A3 is valine and B3 is lysine. Counting two chains in each record conceals the difference between repeated and distinct chains.",
    citations: ["dulaglutide-backbone", "insulin-glulisine-backbone"],
  },
  "insulin-degludec-vs-insulin-detemir": {
    question: "Why does the alignment show identical sequences?",
    answer: "The two analogs share a 21-residue A chain and a 29-residue B chain. They differ at the attachment to the final lysine. Degludec carries a C16 diacid through a glutamyl linker, while detemir carries a myristoyl group. The alignment counts amino acids only.",
    citations: ["insulin-degludec-backbone", "insulin-detemir-backbone"],
  },
  "filgrastim-vs-pegfilgrastim": {
    question: "Does pegylation add amino acids?",
    answer: "Both registered chains have 175 residues and begin with methionine. In pegfilgrastim that methionine carries polyethylene glycol. The polymer changes the molecular structure while leaving every position in the protein sequence unchanged.",
    citations: ["filgrastim-backbone", "pegfilgrastim-backbone"],
  },
  "calcitonin-vs-teriparatide": {
    question: "Can the vertebral fracture results be compared directly?",
    answer: "PROOF reported 51 new vertebral fracture cases among 287 women in one nasal salmon calcitonin arm and 70 among 270 with placebo. The separate parathyroid hormone (1–34) trial reported 5% and 4% in its two active groups and 14% with placebo. Each trial had its own control group. Neither compared these peptides directly.",
    citations: ["pmid-10996576", "pmid-11346808"],
  },
  "lanreotide-vs-octreotide": {
    question: "What differs outside the disulfide bridge?",
    answer: "Both octapeptides have a bridge between cysteines 2 and 7. Lanreotide begins with D-2-naphthylalanine and ends with threoninamide. Octreotide has D-phenylalanine at the first position and threoninol, an amino alcohol, at the last.",
    citations: ["lanreotide-backbone", "octreotide-backbone"],
  },
  "darbepoetin-vs-epo": {
    question: "Why does the reference show 166 positions for erythropoietin?",
    answer: "The human UniProt annotation includes the arginine at precursor position 193. The registered darbepoetin alfa sequence ends in aspartic acid at position 165. The extra position in this alignment reflects the choice of reference chain. It cannot establish the length of every processed erythropoietin product.",
    citations: ["darbepoetin-backbone", "epo-backbone"],
  },
  "igf-1-vs-igf-1-des": {
    question: "Where do the three missing residues fall?",
    answer: "The human IGF-I sequence begins Gly–Pro–Glu–Thr. The bovine reference segment used here for DES starts with the threonine at precursor position 53. Its 67 residues match positions 4 through 70 of the displayed human chain.",
    citations: ["igf-1-backbone", "igf-1-des-backbone"],
  },
  "histrelin-vs-leuprolide": {
    question: "How many backbone positions differ?",
    answer: "Eight of the nine positions match, including the terminal proline N-ethylamide. Position 6 contains N-benzyl-D-histidine in histrelin and D-leucine in leuprolide. The D prefix describes the configuration shared by two different residues.",
    citations: ["histrelin-backbone", "leuprolide-backbone"],
  },
  "nafarelin-vs-triptorelin": {
    question: "Which substitution separates these decapeptides?",
    answer: "Nafarelin has D-2-naphthylalanine between Tyr5 and Leu7. Triptorelin has D-tryptophan there. The other nine positions match, from the initial pyroglutamate through the glycinamide terminus.",
    citations: ["nafarelin-backbone", "triptorelin-backbone"],
  },
  "abaloparatide-vs-teriparatide": {
    question: "Was ACTIVE designed to establish superiority over teriparatide?",
    answer: "ACTIVE included an open-label teriparatide arm, but its primary fracture comparison was abaloparatide versus placebo. Both active groups had fewer new vertebral fractures than placebo. Those findings alone cannot rank the two peptides.",
    citations: ["pmid-27533157", "pmid-27533157"],
  },
  "insulin-aspart-vs-insulin-glulisine": {
    question: "What did the pump crossover trial find?",
    answer: "Participants used aspart, glulisine and lispro in separate periods. Endpoint HbA1c did not differ across periods. The primary analysis concerned unexplained hyperglycemia or perceived infusion set occlusion, a separate question from average glycemia.",
    citations: ["pmid-21457066", "pmid-21457066"],
  },
  "insulin-detemir-vs-insulin-glargine": {
    question: "How did HbA1c change over 52 weeks?",
    answer: "In the same type 2 diabetes trial, mean HbA1c fell from 8.6% to 7.2% with detemir and to 7.1% with glargine. The investigators found no significant between-group difference. These values describe glycemia, not cardiovascular events.",
    citations: ["pmid-18204830", "pmid-18204830"],
  },
  "exenatide-vs-lixisenatide": {
    question: "Were the cardiovascular studies head-to-head?",
    answer: "EXSCEL compared extended-release exenatide with placebo. ELIXA compared lixisenatide with placebo after a recent acute coronary event. The placebo event rates were 12.2% and 13.2%, respectively. These separate trials cannot establish a difference between the peptides.",
    citations: ["pmid-28910237", "pmid-26630143"],
  },
  "goserelin-vs-triptorelin": {
    question: "Did the trials use the same definition of ovarian recovery?",
    answer: "The goserelin analysis classified ovarian failure at two years using menstrual history and follicle-stimulating hormone levels. The triptorelin report estimated menstrual resumption over five years. The two percentages cannot be treated as complementary measures.",
    citations: ["pmid-25738668", "pmid-26720025"],
  },
  "linaclotide-vs-plecanatide": {
    question: "What did the constipation trials count?",
    answer: "The linaclotide trials required both a minimum frequency of complete spontaneous bowel movements and an increase over baseline in at least nine of twelve weeks. The plecanatide trial used its own durable response definition. Each comparison was against placebo.",
    citations: ["pmid-21830967", "pmid-28169285"],
  },
  "lanreotide-vs-pasireotide": {
    question: "Which outcomes did the studies track?",
    answer: "CLARINET followed time to tumor progression or death with lanreotide in enteropancreatic neuroendocrine tumors. The pasireotide study in Cushing’s disease tracked urinary free cortisol. A change in cortisol cannot serve as a tumor survival estimate.",
    citations: ["pmid-25014687", "pmid-22397653"],
  },
  "hgh-vs-hgh-fragment-176-191": {
    question: "Can the fragment study explain the human growth hormone findings?",
    answer: "The human study tracked serum IGF-I after growth hormone continuation or cessation in adolescents with deficiency. The synthetic fragment study reported a brief blood glucose rise in rats. The molecule, species and endpoint all differ.",
    citations: ["pmid-15292323", "pmid-645904"],
  },
  "igf-1-des-vs-igf-1-lr3": {
    question: "Did the two studies measure the same property?",
    answer: "The des(1–3)IGF-I tracer study examined plasma clearance in rats. The Long R3 IGF-I study measured relative kidney weight in guinea pigs. Neither result establishes comparative growth effects in people.",
    citations: ["pmid-2005410", "pmid-7561636"],
  },
  "igf-1-vs-igf-1-lr3": {
    question: "Does the pediatric growth study apply to Long R3 IGF-I?",
    answer: "The pediatric study measured height velocity during recombinant human IGF-I exposure. The Long R3 IGF-I experiment measured relative kidney weight in guinea pigs. Neither study establishes a height outcome for Long R3 IGF-I in children.",
    citations: ["pmid-17192294", "pmid-7561636"],
  },
  "becaplermin-vs-egf": {
    question: "Can the wound closure percentages be compared directly?",
    answer: "Each study used its own placebo group. Complete closure in the becaplermin study’s placebo arm was 35%, while complete healing in the EGF study’s placebo arm was 50.6%. Comparing the active arms across these trials would ignore differences in their controls.",
    citations: ["pmid-9589248", "pmid-29902542"],
  },
  "egf-vs-follistatin": {
    question: "Which study evaluated an administered growth factor?",
    answer: "The EGF trial compared topical recombinant EGF with placebo in people with diabetic foot ulcers. The follistatin study examined secretion by the liver at rest and during exercise. It cannot estimate an effect of administering follistatin.",
    citations: ["pmid-29902542", "pmid-26652766"],
  },
  "becaplermin-vs-palifermin": {
    question: "Which tissue did each study assess?",
    answer: "The becaplermin study assessed closure of existing lower-extremity ulcers. The palifermin study counted cases of severe oral mucositis during intensive cancer treatment. A higher percentage of closure and a lower incidence of mucositis describe different outcomes.",
    citations: ["pmid-9589248", "pmid-15602019"],
  },
  "cetrorelix-vs-ganirelix": {
    question: "How often did premature LH surges occur?",
    answer: "In the same randomized study of 185 participants, neither group had an observed premature luteinizing hormone surge. That finding alone cannot establish equal pregnancy rates.",
    citations: ["pmid-16009165", "pmid-16009165"],
  },
  "ganirelix-vs-kisspeptin-10": {
    question: "Did both studies measure the same LH response?",
    answer: "The ganirelix trial counted premature luteinizing hormone surges during ovarian stimulation. The kisspeptin-10 investigators measured acute hormone secretion in women across different hormonal contexts. A change in secretion need not meet a protocol’s definition of a surge.",
    citations: ["pmid-16009165", "pmid-22956346"],
  },
  "kisspeptin-10-vs-oxytocin": {
    question: "What did the human studies measure?",
    answer: "The kisspeptin-10 study measured an acute luteinizing hormone response. The oxytocin trial assessed postpartum blood loss and additional uterotonic use after vaginal birth. Neither endpoint measures the chance of conception.",
    citations: ["pmid-22956346", "pmid-29949473"],
  },
  "interferon-alfa-vs-interferon-beta": {
    question: "Does relapse mean the same thing in both trials?",
    answer: "ECOG E1684 measured time without melanoma recurrence after surgery with interferon alfa-2b or observation. PRISMS counted multiple sclerosis relapses over two years with interferon beta-1a or placebo. The trials cannot rank the two interferons.",
    citations: ["pmid-8558223", "pmid-9820297"],
  },
  "insulin-degludec-vs-insulin-glargine": {
    question: "Did DEVOTE show cardiovascular superiority?",
    answer: "DEVOTE met its noninferiority criterion for degludec versus glargine. The hazard ratio for a first major cardiovascular event was 0.91, with a 95% confidence interval of 0.78–1.06. The interval includes 1, so the trial did not demonstrate superiority.",
    citations: ["pmid-28605603", "pmid-28605603"],
  },
  "insulin-aspart-vs-insulin-lispro": {
    question: "What occupies B28 in each analog?",
    answer: "Aspart has aspartic acid at position 28 of the B chain. Lispro has lysine at B28 and proline at B29, reversing the order of those two residues in human insulin.",
    citations: ["aspart-b28", "insulin-lispro-identity"],
  },
  "afamelanotide-vs-bremelanotide": {
    question: "What did participants report in the clinical trials?",
    answer: "The afamelanotide trials measured time in sunlight without pain in erythropoietic protoporphyria. The bremelanotide trials assessed sexual desire in premenopausal women with hypoactive sexual desire disorder. These studies answer different clinical questions.",
    citations: ["pmid-26132941", "pmid-31599840"],
  },
  "bremelanotide-vs-setmelanotide": {
    question: "How did the trial designs differ?",
    answer: "The bremelanotide trials compared desire scores against placebo. The primary setmelanotide analysis counted participants who reached a weight change threshold relative to their own baseline in two genetic obesity cohorts. A baseline comparison alone cannot isolate a placebo-adjusted effect.",
    citations: ["pmid-31599840", "pmid-33137293"],
  },
  "humanin-vs-shlp2": {
    question: "Did the two peptides change together after exercise?",
    answer: "In the same ten men, plasma Humanin rose after high-intensity interval exercise. The investigators did not observe a corresponding increase in plasma SHLP2. This comparison concerns a short-term response to exercise.",
    citations: ["pmid-32271093", "pmid-32271093"],
  },
  "humanin-vs-mots-c": {
    question: "What did the two exercise studies have in common?",
    answer: "Separate studies reported rises in Humanin and MOTS-c in skeletal muscle and circulation after exercise. Both measured peptides produced by the body. Neither study compared the effects of administering the two peptides to people.",
    citations: ["pmid-32271093", "pmid-33473109"],
  },
  "mots-c-vs-shlp2": {
    question: "Which models supplied the metabolic findings?",
    answer: "The MOTS-c study examined insulin resistance in mice fed a high-fat diet. The SHLP2 experiment measured differentiation of cultured preadipocytes. These endpoints cannot establish a relative effect on human metabolism.",
    citations: ["pmid-25738459", "pmid-27070352"],
  },
  "semaglutide-vs-survodutide": {
    question: "Does the same 14.9% figure mean the same result?",
    answer: "STEP 1 reported a mean 14.9% weight decrease at 68 weeks with semaglutide. The largest mean decrease among survodutide groups was 14.9% at 46 weeks in a separate phase 2 analysis. Matching numbers do not establish equivalent effects.",
    citations: ["semaglutide-step1", "pmid-38330987"],
  },
  "mazdutide-vs-semaglutide": {
    question: "How did weight change in the placebo groups?",
    answer: "Mean weight rose 1.0% by week 24 in the mazdutide study’s placebo group and fell 2.4% by week 68 in the STEP 1 placebo group. Comparing the active groups alone would ignore both the different follow-up times and the changes in their respective controls.",
    citations: ["pmid-38092790", "semaglutide-step1"],
  },
  "cjc-1295-vs-ghrp-6": {
    question: "Can the hormone responses be ranked?",
    answer: "The CJC-1295 studies followed the duration of a rise in mean growth hormone in healthy adults. The GHRP-6 paper reported a peak response in people with macroprolactinomas. Duration and peak concentration cannot be ranked on a single scale.",
    citations: ["pmid-16352683", "pmid-9509075"],
  },
  "ghrp-6-vs-ipamorelin": {
    question: "Did both human studies measure growth hormone release as the outcome?",
    answer: "The GHRP-6 study reported peak growth hormone in a pituitary disorder. The ipamorelin trial assessed time to the first tolerated solid meal after bowel surgery. The latter endpoint cannot establish relative growth hormone release.",
    citations: ["pmid-9509075", "pmid-25331030"],
  },
  "ghk-cu-vs-tb-500": {
    question: "Which molecule produced the fibroblast finding?",
    answer: "The GHK-Cu study reported increased collagen synthesis in culture. In the TB-500 wound assay, only the shorter metabolite Ac-LKKTE showed significant activity against control. Assigning that finding to intact TB-500 would change the identity of the tested molecule.",
    citations: ["pmid-3169264", "pmid-38382158"],
  },
  "bpc-157-vs-ghk-cu": {
    question: "Did both studies measure wound closure?",
    answer: "The BPC-157 telephone survey asked about knee pain and had no placebo group. The randomized GHK-Cu study measured plantar ulcer closure against a vehicle control. A report of pain improvement cannot establish tissue closure.",
    citations: ["pmid-34324435", "pmid-17147644"],
  },
  "selank-vs-semax": {
    question: "Which residues do Selank and Semax share?",
    answer: "Both seven-residue chains end in Pro–Gly–Pro. The first four residues are Thr–Lys–Pro–Arg in Selank and Met–Glu–His–Phe in Semax.",
    citations: ["selank-pubchem", "semax-pubchem"],
  },
  "ghrp-6-vs-hexarelin": {
    question: "What changes at position 2?",
    answer: "GHRP-6 contains D-tryptophan at position 2. Hexarelin has a methyl group on that residue. Both six-residue sequences end in lysinamide.",
    citations: ["ghrp-6-sequence", "hexarelin-pubchem"],
  },
  "epitalon-vs-mots-c": {
    question: "What did the human studies measure?",
    answer: "The Epitalon report concerned retinal disease. The MOTS-c study measured the body’s own peptide after exercise. Neither study tested whether the peptide extends human lifespan.",
    citations: ["pmid-12195242", "pmid-33473109"],
  },
  "ll-37-vs-thymosin-alpha-1": {
    question: "Which clinical endpoints did the trials assess?",
    answer: "The LL-37 trial evaluated venous leg ulcer healing. The thymosin alpha-1 trial measured 28-day mortality in adults with sepsis. These endpoints cannot support a direct comparison of efficacy.",
    citations: ["pmid-34687253", "pmid-39814420"],
  },
  "mazdutide-vs-survodutide": {
    question: "Where do the two modified chains differ?",
    answer: "Mazdutide has 34 backbone residues and a lipid linker at Lys20. Survodutide has 29 backbone residues and a linker at Lys24. Their second residues also differ, with Aib in mazdutide and Ac4c in survodutide.",
    citations: ["mazdutide-identity", "survodutide-identity"],
  },
  "cagrilintide-vs-semaglutide": {
    question: "What can the separate trials tell us?",
    answer: "The cagrilintide trial estimated weight change under an assumption of adherence. STEP 1 reported a treatment-policy estimate for semaglutide. The two estimates cannot establish how the combination performs.",
    citations: ["pmid-34798060", "semaglutide-step1"],
  },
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
