import { CinemaNote } from "./CinemaDiscovery";
import { atlasRecordHref } from "@/lib/atlas-view";
import { RegistryReferences } from "./RegistryReferences";
import { registryIdentifiers } from "@/lib/registry-identifiers";
import { MolecularRelationships } from "./MolecularRelationships";
import { InsulinLessonLink } from "./InsulinLesson";
import { insulinIdentities } from "@/lib/insulin-identities";
import { ClaimSource } from "./ClaimSource";
import Link from "next/link";
import { compoundsInClass } from "@/lib/catalog";
import { TIER_META, citedClaims, isStub, type Compound } from "@/lib/compound";
import { identitySources, molecularData } from "@/lib/molecular-data";

import { MolecularFacts, ResidueGrid } from "./ProfileOverview";
import { MolecularArchitecture } from "./MolecularArchitecture";
import { architectureFor } from "@/lib/molecular-architecture";

export function StructuralIdentityBlock({ compound }: { compound: Compound }) {
  const molecular = molecularData(compound);
  const architecture = architectureFor(compound);
  const insulinIdentity = compound.slug === "insulin" || compound.slug === "insulin-lispro"
    ? insulinIdentities[compound.slug]
    : undefined;
  const identityClaim = citedClaims(compound).find((claim) => claim.id === insulinIdentity?.claimId);
  const sources = identitySources(compound);

  return (
    <section id="architecture" aria-labelledby="structural-identity" className="min-w-0 scroll-mt-36 rounded-xl border border-rule bg-paper-raised p-5 [overflow-wrap:anywhere] sm:p-6">
      <h2 id="structural-identity" className="font-serif text-2xl text-ink">
        Structural identity
      </h2>
      {architecture && <a data-atlas-focus={compound.slug} href={atlasRecordHref(compound.slug)} className="mt-1 inline-flex min-h-11 items-center text-sm text-nitrogen underline underline-offset-4">Explore this record in the molecular atlas</a>}
      {insulinIdentity && identityClaim && (
        <div className="mt-3 space-y-2 text-sm text-ink-soft">
          <p>{insulinIdentity.form} · <a data-primary-source="" href={insulinIdentity.url} className="text-nitrogen underline">{insulinIdentity.identifier}</a>.</p>
          <p>{insulinIdentity.numbering}</p>
          <p>{insulinIdentity.terms}</p>

          <ClaimSource claim={identityClaim} />
          <p><InsulinLessonLink /></p>
        </div>
      )}
      <MolecularArchitecture compound={compound} />
      {!architecture && molecular.notation && (
        <div className="mt-4 space-y-2 text-sm">
          <p className="text-xs font-semibold tracking-wider text-muted uppercase">Sequence · N to C</p>
          {molecular.residueLabels && molecular.residueLabels.length <= 60 && (
            <ResidueGrid tokens={molecular.residueLabels} />
          )}
          <p className="break-words font-mono text-ink">{molecular.notation}</p>
          {molecular.notation.includes("Aib") && <p>Aib · α-aminoisobutyric acid</p>}
          {molecular.notation.includes("αMeLeu") && <p>αMeLeu · α-methylleucine</p>}
          {compound.slug === "igf-1-lr3" && (
            <a href="#claim-lr3-variant" className="block text-nitrogen underline">PDB 3LRI chain A · See the deposited substitutions</a>
          )}
          {sources.filter(c => c.sequence).map(c => (
            <p key={c.id} className="text-ink-soft">{c.text}{" "}
              <a className="text-nitrogen underline" href={`#claim-${c.id}`}>{TIER_META[c.tier].short} · {c.source.replace(/\. Registry lookup\.$/, "")}</a>
            </p>
          ))}
        </div>
      )}
      <MolecularFacts compound={compound} molecular={molecular} />
      <CinemaNote slug={compound.slug} />
      <RegistryReferences slug={compound.slug} identifiers={registryIdentifiers(compound)} />
      <MolecularRelationships recordSlug={compound.slug} />
      <dl className="mt-4 grid gap-4 empty:hidden">
        {isStub(compound) && <div>
          <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Other records in this class</dt>
          <dd><ul>{compoundsInClass(compound.molecularClass).filter((entry) => entry.slug !== compound.slug).map((entry) => (
            <li key={entry.slug}><Link prefetch={false} href={`/compounds/${entry.slug}`} className="text-nitrogen underline">{entry.name}</Link></li>
          ))}</ul></dd>
        </div>}
        {compound.slug.startsWith("insulin-") && molecular.chains.length > 0 && (
          <div className="text-sm">
            <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Parent sequence</dt>
            <dd><Link prefetch={false} className="text-nitrogen underline" href="/compounds/insulin#claim-insulin-uniprot">
              REF · UniProtKB P01308 · Mature insulin chains
            </Link></dd>
          </div>
        )}
        {!isStub(compound) && !insulinIdentity && <div>
          <dt className="text-xs font-semibold tracking-wider text-muted uppercase">
            Identity sources
          </dt>
          <dd className="mt-1 space-y-2 text-sm text-ink">
            {sources.length ? sources.map((claim) => (
              <ClaimSource key={claim.id} claim={claim} />
            )) : "No cited identity source"}
          </dd>
        </div>}
      </dl>
    </section>
  );
}
