// Key by the original paper, so every profile using it shows the same notice.
// Resolve entries after comparing the notice with the passages in docs/citation-audit.md.
type Notice = { citation: string; href?: string; detail?: string };

const notices = new Map<string, Notice>([
  ["22397653", { citation: "New England Journal of Medicine (2012), 367, p. 780" }],
  ["25018121", { citation: "The Lancet (2014), 384, p. 1348" }],
  ["27533157", { citation: "JAMA · Incorrect Figures", href: "https://pubmed.ncbi.nlm.nih.gov/28118431/" }],
  ["38330987", { citation: "The Lancet Diabetes & Endocrinology", href: "https://pubmed.ncbi.nlm.nih.gov/41421369/" }],
  ["7984236", { citation: "Nature (1995), 374, p. 479", href: "https://www.nature.com/articles/374479a0" }],
  ["9820297", { citation: "The Lancet (1999), 353, p. 678" }],
  ["39814420", {
    citation: "BMJ · TESTS trial",
    href: "https://pmc.ncbi.nlm.nih.gov/articles/PMC12123687/",
    detail: "PubMed and the archived article agree on the mortality rates but report different hazard ratios. We omit the hazard ratio pending verification.",
  }],
]);

export function correctionNotice(pmid?: string) {
  return pmid ? notices.get(pmid) : undefined;
}
