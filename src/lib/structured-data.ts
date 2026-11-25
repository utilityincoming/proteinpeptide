import {
  CLASS_META,
  SUBSTANCE_KIND_LABEL,
  citedClaims,
  type Compound,
} from "./compound";
import { compoundDescription } from "./compound-description";
import { molecularData } from "./molecular-data";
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
 * Per-compound graph: a MolecularEntity / Drug / ChemicalSubstance node,
 * a MedicalWebPage describing the record with publishingPrinciples and
 * lastReviewed, plus the 4-step BreadcrumbList.
 */
export function compoundJsonLd(compound: Compound) {
  const cited = citedClaims(compound);
  const verifiedCited = cited.filter((claim) => !claim.placeholder);
  const pageUrl = absoluteUrl(`/compounds/${compound.slug}`);
  const molecular = molecularData(compound);

  // Registry identity links (UniProtKB, PubChem, …) carried on reference claims.
  const sameAs = Array.from(
    new Set(
      verifiedCited
        .filter((claim) => claim.tier === "reference" && claim.url)
        .map((claim) => claim.url as string),
    ),
  );

  const dates = verifiedCited
    .map((claim) => claim.date)
    .filter((date): date is string => Boolean(date));
  const lastReviewed =
    dates.length > 0
      ? dates.reduce((latest, date) => (date > latest ? date : latest))
      : undefined;

  const sequenceRepresentation =
    molecular.chains.length > 0
      ? molecular.chains.map((chain) => chain.sequence).join(" / ")
      : molecular.notation;

  const citation = verifiedCited.map((claim) => ({
    "@type": "CreativeWork",
    name: claim.source,
    ...(claim.url ? { url: claim.url } : {}),
  }));

  const entityType =
    compound.market === "approved"
      ? "Drug"
      : compound.part === "proteins"
        ? "MolecularEntity"
        : "ChemicalSubstance";

  const entityId = `${pageUrl}#entity`;
  const substance = {
    "@type": entityType,
    "@id": entityId,
    name: compound.name,
    ...(compound.aliases.length > 0 ? { alternateName: compound.aliases } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(molecular.formula ? { molecularFormula: molecular.formula } : {}),
    ...(molecular.weight !== undefined
      ? {
          molecularWeight: {
            "@type": "QuantitativeValue",
            value: molecular.weight,
            unitText: "g/mol",
          },
        }
      : {}),
    ...(sequenceRepresentation
      ? { hasRepresentation: sequenceRepresentation }
      : {}),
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
    publishingPrinciples: absoluteUrl("/method"),
    ...(lastReviewed ? { lastReviewed } : {}),
    about: { "@id": entityId },
    ...(citation.length > 0 ? { citation } : {}),
  };

  const classLabel = CLASS_META[compound.molecularClass].label;
  const breadcrumb = {
    "@type": "BreadcrumbList",
    itemListElement: [
      { name: "Home", item: absoluteUrl("/") },
      { name: "Catalog", item: absoluteUrl("/#record") },
      {
        name: classLabel,
        item: absoluteUrl(`/#${compound.part}-${compound.molecularClass}`),
      },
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
    "@graph": [substance, medicalWebPage, breadcrumb],
  };
}
