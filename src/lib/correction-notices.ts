// Key by the original paper, so every profile using it shows the same notice.
// Resolve entries after comparing the notice with the passages in docs/citation-audit.md.
type Notice = { citation: string; href?: string; detail?: string };

const notices = new Map<string, Notice>([
  ["22397653", {
    citation: "New England Journal of Medicine (2012), 367, p. 780",
    href: "https://www.nejm.org/doi/10.1056/NEJMx120051",
    detail: "The 23 August 2012 notice corrected the Figure 1 legend and the discussion. The paper originally reported that 61 patients had at least a 50% reduction in urinary free cortisol. At month 6, 50 of 103 patients had either a normal level or a reduction of at least 50%. The catalog reports the median change by month 2.",
  }],
  ["25018121", {
    citation: "The Lancet (2014), 384, p. 1348",
    detail: "The Lancet page for the Department of Error did not return the correction text. The catalog sentence and chart use the published estimates of a 1.42 and a 1.36 percentage-point decline in HbA1c. Those figures were left unchanged.",
  }],
  ["27533157", {
    citation: "JAMA · Incorrect Figures",
    href: "https://pubmed.ncbi.nlm.nih.gov/28118431/",
    detail: "The 24 January 2017 notice extends the Figure 3C Kaplan–Meier markers for major osteoporotic fractures, which had stopped one month early, and corrects the supplement eFigure 2 legend to a geometric mean of a ratio. The catalog sentence and chart use new morphometric vertebral fracture counts, not that figure.",
  }],
  ["38330987", {
    citation: "The Lancet Diabetes & Endocrinology",
    href: "https://www.thelancet.com/journals/landia/article/PIIS2213-8587(25)00399-7/fulltext",
    detail: "The 17 December 2025 notice says row 11 of Table 3 should read 32 (10%) in the survodutide total column. The catalog sentence and chart use the planned-treatment weight changes at 46 weeks, not that row.",
  }],
  ["7984236", {
    citation: "Nature (1995), 374, p. 479",
    href: "https://www.nature.com/articles/374479a0",
    detail: "The Nature page requires a subscription and did not return the correction text. The catalog sentence uses the abstract’s description of obesity in mice with ob mutations and does not quote a sequence. That sentence was left unchanged.",
  }],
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
