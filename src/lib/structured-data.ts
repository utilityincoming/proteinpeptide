import {
  CLASS_META,
  SUBSTANCE_KIND_LABEL,
  citedClaims,
  type Compound,
} from "./compound";
import { compoundDescription } from "./compound-description";
import { molecularData } from "./molecular-data";
import { provenance } from "./provenance";
import { absoluteUrl } from "./site";

const SITE_NAME = "Protein Peptide";

/** Publisher object reused across pages. */
function organization() {
  return {
    "@type": "Organization",
    "@id": absoluteUrl("/#organization"),
    name: SITE_NAME,
    url: absoluteUrl("/"),
    publishingPrinciples: absoluteUrl("/trust"),
    ethicsPolicy: absoluteUrl("/trust"),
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
function compoundNodes(compound: Compound) {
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

  const sources = verifiedCited.map(provenance);
  const citation = [...new Map(sources.map(s => [s.key, s.schema])).values()];

  const entityType =
    compound.market === "approved"
      ? "Drug"
      : compound.part === "proteins"
        ? "MolecularEntity"
        : "ChemicalSubstance";

  const entityId = `${pageUrl}#entity`;
  const substance = {
    "@type": entityType === "MolecularEntity" ? entityType : [entityType, "MolecularEntity"],
    "@id": entityId,
    name: compound.name,
    ...(compound.aliases.length > 0 ? { alternateName: compound.aliases } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
    ...(molecular.formula ? { molecularFormula: molecular.formula } : {}),
    ...(molecular.weight !== undefined
      ? {
          molecularWeight: `${molecular.weight} g/mol`,
        }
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
    publishingPrinciples: absoluteUrl("/trust"),
    ...(lastReviewed ? { lastReviewed } : {}),
    breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
    ethicsPolicy: absoluteUrl("/trust"),
    mainEntity: { "@id": entityId },
    about: { "@id": entityId },
    citation: [{ "@type": "WebPage", url: absoluteUrl("/method"), name: "How we cite claims" }, ...citation],
  };

  const classLabel = CLASS_META[compound.molecularClass].label;
  const breadcrumb = {
    "@type": "BreadcrumbList",
    "@id": `${pageUrl}#breadcrumb`,
    itemListElement: [
      { name: "Home", item: absoluteUrl("/") },
      { name: "Catalog", item: absoluteUrl("/#record") },
      {
        name: classLabel,
        item: absoluteUrl(`/classes/${compound.molecularClass.replaceAll("_", "-")}`),
      },
      { name: compound.name, item: pageUrl },
    ].map((entry, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: entry.name,
      item: entry.item,
    })),
  };

  return { substance, medicalWebPage, breadcrumb };
}

export function compoundJsonLd(compound: Compound, comparison?: Compound) {
  const first = compoundNodes(compound);
  if (!comparison) return {
    "@context": "https://schema.org",
    "@graph": [first.substance, first.medicalWebPage, first.breadcrumb],
  };

  const second = compoundNodes(comparison);
  const url = absoluteUrl(`/compare/${[compound.slug, comparison.slug].sort().join("-vs-")}`);
  const name = `${compound.name} vs ${comparison.name}`;
  const dates = [first.medicalWebPage.lastReviewed, second.medicalWebPage.lastReviewed].filter((date): date is string => Boolean(date));
  return {
    "@context": "https://schema.org",
    "@graph": [
      first.substance, second.substance,
      {
        "@type": "MedicalWebPage", "@id": url, url, name,
        publishingPrinciples: absoluteUrl("/trust"),
        publisher: { "@id": absoluteUrl("/#organization") },
        ethicsPolicy: absoluteUrl("/trust"),
        mainEntity: [first.medicalWebPage.mainEntity, second.medicalWebPage.mainEntity],
        lastReviewed: dates.sort().at(-1),
        about: [first.medicalWebPage.about, second.medicalWebPage.about],
        citation: [...new Map([...(first.medicalWebPage.citation ?? []), ...(second.medicalWebPage.citation ?? [])].map(c => [c.url ?? c.name, c])).values()],
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList", "@id": `${url}#breadcrumb`,
        itemListElement: [
          { name: "Home", item: absoluteUrl("/") },
          { name: "Compare", item: absoluteUrl("/compare") },
          { name, item: url },
        ].map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
      },
    ],
  };
}
