// The two citations follow the canonical slug order. Reuse claim IDs so a
// comparison cannot silently drift away from the underlying monographs.
export const featuredPairs: Record<string, {
  edited?: string;
  question: string;
  answer: string;
  citations: [string, string];
}> = {
  "insulin-aspart-vs-insulin-glargine": {
    edited: "2026-12-14",
    question: "Do the two analogs change the same part of human insulin?",
    answer: "Insulin aspart has aspartic acid at position 28 of the B chain. Insulin glargine has glycine in place of asparagine at position 21 of the A chain and two extra arginines at the end of the B chain. The glargine changes therefore involve both chains.",
    citations: ["aspart-b28", "glargine-chain"],
  },
  "insulin-glargine-vs-insulin-lispro": {
    edited: "2026-12-14",
    question: "Which analog extends the B chain?",
    answer: "Glargine adds two arginines at the end of the B chain and changes residue A21. Lispro reverses the order of the existing residues at B28 and B29. Swapping those two positions leaves the length of the B chain unchanged.",
    citations: ["glargine-chain", "insulin-lispro-identity"],
  },
  "insulin-degludec-vs-insulin-detemir": {
    edited: "2026-12-14",
    question: "Can glargine serve as a common reference for these two trials?",
    answer: "Both trials included glargine. DEVOTE compared degludec with glargine on first major cardiovascular events. The 52-week detemir trial reported changes in HbA1c. A shared comparator cannot turn those different outcomes into a direct estimate for degludec versus detemir.",
    citations: ["pmid-28605603", "pmid-18204830"],
  },
  "insulin-aspart-vs-insulin-detemir": {
    edited: "2026-12-14",
    question: "Did both HbA1c studies involve people with the same type of diabetes?",
    answer: "The aspart study followed people with type 1 diabetes using pumps as they crossed over between three insulin analogs. The detemir study followed people with type 2 diabetes for 52 weeks and compared detemir with glargine. The shared HbA1c measure leaves differences in both population and study design.",
    citations: ["pmid-21457066", "pmid-18204830"],
  },
  "insulin-glulisine-vs-insulin-lispro": {
    edited: "2026-12-14",
    question: "Which study directly included both glulisine and lispro?",
    answer: "The pump study included glulisine, lispro and aspart periods. Investigators found no difference in endpoint HbA1c, which does not prove equivalence. The separate six-month trial counted hypoglycemic episodes with lispro and regular human insulin. Its episode rates cannot tell us how glulisine compared with lispro.",
    citations: ["pmid-21457066", "pmid-9000704"],
  },
  "insulin-degludec-vs-insulin-lispro": {
    edited: "2026-12-14",
    question: "How do the studies count repeated events in one participant?",
    answer: "DEVOTE reported the percentage of participants who experienced a first major cardiovascular event. The lispro trial reported the average number of hypoglycemic episodes per 30 days, including episodes with and without symptoms. One participant could contribute several episodes to that average but only one first event to the DEVOTE measure.",
    citations: ["pmid-28605603", "pmid-9000704"],
  },
  "dulaglutide-vs-mazdutide": {
    edited: "2026-12-14",
    question: "Did investigators compare cognition in people taking these two drugs?",
    answer: "The direct comparison of cognitive performance involved male diabetic mice. The mazdutide group performed better on the behavioral tests in that study. REWIND studied dulaglutide against placebo in adults and tracked cardiovascular events. Neither finding establishes a cognitive advantage in humans.",
    citations: ["pmid-31189511", "pmid-40479843"],
  },
  "cagrilintide-vs-tirzepatide": {
    edited: "2026-12-14",
    question: "Which study excluded diabetes and which required it?",
    answer: "The phase 2 cagrilintide study enrolled adults without diabetes and estimated weight reductions assuming treatment adherence. SURPASS-2 enrolled adults with type 2 diabetes and compared changes in HbA1c with tirzepatide and semaglutide at 40 weeks. These findings cannot rank the two drugs for weight loss.",
    citations: ["pmid-34798060", "pmid-34170647"],
  },
  "exenatide-vs-semaglutide": {
    edited: "2026-12-14",
    question: "What do the percentages in EXSCEL and STEP 1 represent?",
    answer: "In EXSCEL, 11.4% of participants assigned to extended-release exenatide experienced the cardiovascular outcome. In STEP 1, the semaglutide group had a mean weight change of −14.9% at 68 weeks. The first percentage counts people with an event. The second describes the average change in body weight.",
    citations: ["pmid-28910237", "semaglutide-step1"],
  },
  "lixisenatide-vs-semaglutide": {
    edited: "2026-12-14",
    question: "Would someone enrolled in ELIXA have met the diabetes criterion in STEP 1?",
    answer: "ELIXA enrolled people with type 2 diabetes after a recent acute coronary event. STEP 1 enrolled adults with overweight or obesity without diabetes. The diabetes requirement in ELIXA would have ruled out those participants under the STEP 1 criterion.",
    citations: ["pmid-26630143", "semaglutide-step1"],
  },
  "exenatide-vs-tirzepatide": {
    edited: "2026-12-14",
    question: "Which comparator did each trial use to evaluate superiority?",
    answer: "EXSCEL compared extended-release exenatide with placebo on a cardiovascular outcome and did not establish superiority. SURPASS-2 found larger mean declines in HbA1c with each tirzepatide arm than with semaglutide at 40 weeks. Exenatide was absent from that comparison.",
    citations: ["pmid-28910237", "pmid-34170647"],
  },
  "lixisenatide-vs-tirzepatide": {
    edited: "2026-12-14",
    question: "Does a larger HbA1c decline establish a cardiovascular advantage?",
    answer: "SURPASS-2 reported a larger mean HbA1c decline with tirzepatide than with semaglutide at 40 weeks. ELIXA assessed cardiovascular events after a recent acute coronary event and found lixisenatide met its noninferiority criterion against placebo. Neither result establishes which drug carries lower cardiovascular risk.",
    citations: ["pmid-26630143", "pmid-34170647"],
  },
  "bdnf-vs-nt-3": {
    edited: "2026-12-14",
    question: "Why do two 119-residue chains have different starting positions?",
    answer: "UniProt counts each chain from the start of its own precursor. Mature BDNF spans positions 129–247 and neurotrophin-3 spans 139–257. Both boundaries move by ten positions, leaving the same chain length. Length alone cannot establish whether the amino acid sequences match.",
    citations: ["bdnf-uniprot", "nt-3-uniprot"],
  },
  "bdnf-vs-nt-4": {
    edited: "2026-12-14",
    question: "Which record identifies a receptor and which describes the source of survival signals?",
    answer: "The BDNF entry names NTRK2 as a receptor through which BDNF signals to support selected developing neurons. The neurotrophin-4 entry describes signals from target tissues that support peripheral neurons. Knowing where a signal originates leaves the receptor question open.",
    citations: ["bdnf-uniprot", "nt-4-uniprot"],
  },
  "ngf-vs-nt-3": {
    edited: "2026-12-14",
    question: "How specific are the references to sensory neurons?",
    answer: "The NGF entry describes development and maintenance of sympathetic and sensory neurons. The neurotrophin-3 entry singles out sensory neurons involved in sensing internal organs and body position, and qualifies its role in their survival as a possibility. The two descriptions do not establish identical effects across sensory neurons.",
    citations: ["ngf-uniprot", "nt-3-uniprot"],
  },
  "egf-vs-fgf1": {
    edited: "2026-12-14",
    question: "Does a higher final position mean a longer growth factor?",
    answer: "EGF ends at position 1023 of its membrane precursor, but the growth factor begins at 971. Counting both endpoints gives 53 residues. The FGF1 chain ends much earlier in its own numbering, at 155, yet spans 140 residues because it starts at 16.",
    citations: ["egf-uniprot", "fgf1-uniprot"],
  },
  "fgf1-vs-plgf": {
    edited: "2026-12-14",
    question: "How do the records connect cell migration with blood vessels?",
    answer: "The FGF1 entry lists cell migration and blood vessel formation among its functions. The placenta growth factor entry identifies the migrating cells as endothelial cells and also describes their proliferation. That extra detail tells us which cells the second entry discusses, without establishing which factor has a larger effect.",
    citations: ["fgf1-uniprot", "plgf-uniprot"],
  },
  "fgf2-vs-plgf": {
    edited: "2026-12-14",
    question: "Which receptors do the two growth factor entries name?",
    answer: "The FGF2 entry lists FGFR1 through FGFR4 and describes roles in cell survival and division. The placenta growth factor entry names VEGFR-1 and describes endothelial cell migration and proliferation. The numeral 1 in FGFR1 and VEGFR-1 belongs to two different receptor names.",
    citations: ["fgf2-uniprot", "plgf-uniprot"],
  },
  "darbepoetin-vs-epo": {
    edited: "2026-12-14",
    question: "What does the five-versus-three comparison count?",
    answer: "Darbepoetin alfa carries five N-linked carbohydrate chains, compared with three on recombinant human erythropoietin. The 165 amino acids reported for darbepoetin describe its protein chain. Erythropoietin regulates red blood cell production, but the carbohydrate counts alone cannot predict the size of that response.",
    citations: ["darbepoetin-identity", "epo-uniprot"],
  },
  "epo-vs-filgrastim": {
    edited: "2026-12-14",
    question: "Which blood cells does each gene product help produce?",
    answer: "The EPO gene encodes erythropoietin, which regulates production of erythrocytes, or red blood cells. The filgrastim record points to the CSF3 gene product, granulocyte colony-stimulating factor. Its entry describes granulocyte production. A comparison of blood cell counts needs to specify which population investigators counted.",
    citations: ["epo-uniprot", "gcsf-uniprot"],
  },
  "filgrastim-vs-pegfilgrastim": {
    edited: "2026-12-14",
    question: "What does the pegfilgrastim name add to the filgrastim record?",
    answer: "The filgrastim entry identifies the underlying granulocyte colony-stimulating factor through CSF3. Pegfilgrastim combines filgrastim with monomethoxy polyethylene glycol. Looking up the gene product alone would leave the attached polymer out of the molecular description.",
    citations: ["gcsf-uniprot", "pegfilgrastim-identity"],
  },
  "filgrastim-vs-gm-csf": {
    edited: "2026-12-14",
    question: "Why does the GM-CSF description include macrophages?",
    answer: "Granulocyte production appears in the filgrastim record through the CSF3 gene product. The GM-CSF entry describes growth and differentiation of precursors across several blood cell lineages, including both granulocytes and macrophages. Counting granulocytes alone would capture only part of that description.",
    citations: ["gcsf-uniprot", "gm-csf-uniprot"],
  },
  "gm-csf-vs-kit-ligand": {
    edited: "2026-12-14",
    question: "Where does stem cell maintenance enter the comparison?",
    answer: "KIT ligand binds KIT and participates in maintaining stem cells. The GM-CSF record focuses on the growth and differentiation of blood cell precursors, including those that give rise to granulocytes and macrophages. An observation about precursor differentiation alone cannot establish how well stem cells persist.",
    citations: ["gm-csf-uniprot", "kit-ligand-uniprot"],
  },
  "il-3-vs-thrombopoietin": {
    edited: "2026-12-14",
    question: "Are activated T cells and megakaryocytes playing the same role in these descriptions?",
    answer: "Activated T cells are a major source of interleukin-3, which helps regulate blood cell production and differentiation. Mature megakaryocytes are the cells that committed progenitors develop into with support from thrombopoietin. One entry identifies cells producing a signal, while the other describes the outcome of development.",
    citations: ["il-3-uniprot", "thrombopoietin-uniprot"],
  },
  "abaloparatide-vs-calcitonin": {
    edited: "2026-12-14",
    question: "Was salmon calcitonin a comparator in ACTIVE?",
    answer: "ACTIVE reported fewer new morphometric vertebral fractures over 18 months with abaloparatide and open-label teriparatide than with placebo. The nasal salmon calcitonin results come from PROOF, a separate placebo-controlled trial. The two studies give no direct estimate for abaloparatide versus calcitonin.",
    citations: ["pmid-27533157", "pmid-10996576"],
  },
  "calcitonin-vs-teriparatide": {
    edited: "2026-12-14",
    question: "Why check the placebo groups before comparing vertebral fracture rates?",
    answer: "In PROOF, one nasal salmon calcitonin arm recorded 51 cases among 287 participants and the placebo arm recorded 70 among 270. In the teriparatide trial, the two active groups recorded rates of 5% and 4%, compared with 14% for placebo. The control groups had different fracture rates, so the active groups alone cannot establish a treatment ranking.",
    citations: ["pmid-10996576", "pmid-11346808"],
  },
  "parathyroid-hormone-vs-teriparatide": {
    edited: "2026-12-14",
    question: "Why do the records use both 32–115 and 1–34 for parathyroid hormone?",
    answer: "UniProt counts from the start of the precursor and places the 84-residue hormone at positions 32–115. The teriparatide trial describes the first 34 residues of the hormone itself. The two numbering systems start at different points.",
    citations: ["parathyroid-hormone-uniprot", "pmid-11346808"],
  },
  "etelcalcetide-vs-parathyroid-hormone": {
    edited: "2026-12-14",
    question: "What role did parathyroid hormone play in the etelcalcetide trial?",
    answer: "Parathyroid hormone helps regulate calcium and phosphate through its actions on bone and kidney. Investigators measured its concentration in hemodialysis patients with secondary hyperparathyroidism. In trial A, mean concentrations over weeks 20–27 were 384 pg/mL with etelcalcetide and 897 pg/mL with placebo.",
    citations: ["pmid-28097355", "parathyroid-hormone-uniprot"],
  },
  "etelcalcetide-vs-teriparatide": {
    edited: "2026-12-14",
    question: "Did both studies measure parathyroid hormone levels?",
    answer: "The etelcalcetide study tracked concentrations of parathyroid hormone in people on hemodialysis. In the osteoporosis trial, parathyroid hormone (1–34) was the intervention and investigators counted new vertebral fractures. The concentration result alone cannot establish a fracture benefit.",
    citations: ["pmid-28097355", "pmid-11346808"],
  },
  "etelcalcetide-vs-fgf23": {
    edited: "2026-12-14",
    question: "Do the etelcalcetide results describe a change in FGF23?",
    answer: "FGF23 helps regulate phosphate balance by reducing phosphate transport in kidney tubules. The values reported for weeks 20–27 in etelcalcetide trial A describe parathyroid hormone concentrations. Those values tell us neither the FGF23 concentration nor how it changed.",
    citations: ["pmid-28097355", "fgf23-uniprot"],
  },
  "leuprolide-vs-nafarelin": {
    edited: "2026-12-14",
    question: "Did the endometriosis trials use the same symptom measure?",
    answer: "The leuprolide trial tracked pelvic pain over 48 weeks and compared leuprolide plus norethindrone acetate with continuous oral contraceptives. The nafarelin study compared total symptom and sign scores with danazol at 90 and 180 days. A total score can cover more than pelvic pain alone.",
    citations: ["pmid-21300339", "pmid-16038370"],
  },
  "goserelin-vs-histrelin": {
    edited: "2026-12-14",
    question: "What does the two-year assessment in the goserelin study capture?",
    answer: "The breast cancer trial assessed ovarian failure at two years among 135 participants with complete endpoint data. The histrelin follow-up tracked the first menstrual period after implant removal in girls with central precocious puberty. Time to a first period and the proportion with ovarian failure answer different questions.",
    citations: ["pmid-25738668", "pmid-24433825"],
  },
  "histrelin-vs-triptorelin": {
    edited: "2026-12-14",
    question: "How does time to menarche differ from menstrual resumption?",
    answer: "After histrelin implant removal, 26 of 30 girls reached their first menstrual period. The mean of 12.75 months applies to those 26 girls. The triptorelin study estimated the proportion of premenopausal women with breast cancer whose periods had resumed by five years.",
    citations: ["pmid-24433825", "pmid-26720025"],
  },
  "cetrorelix-vs-kisspeptin-10": {
    edited: "2026-12-14",
    question: "Does an acute rise in luteinizing hormone count as a premature surge?",
    answer: "The cetrorelix trial tracked premature surges during ovarian stimulation and recorded none in either study group. The kisspeptin-10 study observed an acute rise in luteinizing hormone secretion in women during the follicular phase and after menopause. That observation alone cannot establish a premature surge during stimulation.",
    citations: ["pmid-16009165", "pmid-22956346"],
  },
  "oxytocin-vs-prolactin": {
    edited: "2026-12-14",
    question: "Which source addresses bleeding after delivery?",
    answer: "The Pitocin label lists control of postpartum uterine bleeding among the indications for oxytocin. The prolactin entry describes its action on the mammary gland in support of lactation. That physiological role provides no evidence about controlling postpartum bleeding.",
    citations: ["oxytocin-indication", "prolactin-uniprot"],
  },
  "histrelin-vs-kisspeptin-10": {
    edited: "2026-12-14",
    question: "Can a rapid hormone response predict time to menarche?",
    answer: "The kisspeptin-10 study measured a rapid rise in serum luteinizing hormone in men. The histrelin study followed girls with central precocious puberty after implant removal. Only the latter tracked time to a first menstrual period, so the two findings cannot establish a predictive relationship.",
    citations: ["pmid-24433825", "pmid-21632807"],
  },
  "hgh-vs-igf-1": {
    edited: "2026-12-14",
    question: "Did both studies measure growth in height?",
    answer: "The growth hormone study followed serum IGF-I scores in 24 adolescents who stopped or continued replacement. The IGF-I study tracked height velocity in children with growth hormone insensitivity. A change in a blood marker cannot tell us how many centimeters a child grew.",
    citations: ["pmid-15292323", "pmid-17192294"],
  },
  "igf-1-vs-sermorelin": {
    edited: "2026-12-14",
    question: "Can the first-year growth rates be compared directly?",
    answer: "The IGF-I study reported a rise from 2.8 to 8.0 cm per year in children with growth hormone insensitivity. The open-label sermorelin study reported a rise from 4.1 to 7.2 cm per year in children with growth hormone deficiency. The groups differed in both diagnosis and baseline growth rate.",
    citations: ["pmid-17192294", "pmid-8772599"],
  },
  "hgh-vs-sermorelin": {
    edited: "2026-12-14",
    question: "What did investigators track after a change in growth hormone treatment?",
    answer: "In adolescents with growth hormone deficiency, investigators followed serum IGF-I scores after growth hormone replacement stopped or continued. The sermorelin study followed children for 12 months and measured how quickly they grew. Only the second finding gives a growth rate in centimeters per year.",
    citations: ["pmid-15292323", "pmid-8772599"],
  },
  "cjc-1295-vs-hexarelin": {
    edited: "2026-12-14",
    question: "Does an overnight observation establish how long a hormone response lasts?",
    answer: "The hexarelin study recorded a rise in growth hormone overnight in seven healthy young volunteers. The CJC-1295 studies reported elevated mean plasma growth hormone for at least six days in healthy adults. The overnight observation leaves the later course of the hexarelin response open.",
    citations: ["pmid-16352683", "pmid-15177700"],
  },
  "ghrp-2-vs-hexarelin": {
    edited: "2026-12-14",
    question: "What did the two studies of seven volunteers measure?",
    answer: "The GHRP-2 investigators compared food intake at a test meal during GHRP-2 and saline exposure. The hexarelin investigators tracked overnight growth hormone concentrations against placebo. The identical sample sizes tell us nothing about whether the hormone response predicts food intake.",
    citations: ["pmid-15699539", "pmid-15177700"],
  },
  "lanreotide-vs-octreotide": {
    edited: "2026-12-14",
    question: "Can the CLARINET hazard ratio be expressed as months gained in PROMID?",
    answer: "CLARINET reported a hazard ratio of 0.47 for progression or death with lanreotide versus placebo. PROMID reported median times to tumor progression of 14.3 months with long-acting octreotide and 6 months with placebo. A hazard ratio alone cannot supply a difference in median times.",
    citations: ["pmid-25014687", "pmid-19704057"],
  },
  "dulaglutide-vs-semaglutide": {
    edited: "2026-12-14",
    question: "How did diabetes status differ between REWIND and STEP 1?",
    answer: "REWIND enrolled adults aged 50 or older with type 2 diabetes and cardiovascular risk factors or a previous cardiovascular event. STEP 1 studied adults with overweight or obesity who did not have diabetes. REWIND counted cardiovascular events, while STEP 1 tracked weight change over 68 weeks.",
    citations: ["pmid-31189511", "semaglutide-step1"],
  },
  "liraglutide-vs-semaglutide": {
    edited: "2026-12-14",
    question: "Does the albumin binding experiment compare cardiovascular outcomes?",
    answer: "Semaglutide showed higher albumin affinity than liraglutide in binding experiments. LEADER measured cardiovascular events in people with type 2 diabetes at high cardiovascular risk and used placebo as the comparator for liraglutide. The binding result cannot establish which medicine reduces cardiovascular risk more.",
    citations: ["pmid-27295427", "pmid-26308095"],
  },
  "dulaglutide-vs-tirzepatide": {
    edited: "2026-12-14",
    question: "Which drug served as the comparator in SURPASS-2?",
    answer: "SURPASS-2 compared tirzepatide with semaglutide and assessed HbA1c at 40 weeks. REWIND compared dulaglutide with placebo and tracked cardiovascular events over a median of 5.4 years. Neither comparison gives a direct estimate for tirzepatide versus dulaglutide.",
    citations: ["pmid-31189511", "pmid-34170647"],
  },
  "liraglutide-vs-tirzepatide": {
    edited: "2026-12-14",
    question: "Do LEADER and SURPASS-2 answer the same question about type 2 diabetes?",
    answer: "LEADER tracked cardiovascular death, nonfatal heart attack or nonfatal stroke in patients at high cardiovascular risk. SURPASS-2 tracked changes in HbA1c over 40 weeks. The HbA1c result cannot establish how tirzepatide would compare with liraglutide on the LEADER outcome.",
    citations: ["pmid-27295427", "pmid-34170647"],
  },
  "mazdutide-vs-tirzepatide": {
    edited: "2026-12-14",
    question: "Which trial compared two active treatments?",
    answer: "SURPASS-2 compared tirzepatide with semaglutide in adults with type 2 diabetes. The phase 2 mazdutide study in China compared weight change with placebo at week 24. The active comparator in SURPASS-2 provides no direct evidence about mazdutide.",
    citations: ["pmid-38092790", "pmid-34170647"],
  },
  "survodutide-vs-tirzepatide": {
    edited: "2026-12-14",
    question: "What do the 46-week and 40-week measurements describe?",
    answer: "The survodutide analysis reported mean weight changes by planned treatment at week 46. SURPASS-2 compared changes in HbA1c with tirzepatide and semaglutide at week 40. The six-week difference in timing is only one distinction. The studies also measured different outcomes.",
    citations: ["pmid-38330987", "pmid-34170647"],
  },
  "dulaglutide-vs-liraglutide": {
    edited: "2026-12-14",
    question: "Did REWIND and LEADER count the same cardiovascular events?",
    answer: "Both trials combined cardiovascular death, nonfatal heart attack and nonfatal stroke. REWIND followed participants for a median of 5.4 years and LEADER for 3.8 years. Each trial compared its own treatment group with placebo, so the event percentages cannot rank the two medicines.",
    citations: ["pmid-31189511", "pmid-27295427"],
  },
  "dulaglutide-vs-exenatide": {
    edited: "2026-12-14",
    question: "Why are the event percentages in REWIND and EXSCEL hard to compare?",
    answer: "REWIND reported cardiovascular events in 12.0% of the dulaglutide group and 13.4% of its placebo group. EXSCEL reported 11.4% with extended-release exenatide and 12.2% with its own placebo. Comparing 12.0% with 11.4% would leave out the different event rates in the two control groups.",
    citations: ["pmid-31189511", "pmid-28910237"],
  },
  "dulaglutide-vs-lixisenatide": {
    edited: "2026-12-14",
    question: "How did cardiovascular history affect who entered each trial?",
    answer: "ELIXA enrolled people with type 2 diabetes after a recent acute coronary event. REWIND enrolled adults aged 50 or older with type 2 diabetes who had a prior cardiovascular event or cardiovascular risk factors. The REWIND criteria allowed people to enter on the basis of risk factors alone.",
    citations: ["pmid-31189511", "pmid-26630143"],
  },
  "exenatide-vs-liraglutide": {
    edited: "2026-12-14",
    question: "What do EXSCEL and LEADER establish about cardiovascular risk?",
    answer: "EXSCEL recorded fewer primary events with extended-release exenatide than with placebo, but the difference fell short of statistical significance for superiority. In LEADER, the hazard ratio for liraglutide versus placebo was 0.87, with a 95% confidence interval of 0.78 to 0.97. Neither trial tested the two drugs against each other.",
    citations: ["pmid-28910237", "pmid-27295427"],
  },
  "liraglutide-vs-lixisenatide": {
    edited: "2026-12-14",
    question: "Which patients do the LEADER and ELIXA hazard ratios describe?",
    answer: "LEADER reported a hazard ratio of 0.87 for liraglutide versus placebo in people with type 2 diabetes at high cardiovascular risk. ELIXA reported 1.02 for lixisenatide versus placebo after a recent acute coronary event. The estimates use different patient groups and separate placebo arms.",
    citations: ["pmid-27295427", "pmid-26630143"],
  },
  "cagrilintide-vs-mazdutide": {
    edited: "2026-12-14",
    question: "Did the placebo groups lose weight in both trials?",
    answer: "The cagrilintide analysis assumed treatment adherence and estimated a mean weight reduction of 3.0% with placebo. In the mazdutide study in China, mean weight rose by 1.0% with placebo at week 24. Even the direction of change in the control groups differed.",
    citations: ["pmid-34798060", "pmid-38092790"],
  },
  "cagrilintide-vs-retatrutide": {
    edited: "2026-12-14",
    question: "What does each range of weight changes represent?",
    answer: "The cagrilintide study estimated mean reductions of 6.0% to 10.8% across groups assuming treatment adherence. The retatrutide study reported mean reductions of 7.2% to 17.5% across groups at week 24. These ranges describe group averages. They cannot predict the range of responses among individual participants.",
    citations: ["pmid-34798060", "pmid-37366315"],
  },
  "cagrilintide-vs-survodutide": {
    edited: "2026-12-14",
    question: "How did the studies account for treatment completion?",
    answer: "The cagrilintide estimates assume participants adhered to treatment. The survodutide estimates group participants by planned treatment at 46 weeks. Only 233 of 386 treated participants completed that period, so reading those estimates as averages for completers would change their meaning.",
    citations: ["pmid-34798060", "pmid-38330987"],
  },
  "mazdutide-vs-retatrutide": {
    edited: "2026-12-14",
    question: "Does a shared week 24 endpoint make the trials directly comparable?",
    answer: "Both trials reported weight change at week 24. The mazdutide trial enrolled 248 adults in China and recorded a mean gain of 1.0% with placebo. The retatrutide trial enrolled 338 adults and estimated a mean loss of 1.6% with placebo. Matching the week leaves two different control groups.",
    citations: ["pmid-38092790", "pmid-37366315"],
  },
  "retatrutide-vs-survodutide": {
    edited: "2026-12-14",
    question: "How far apart were the reported weight assessments?",
    answer: "The retatrutide trial reported estimated weight change at week 24. The survodutide analysis by planned treatment reported it at week 46, another 22 weeks of follow-up. Comparing the largest mean reduction in each study would mix different observation periods and separate placebo comparisons.",
    citations: ["pmid-37366315", "pmid-38330987"],
  },
  "ferritin-heavy-vs-ferritin-light": {
    question: "Does a shell always contain equal numbers of both chains?",
    answer: "The shell contains 24 subunits. Their proportions vary by tissue, so dividing that total in half would assume a composition the records do not establish. FTH1 identifies the heavy chain and FTL the light chain.",
    citations: ["ferritin-heavy-uniprot", "ferritin-light-uniprot"],
  },
  "ferritin-heavy-vs-mitochondrial-ferritin": {
    question: "Which positions describe the processed proteins?",
    answer: "The mitochondrial chain spans positions 50 through 242. The full heavy chain spans positions 1 through 183 and has a second annotation beginning at 2. A comparison should specify which heavy chain form it uses.",
    citations: ["ferritin-heavy-uniprot", "mitochondrial-ferritin-uniprot"],
  },
  "hemoglobin-alpha-vs-hemoglobin-beta": {
    question: "Why are there three gene symbols for two chain types?",
    answer: "HBA1 and HBA2 share the human alpha chain entry. HBB identifies the beta chain. Counting gene symbols would give the wrong number of subunits because the assembled molecule contains two copies of each chain type.",
    citations: ["hemoglobin-alpha-uniprot", "hemoglobin-beta-uniprot"],
  },
  "hemoglobin-beta-vs-myoglobin": {
    question: "Why does a comparison of chain lengths leave out part of hemoglobin?",
    answer: "A myoglobin molecule contains one protein chain. Adult hemoglobin A includes a pair of beta chains and a pair of alpha chains. A single beta chain therefore accounts for only one of its four subunits.",
    citations: ["hemoglobin-beta-uniprot", "myoglobin-uniprot"],
  },
  "sod2-vs-sod3": {
    question: "Can a change in extracellular activity identify a change in mitochondrial protection?",
    answer: "The SOD3 record describes superoxide conversion outside cells. SOD2 acts in a separate compartment. To attribute a result to the mitochondrial enzyme, look for an observation specific to SOD2 or its activity in mitochondria.",
    citations: ["sod2-uniprot", "sod3-uniprot"],
  },
  "lactoferrin-vs-transferrin": {
    question: "Can the same binding capacity identify the protein?",
    answer: "Both proteins bind ferric iron with an accompanying anion such as bicarbonate. To distinguish them, look for LTF for lactoferrin or TF for serum transferrin. The two human chains begin at position 20 in their respective precursors but end at different positions.",
    citations: ["lactoferrin-uniprot", "transferrin-uniprot"],
  },
  "albumin-vs-vitamin-d-binding-protein": {
    question: "What does the name of the carrier tell us?",
    answer: "Vitamin D-binding protein transports vitamin D and also binds extracellular actin. Albumin contributes to the pressure that plasma proteins exert across a membrane. Neither protein concentration alone tells us how much vitamin D is bound.",
    citations: ["albumin-uniprot", "vitamin-d-binding-protein-uniprot"],
  },
  "myoglobin-vs-neuroglobin": {
    question: "Why does the name neuroglobin refer to the brain?",
    answer: "The discovery study found predominant expression in the brain. The protein can bind several gases, including oxygen and nitric oxide. Its tissue distribution alone cannot determine which interaction matters most.",
    citations: ["myoglobin-uniprot", "neuroglobin-uniprot"],
  },
  "catalase-vs-sod1": {
    question: "Does higher SOD1 activity guarantee lower peroxide levels?",
    answer: "SOD1 generates peroxide during superoxide conversion. Catalase consumes peroxide. A measurement of SOD1 alone leaves the rate of peroxide removal unknown.",
    citations: ["catalase-uniprot", "sod1-uniprot"],
  },
  "cardiac-troponin-i-vs-cardiac-troponin-t": {
    question: "Which gene symbols distinguish the cardiac subunits?",
    answer: "TNNI3 identifies cardiac troponin I and TNNT2 identifies cardiac troponin T. The canonical chains have different lengths. A residue count describes the protein sequence and cannot convert a concentration reported for one subunit into a value for the other.",
    citations: ["cardiac-troponin-i-uniprot", "cardiac-troponin-t-uniprot"],
  },
  "apoa1-vs-apoe": {
    question: "Which forms do the residue counts describe?",
    answer: "The ApoA-I count begins at position 25, after the extra segment present in the proprotein. The truncated form ends one position earlier. The ApoE chain begins at position 19. A substitution in ApoE can change its sequence while leaving the count unchanged.",
    citations: ["apoa1-uniprot", "apoe-uniprot"],
  },
  "tbg-vs-transthyretin": {
    question: "Does the same starting position imply the same mature chain?",
    answer: "Both annotations begin at position 21 of their respective precursors. TBG continues through position 415 and transthyretin through 147. Each position belongs to its own protein record. Matching numbers alone tell us nothing about binding affinity.",
    citations: ["tbg-uniprot", "transthyretin-uniprot"],
  },
  "gm-csf-vs-il-3": {
    question: "Can colony formation predict a change in blood counts?",
    answer: "GM-CSF and IL-3 both influence blood cell development. A laboratory colony assay captures one stage in that process. A claim about circulating cell counts requires measurements in blood over a defined observation period.",
    citations: ["gm-csf-uniprot", "il-3-uniprot"],
  },
  "nt-3-vs-nt-4": {
    question: "How do the mature chain annotations differ?",
    answer: "NT-3 begins at position 139 of its precursor and extends through 257. NT-4 begins at 81 and extends through 210. The later starting position for NT-3 leaves a shorter mature chain, even though its precursor numbering reaches a higher endpoint.",
    citations: ["nt-3-uniprot", "nt-4-uniprot"],
  },
  "plgf-vs-vegf-b": {
    question: "Can a binding observation transfer between forms?",
    answer: "The VEGF-B record describes processing that regulates neuropilin-1 binding for VEGF-B186. A separate annotation covers VEGF-B167. The PlGF record identifies VEGFR-1 as a receptor. These observations concern specific proteins and binding partners. They cannot rank the factors by their effects on vessel growth.",
    citations: ["plgf-uniprot", "vegf-b-uniprot"],
  },
  "igfbp-1-vs-igfbp-3": {
    question: "Can a change in cell growth identify the role of IGF binding?",
    answer: "Several pathways can lead to the same observation. IGFBP-3 can affect proliferation independently of IGF. IGFBP-1 also participates in cell migration. To attribute an effect to binding, look for a separate measurement of the interaction with IGF.",
    citations: ["igfbp-1-uniprot", "igfbp-3-uniprot"],
  },
  "fgf1-vs-fgf2": {
    question: "Why might a paper report a different length for FGF2?",
    answer: "UniProt describes alternative starting positions for FGF2. This catalog uses the chain from 143 through 288 in the human entry. FGF1 has its own numbering, with a chain from 16 through 155. A position in one record has no direct equivalent in the other without an alignment.",
    citations: ["fgf1-uniprot", "fgf2-uniprot"],
  },
  "fgf21-vs-resistin": {
    question: "Do these records establish opposing effects in humans?",
    answer: "The FGF21 entry links glucose uptake in differentiated fat cells to GLUT1. The human resistin entry marks its proposed effect on insulin response as an inference by similarity. These sources leave the comparative effect in people unresolved.",
    citations: ["fgf21-uniprot", "resistin-uniprot"],
  },
  "amh-vs-shbg": {
    question: "What does each protein bind?",
    answer: "AMH activates AMHR2, a receptor involved in signaling. SHBG binds a steroid molecule per dimer. Neither molecular description establishes a fertility cutoff or predicts an individual outcome.",
    citations: ["amh-uniprot", "shbg-uniprot"],
  },
  "angiotensinogen-vs-renin": {
    question: "Does measuring renin concentration measure its activity?",
    answer: "A concentration tells you how much enzyme is present. An activity measurement asks how quickly a reaction proceeds. In this reaction the substrate is angiotensinogen and one product is angiotensin I. Look for a time interval and the measured product when reading an activity result.",
    citations: ["angiotensinogen-uniprot", "renin-uniprot"],
  },
  "adiponectin-vs-leptin": {
    question: "Why does GBP28 appear in a search for adiponectin?",
    answer: "GBP28 is an earlier name for adiponectin. ADIPOQ identifies its gene. Leptin has a separate gene, LEP, and a different receptor. The names help distinguish which signaling pathway a paper examined.",
    citations: ["adiponectin-uniprot", "leptin-uniprot"],
  },
  "kit-ligand-vs-thrombopoietin": {
    question: "Does a single KIT ligand entry describe just one chain length?",
    answer: "UniProt gives KIT ligand two endpoints. The longer chain extends to position 273 and the soluble form ends at 190. Thrombopoietin has a separate entry with a chain spanning positions 22–353. Specify the form before comparing lengths.",
    citations: ["kit-ligand-uniprot", "thrombopoietin-uniprot"],
  },
  "bdnf-vs-ngf": {
    question: "Which forms have nearly equal chain lengths?",
    answer: "The mature human BDNF chain spans 119 residues and human beta-NGF spans 120. Their receptor annotations differ. BDNF signals through NTRK2, while the NGF entry describes binding to NTRK1 and NGFR.",
    citations: ["bdnf-uniprot", "ngf-uniprot"],
  },
  "prolactin-vs-relaxin-1": {
    question: "Why would counting from the first to the last position give the wrong answer for relaxin-1?",
    answer: "The B chain occupies positions 23–53 and the A chain occupies 163–185. A continuous count would include the intervening segment. Prolactin has a continuous mature span from 29 through 227.",
    citations: ["prolactin-uniprot", "relaxin-1-uniprot"],
  },
  "fgf23-vs-parathyroid-hormone": {
    question: "Where does the precursor end and the intact hormone begin?",
    answer: "The FGF23 precursor has 251 positions. Its intact hormone spans 25–251, with the two fragment annotations meeting between 179 and 180. The mature PTH chain spans positions 32–115 of its own precursor.",
    citations: ["fgf23-uniprot", "parathyroid-hormone-uniprot"],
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
