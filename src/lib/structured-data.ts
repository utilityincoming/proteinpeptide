import {
  CLASS_META,
  PART_META,
  SUBSTANCE_KIND_LABEL,
  citedClaims,
  type Compound,
} from "./compound";
import { compoundDescription } from "./compound-description";
import { absoluteUrl } from "./site";

const SITE_NAME = "Protein Peptide";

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
          "Protein and peptide identities, evidence tiers, and source dates. Research-use-only entries are listed separately.",
        publisher: { "@id": absoluteUrl("/#organization") },
        inLanguage: "en",
      },
    ],
  };
}

/**
 * Per-compound graph: a MedicalWebPage describing the record, plus the
 * breadcrumb trail. Registry links populate `sameAs` and named sources
 * populate `citation`. The catalog does not record page modification dates.
 */
export function compoundJsonLd(compound: Compound) {
  const cited = citedClaims(compound);
  const pageUrl = absoluteUrl(`/compounds/${compound.slug}`);

  // Registry identity links (UniProtKB, PubChem, …) carried on reference claims.
  const sameAs = Array.from(
    new Set(
      cited
        .filter((claim) => claim.tier === "reference" && !claim.placeholder && claim.url)
        .map((claim) => claim.url as string),
    ),
  );

  const citation = cited.map((claim) => ({
    "@type": "CreativeWork",
    name: claim.source,
    ...(claim.url ? { url: claim.url } : {}),
  }));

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
    description: compoundDescription(compound),
    inLanguage: "en",
    isPartOf: { "@id": absoluteUrl("/#website") },
    publisher: { "@id": absoluteUrl("/#organization") },
    about: substance,
    ...(citation.length > 0 ? { citation } : {}),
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
