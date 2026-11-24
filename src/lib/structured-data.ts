import {
  CLASS_META,
  PART_META,
  SUBSTANCE_KIND_LABEL,
  citedClaims,
  type Compound,
} from "./compound";
import { absoluteUrl } from "./site";

const SITE_NAME = "Protein Peptide";

/** Newest source date among a compound's cited claims (ISO), or undefined. */
export function newestSourceDate(compound: Compound): string | undefined {
  const dates = citedClaims(compound).map((claim) => claim.date).filter(Boolean);
  if (dates.length === 0) return undefined;
  return dates.reduce((latest, date) => (date > latest ? date : latest));
}

/** Publisher object reused across pages. */
function organization() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: SITE_NAME,
    url: absoluteUrl("/"),
    logo: {
      "@type": "ImageObject",
      url: absoluteUrl("/brand/mark.svg"),
    },
  };
}

/** Sitewide WebSite + Organization graph, rendered once in the root layout. */
export function siteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      organization(),
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: SITE_NAME,
        url: absoluteUrl("/"),
        description:
          "Look up proteins and peptides and see the type of evidence and source date for each claim.",
        publisher: { "@id": absoluteUrl("/#organization") },
        inLanguage: "en",
      },
    ],
  };
}

/**
 * Per-compound graph: a MedicalWebPage describing the record, plus the
 * breadcrumb trail. Every field is drawn from cited claims already on the
 * page — registry links become `sameAs`, named sources become `citation`,
 * and the newest source date becomes `dateModified`. No reviewer or author
 * is asserted, because none is recorded.
 */
export function compoundJsonLd(compound: Compound) {
  const cited = citedClaims(compound);
  const pageUrl = absoluteUrl(`/compounds/${compound.slug}`);

  // Registry identity links (UniProtKB, PubChem, …) carried on reference claims.
  const sameAs = Array.from(
    new Set(
      cited
        .filter((claim) => claim.tier === "reference" && claim.url)
        .map((claim) => claim.url as string),
    ),
  );

  const citation = cited.map((claim) => ({
    "@type": "CreativeWork",
    name: claim.source,
    ...(claim.url ? { url: claim.url } : {}),
  }));

  const dateModified = newestSourceDate(compound);

  const substance = {
    "@type": "ChemicalSubstance",
    name: compound.name,
    ...(compound.aliases.length > 0 ? { alternateName: compound.aliases } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    description: `${SUBSTANCE_KIND_LABEL[compound.kind]} · ${
      CLASS_META[compound.molecularClass].label
    }`,
  };

  const medicalWebPage = {
    "@type": "MedicalWebPage",
    "@id": pageUrl,
    url: pageUrl,
    name: `${compound.name} — ${SITE_NAME}`,
    description: compound.overview,
    inLanguage: "en",
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": absoluteUrl("/#organization") },
    about: substance,
    ...(citation.length > 0 ? { citation } : {}),
    ...(dateModified ? { dateModified } : {}),
  };

  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: SITE_NAME, item: absoluteUrl("/") },
      { name: PART_META[compound.part].label, item: absoluteUrl(`/#${compound.part}`) },
      { name: compound.name, item: pageUrl },
    ].map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };

  return {
    "@context": "https://schema.org",
    "@graph": [medicalWebPage, breadcrumb],
  };
}
