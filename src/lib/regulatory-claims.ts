import type { Claim } from "./compound";

/** Day each source below was opened, unless the entry gives its own date. */
const regulatoryReview = "2026-12-23";

function label(slug: string, product: string, application: string, setid: string, version: number, date: string,
  text: string, options: { id?: string; checkedOn?: string; summary?: string; section?: string; limitation?: string; note?: string } = {}): Claim {
  return {
    id: options.id ?? `${slug}-label`, tier: "clinical", date, checkedOn: options.checkedOn ?? regulatoryReview,
    source: `DailyMed, ${product}, ${options.section ?? "section 1"}. SPL version ${version}. ${application}.${options.note ? ` ${options.note}` : ""}`,
    url: `https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=${setid}&version=${version}`,
    scope: "U.S. label indications and usage", text,
    ...(options.summary && { summary: options.summary }),
    ...(options.limitation && { limitation: options.limitation }),
  };
}

const unnumbered = { section: "Indications and Usage" };

/**
 * U.S. sources for the filed status. The date is the label's effective date.
 * A record can cite one label for each product.
 */
export const regulatoryClaims: Partial<Record<string, Claim[]>> = {
  hgh: [label("hgh", "Humatrope (somatropin)", "BLA 019640", "a774e1ae-3997-49ee-8b0e-99a2b315d409", 45, "2026-08-20",
    "The Humatrope label lists several causes of short stature or growth failure in children, including growth hormone deficiency and Turner syndrome. It also lists growth hormone replacement in adults with a deficiency.")],
  semaglutide: [label("semaglutide", "Ozempic (semaglutide) injection", "NDA 209637", "adec4fd2-6858-4c99-91d4-531f5f2a2d79", 20, "2026-06-01",
    "The Ozempic label covers adults with type 2 diabetes. It lists glycemic control alongside diet and exercise. It also lists lowering the risk of major cardiovascular events in those with cardiovascular disease, and of kidney disease progression in those with chronic kidney disease."),
    label("semaglutide", "Wegovy (semaglutide) injection and tablets", "NDA 215256 and 218316", "ee06186f-2aa3-4990-a760-757579d8f77b", 19, "2026-06-18",
    "With a reduced calorie diet and increased physical activity, Wegovy injection is indicated “to reduce the risk of major adverse cardiovascular (CV) events” in “adults with established CV disease and either obesity or overweight.” It is also indicated “to reduce excess body weight and maintain weight reduction long term.” That use covers “adults and pediatric patients aged 12 years and older with obesity” and “adults with overweight in the presence of at least one weight-related comorbid condition.” The injection is also indicated for “noncirrhotic metabolic dysfunction-associated steatohepatitis (MASH)” with “moderate to advanced liver fibrosis (consistent with stages F2 to F3 fibrosis) in adults.” Wegovy tablets have the same cardiovascular indication. Their weight indication covers adults only. The label calls Wegovy “a glucagon-like peptide-1 (GLP-1) receptor agonist.”",
    { id: "semaglutide-wegovy", checkedOn: "2026-12-26",
      summary: "The Wegovy label covers an injection and a tablet, used with a reduced calorie diet and more physical activity. Both are indicated to lower the risk of major cardiovascular events in adults with cardiovascular disease and obesity or overweight. Both are also indicated for long-term weight reduction in adults with obesity, or with overweight and a weight-related condition. The injection’s weight indication extends to people aged 12 and older with obesity. The injection also covers adults with a fatty liver disease called MASH and moderate to advanced scarring, without cirrhosis. The label describes Wegovy as a GLP-1 receptor agonist.",
      limitation: "The MASH indication has accelerated approval. The label says continued approval may depend on a confirmatory trial." })],
  tirzepatide: [label("tirzepatide", "Zepbound (tirzepatide) injection", "NDA 217806", "487cd7e7-434c-4925-99fa-aa80b1cc776b", 44, "2026-12-17",
    "Zepbound is indicated with a reduced-calorie diet and increased physical activity “to reduce excess body weight and maintain weight reduction long term.” That use covers “adults with obesity or adults with overweight in the presence of at least one weight-related comorbid condition.” Zepbound is also indicated “to treat moderate to severe obstructive sleep apnea (OSA) in adults with obesity.” The label calls it “a glucose-dependent insulinotropic polypeptide (GIP) receptor and glucagon-like peptide-1 (GLP-1) receptor agonist.”",
    { id: "tirzepatide-zepbound", checkedOn: "2026-12-26",
      summary: "The Zepbound label covers two uses in adults, both with a reduced-calorie diet and more physical activity. One is long-term weight reduction in adults with obesity, or with overweight and a weight-related condition. The other is moderate to severe obstructive sleep apnea in adults with obesity. The label describes Zepbound as a GIP and GLP-1 receptor agonist." })],
  liraglutide: [label("liraglutide", "Saxenda (liraglutide) injection", "NDA 206321", "3946d389-0926-4f77-a708-0acb8153b143", 23, "2026-12-23",
    "Saxenda is indicated with a reduced calorie diet and increased physical activity “to reduce excess body weight and maintain weight reduction long term.” That use covers “adults and pediatric patients aged 12 years and older with body weight greater than 60 kg and obesity.” It also covers “adults with overweight in the presence of at least one weight-related comorbid condition.” The label calls Saxenda “a glucagon-like peptide-1 (GLP-1) receptor agonist.”",
    { id: "liraglutide-saxenda", checkedOn: "2026-12-26",
      summary: "The Saxenda label covers long-term weight reduction with a reduced calorie diet and more physical activity. It applies to adults with obesity, adults with overweight and a weight-related condition, and people aged 12 and older with obesity who weigh more than 60 kg. The label describes Saxenda as a GLP-1 receptor agonist.",
      limitation: "The label says safety and effectiveness have not been established in pediatric patients with type 2 diabetes." })],
  "insulin-aspart": [label("insulin-aspart", "NovoLog (insulin aspart)", "BLA 020986", "3a1e73a2-3009-40d0-876c-b4cb2be56fc5", 34, "2023-02-28",
    "NovoLog is indicated to improve glycemic control in adults and pediatric patients with diabetes mellitus.")],
  "insulin-glulisine": [label("insulin-glulisine", "Apidra (insulin glulisine)", "BLA 021629", "e7af6a7a-8046-4fb4-9979-4ec4230b23aa", 28, "2025-11-25",
    "Apidra is indicated to improve glycemic control in adult and pediatric patients with diabetes mellitus.")],
  "insulin-detemir": [label("insulin-detemir", "Levemir (insulin detemir)", "BLA 021536", "82192527-99aa-4b53-8ce9-9173668d309c", 24, "2024-10-09",
    "Levemir is indicated to improve glycemic control in adult and pediatric patients with diabetes mellitus. The label does not recommend it for diabetic ketoacidosis.",
    { note: "Label filed by A-S Medication Solutions.", limitation: "A relabeler filed this copy. It does not show whether the manufacturer still supplies Levemir." })],
  "insulin-degludec": [label("insulin-degludec", "Tresiba (insulin degludec)", "BLA 203314", "456c5e87-3dfd-46fa-8ac0-c6128d4c97c6", 14, "2022-07-01",
    "Tresiba is indicated to improve glycemic control in patients aged one year and older with diabetes mellitus. The label does not recommend it for diabetic ketoacidosis.")],
  palifermin: [label("palifermin", "Kepivance (palifermin)", "BLA 125103", "426f6e64-2c20-4a61-6d65-7320426f6e64", 22, "2025-12-17",
    "Kepivance is indicated to decrease the incidence and duration of severe oral mucositis. The label covers patients with blood cancers receiving myelotoxic therapy with autologous hematopoietic stem cell support.")],
  becaplermin: [label("becaplermin", "Regranex gel (becaplermin)", "BLA 103691", "377b3021-13d7-96d5-e063-6394a90a8ca3", 4, "2026-05-08",
    "Regranex is indicated alongside good ulcer care for diabetic neuropathic ulcers of the lower extremity. The ulcers must extend into the subcutaneous tissue or beyond and have an adequate blood supply.")],
  "interferon-beta": [label("interferon-beta", "Rebif (interferon beta-1a)", "BLA 103780", "c6fcb5d2-8fcd-44fa-a838-b84ee5f44f0f", 27, "2025-09-22",
    "Rebif is indicated for relapsing forms of multiple sclerosis in adults. These include clinically isolated syndrome, relapsing-remitting disease and active secondary progressive disease.")],
  lixisenatide: [label("lixisenatide", "Soliqua 100/33 (insulin glargine and lixisenatide)", "BLA 208673", "4bba538b-cf7c-4310-ae8f-cb711ed21bcc", 25, "2026-03-18",
    "Soliqua 100/33 combines insulin glargine and lixisenatide. It is indicated alongside diet and exercise to improve glycemic control in adults with type 2 diabetes mellitus.",
    { limitation: "This label covers the combination. It does not describe lixisenatide used alone." })],
  glucagon: [label("glucagon", "Glucagon for Injection (Fresenius Kabi)", "NDA 201849", "c5c431b4-5618-4ff4-954e-4c0fbfed67b6", 5, "2025-03-31",
    "Glucagon for Injection is indicated for severe hypoglycemia in pediatric and adult patients with diabetes. It is also a diagnostic aid that temporarily inhibits movement of the gastrointestinal tract during radiologic examinations in adults.")],
  goserelin: [label("goserelin", "Zoladex 3.6 mg (goserelin)", "NDA 019726", "294b168b-6e5f-4db9-bf70-d599271458b3", 9, "2026-03-24",
    "The label for the 3.6 mg Zoladex implant lists prostate cancer, endometriosis, endometrial thinning before ablation, and palliative treatment of advanced breast cancer in premenopausal and perimenopausal women.")],
  triptorelin: [label("triptorelin", "Trelstar (triptorelin pamoate)", "NDA 020715, 021288 and 022437", "b1b84d62-a369-a4b7-5c41-dd1f553a18f3", 20, "2026-06-30",
    "Trelstar is indicated for the treatment of advanced prostate cancer.")],
  histrelin: [label("histrelin", "Supprelin LA (histrelin acetate)", "NDA 022058", "d8fb000e-3cc9-4803-b71d-2cc597661977", 38, "2025-09-25",
    "Supprelin LA is indicated for the treatment of children with central precocious puberty.")],
  nafarelin: [label("nafarelin", "Synarel (nafarelin acetate)", "NDA 019886", "d0aa57cb-d2f4-46d7-af43-7c8b06aa81a6", 23, "2026-03-05",
    "Synarel is indicated for central precocious puberty in children of both sexes and for management of endometriosis, including pain relief and reduction of endometriotic lesions.", unnumbered)],
  ganirelix: [label("ganirelix", "Ganirelix Acetate Injection (Organon)", "NDA 021057", "32fb74ff-993a-49fe-8943-e029372b863e", 10, "2026-09-29",
    "Ganirelix Acetate Injection is indicated to inhibit premature luteinizing hormone surges in women undergoing controlled ovarian hyperstimulation.", unnumbered)],
  cetrorelix: [label("cetrorelix", "Cetrotide (cetrorelix acetate)", "NDA 021197", "aca7768e-28a7-4027-b1d8-e66247665f79", 18, "2025-09-22",
    "Cetrotide is indicated to inhibit premature luteinizing hormone surges in women undergoing controlled ovarian stimulation.", unnumbered)],
  cosyntropin: [label("cosyntropin", "Cortrosyn (cosyntropin)", "NDA 016750", "746856e9-3930-4f6a-b8e6-a03845d6dd0b", 9, "2025-01-30",
    "Cortrosyn is indicated, with other diagnostic tests, for screening for adrenocortical insufficiency in adults and pediatric patients.")],
  desmopressin: [label("desmopressin", "DDAVP Tablets (desmopressin acetate)", "NDA 019955", "6d55baa9-2b62-469c-93ae-3909ab249332", 7, "2021-02-03",
    "DDAVP Tablets are indicated for central diabetes insipidus and primary nocturnal enuresis. The label also covers temporary polyuria and polydipsia after head trauma or surgery in the pituitary region.", unnumbered)],
  teriparatide: [label("teriparatide", "Forteo (teriparatide)", "NDA 021318", "aae667c5-381f-4f92-93df-2ed6158d07b0", 44, "2026-08-03",
    "Forteo is indicated for three groups at high risk for fracture. They are postmenopausal women with osteoporosis, men with primary or hypogonadal osteoporosis, and adults with osteoporosis linked to sustained glucocorticoid therapy. It also covers patients in each group when other osteoporosis therapy has failed or cannot be tolerated.")],
  calcitonin: [label("calcitonin", "Miacalcin injection (calcitonin salmon)", "NDA 017808", "89cd4f46-b88a-4c10-b25c-47352280dc4e", 9, "2024-04-15",
    "Miacalcin injection is indicated for hypercalcemia. It is also indicated for symptomatic Paget’s disease of bone and postmenopausal osteoporosis when alternative treatments are not suitable. The label states that fracture reduction has not been demonstrated.")],
  setmelanotide: [label("setmelanotide", "Imcivree (setmelanotide)", "NDA 213793", "70c3ccf7-4df0-4c75-ba07-fede9970c8d9", 15, "2026-11-18",
    "Imcivree is indicated to reduce excess body weight and maintain the reduction long term in specific conditions. They are acquired hypothalamic obesity from age four, and Bardet-Biedl syndrome or genetically confirmed POMC, PCSK1 or LEPR deficiency from age two.")],
  bremelanotide: [label("bremelanotide", "Vyleesi (bremelanotide)", "NDA 210557", "f1d0c1b5-2f39-4bad-a6a4-0066e3ad5dcf", 2, "2026-11-05",
    "Vyleesi is indicated for premenopausal women with acquired, generalized hypoactive sexual desire disorder. The label excludes postmenopausal women, men and use to enhance sexual performance.")],
  afamelanotide: [label("afamelanotide", "Scenesse (afamelanotide)", "NDA 210797", "94f53286-11dd-7fbb-e053-2a95a90a7c48", 11, "2026-05-11",
    "Scenesse is indicated to increase pain-free light exposure in adults with a history of phototoxic reactions from erythropoietic protoporphyria.")],

  // DailyMed holds no label for these two.
  "interferon-alfa": [{
    id: "interferon-alfa-application", tier: "reference", date: regulatoryReview, checkedOn: regulatoryReview,
    source: "openFDA, Drugs@FDA application BLA 103132, Intron A. Registry lookup.",
    url: "https://api.fda.gov/drug/drugsfda.json?search=application_number:BLA103132",
    locator: { label: "Drugs@FDA · BLA 103132", url: "https://www.accessdata.fda.gov/scripts/cder/daf/index.cfm?event=overview.process&ApplNo=103132" },
    scope: "Application number, original approval date and marketing status",
    text: "FDA approved Intron A, a brand of interferon alfa-2b, on June 4, 1986. The FDA application record still lists it as a prescription product.",
    limitation: "The application record covers one brand of interferon alfa-2b. It does not show whether the product is still supplied.",
  }],
  sermorelin: [{
    id: "sermorelin-fda-notice", tier: "reference", date: "2013-03-04", checkedOn: regulatoryReview,
    source: "FDA, Federal Register notice 2013-04827, Geref (sermorelin acetate).",
    url: "https://www.federalregister.gov/documents/2013/03/04/2013-04827/determination-that-geref-sermorelin-acetate-injection-05-milligrams-basevial-and-10-milligrams",
    scope: "Notice title and abstract",
    text: "In 2013 FDA determined that Geref (sermorelin acetate) injection was not withdrawn from sale for reasons of safety or effectiveness.",
    limitation: "The notice concerns past Geref products. It does not approve any sermorelin product sold today.",
  }],
};
