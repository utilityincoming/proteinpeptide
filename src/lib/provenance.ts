import type { Claim } from "./compound";

export function provenance(claim: Claim) {
  const href = claim.locator?.url ?? claim.url;
  const url = href ? new URL(href) : undefined;
  if (url) url.hash = "";
  const set =
    url?.hostname === "dailymed.nlm.nih.gov" && url.searchParams.get("setid");
  const key = set
    ? `DailyMed-${set}-${url?.searchParams.get("version") ?? "record"}`
    : (url?.href ?? claim.source);
  const title = set
    ? claim.source.split(
        /, (?:indications|description|section)|\. SPL version/i,
      )[0]
    : claim.source;
  const article =
    url?.hostname === "pubmed.ncbi.nlm.nih.gov" || url?.hostname === "doi.org";
  const regulatory = Boolean(set || url?.hostname.endsWith(".fda.gov"));
  const type = article
    ? "ScholarlyArticle"
    : /\blegislation\b/i.test(claim.source)
      ? "Legislation"
      : /\bguideline\b/i.test(claim.source)
        ? "MedicalGuideline"
        : regulatory
          ? "DigitalDocument"
          : "CreativeWork";
  return {
    key,
    title,
    href,
    type,
    id: "source-" + key,
    schema: {
      "@type": type,
      name: title,
      url: url?.href,
      ...(article && claim.date && !claim.placeholder
        ? { datePublished: claim.date }
        : {}),
    },
  };
}
