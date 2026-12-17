// Key by the original paper, so every profile using it shows the same notice.
// Resolve entries after comparing the notice with the passages in docs/citation-audit.md.
type Notice = { citation: string; href?: string; detail?: string };

const notices = new Map<string, Notice>([
  ["22397653", { citation: "New England Journal of Medicine (2012), 367, p. 780" }],
  ["25018121", { citation: "The Lancet (2014), 384, p. 1348" }],
  ["27533157", {
    citation: "JAMA · Incorrect Figures",
    href: "https://pubmed.ncbi.nlm.nih.gov/28118431/",
    detail: "The 24 January 2017 notice extends the Figure 3C Kaplan–Meier markers for major osteoporotic fractures, which had stopped one month early, and corrects the supplement eFigure 2 legend to a geometric mean of a ratio. The catalog sentence and chart use new morphometric vertebral fracture counts, not that figure.",
  }],
  ["38330987", { citation: "The Lancet Diabetes & Endocrinology", href: "https://pubmed.ncbi.nlm.nih.gov/41421369/" }],
  ["7984236", { citation: "Nature (1995), 374, p. 479", href: "https://www.nature.com/articles/374479a0" }],
  ["9820297", {
    citation: "The Lancet (1999), 353, p. 678",
    href: "https://doi.org/10.1016/S0140-6736(05)75483-0",
    detail: "The PubMed abstract and Table 4 of the US prescribing information agree on all three relapse counts. We could not verify what the journal correction changed.",
  }],
  ["39814420", {
    citation: "BMJ · TESTS trial",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12123687/",
    detail: "The BMJ corrected the 28-day mortality hazard ratio to 0.97 (95% confidence interval 0.76 to 1.24). The PubMed abstract still lists the earlier estimate.",
  }],
]);

export function correctionNotice(pmid?: string) {
  return pmid ? notices.get(pmid) : undefined;
}
