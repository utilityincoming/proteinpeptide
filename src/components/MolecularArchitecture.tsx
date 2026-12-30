import type { Compound } from "@/lib/compound";
import { architectureFor } from "@/lib/molecular-architecture";
import { BackboneSchematic } from "./BackboneSchematic";

export function MolecularArchitecture({ compound }: { compound: Compound }) {
  const architecture = architectureFor(compound);
  if (!architecture) return null;
  const { tracks, molecular, features, sequenceClaim, massClaim, numbering, cohort, provenance } = architecture;
  const claimLink = "text-nitrogen underline underline-offset-4";
  return (
    <figure data-molecular-architecture={compound.slug} data-architecture-pilot={cohort === "pilot" ? compound.slug : undefined} data-architecture-expansion={cohort === "expansion" ? compound.slug : undefined} data-architecture-coverage={cohort === "coverage" ? compound.slug : undefined} data-architecture-provenance={cohort === "provenance" ? compound.slug : undefined} data-architecture-chemistry={cohort === "chemistry" ? compound.slug : undefined} data-architecture-named={cohort === "named" ? compound.slug : undefined} data-architecture-therapeutic={cohort === "therapeutic" ? compound.slug : undefined} data-architecture-mature={cohort === "mature" ? compound.slug : undefined} data-architecture-neurotrophic={cohort === "neurotrophic" ? compound.slug : undefined} data-architecture-fgf={cohort === "fgf" ? compound.slug : undefined} data-architecture-igfbp={cohort === "igfbp" ? compound.slug : undefined} data-architecture-globin={cohort === "globin" ? compound.slug : undefined} data-architecture-redox={cohort === "redox" ? compound.slug : undefined} data-architecture-carrier={cohort === "carrier" ? compound.slug : undefined} data-architecture-hematopoietic={cohort === "hematopoietic" ? compound.slug : undefined} data-architecture-cardiac={cohort === "cardiac" ? compound.slug : undefined} data-architecture-regulatory={cohort === "regulatory" ? compound.slug : undefined} data-architecture-identity={cohort === "identity" ? compound.slug : undefined} className="mt-4 border-y border-rule py-4">
      <figcaption className="font-semibold text-ink">Molecular architecture</figcaption>
      <p className="mt-1 text-sm text-ink-soft">{numbering}</p>
      <div className="backbone-grid mt-3 grid justify-items-center rounded-lg border border-rule bg-paper p-1 sm:p-3">
        <BackboneSchematic drawingId="record-backbone" name={compound.name} architecture={architecture} />
      </div>
      <p className="mt-2 text-xs text-muted">Backbone positions only; not a 3D conformation.
        {features.some(f => f.kind === "bond" || f.kind === "conjugate") && " Dashed lines denote cited disulfide links."}
        {features.some(f => f.kind === "conjugate") && " The attached cysteine is not counted as part of the peptide backbone."}
        {features.some(f => f.kind === "ring" && f.closure !== "backbone") && " Solid arcs denote cited cyclic links."}
        {features.some(f => f.kind === "ring" && f.closure === "backbone") && " The solid polygon is a closed peptide backbone; the highlighted edge closes the ring."}
        {features.some(f => f.kind === "marker") && " Raised dots denote cited residues or modifications."}</p>
      <ul className="mt-3 divide-y divide-rule border-y border-rule text-sm text-ink-soft">
        {features.map(feature => (
          <li key={feature.label} data-architecture-feature={feature.kind} className="grid grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-4 py-2">
            <span className="[overflow-wrap:anywhere]">{feature.label}</span>
            <a data-architecture-reference="feature" href={`#claim-${feature.claimId}`} className={`inline-flex min-h-11 items-center ${claimLink}`}>REF<span className="sr-only"> · {feature.label}</span></a>
          </li>
        ))}
      </ul>
      <dl className="mt-4 grid gap-3 text-sm">
        {provenance && <div data-structural-provenance="">
          <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Structural provenance</dt>
          {"review" in provenance ? <dd className="mt-1 text-ink-soft" data-backbone-review={compound.slug}>
            {provenance.form}.{" "}
            <a href={provenance.review.url} className={claimLink}>{provenance.review.passage}</a>
            {" · "}backbone checked <time dateTime={provenance.review.checkedOn}>{provenance.review.checkedOn}</time>.
          </dd> : <dd className="mt-1 text-ink-soft">{provenance.form}. {provenance.basis.kind === "insulin_delta" ? "Filed changes relative to mature human insulin." : provenance.basis.kind === "mature_chain" ? "Canonical mature chain with precursor boundaries; no form-specific mass asserted." : "Backbone transcribed from the filed molecular description."} {provenance.revision === "versioned" ? "Versioned label" : provenance.revision === "registry" ? "Registry lookup (not an archived snapshot)" : "Dated label (not an archived version)"} · checked <time dateTime={sequenceClaim.checkedOn}>{sequenceClaim.checkedOn}</time>.</dd>}
        </div>}
        <div>
          <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Sequence reference</dt>
          <dd><a data-primary-source="" href={sequenceClaim.locator?.url ?? sequenceClaim.url} className={claimLink}>{sequenceClaim.source}</a>
            {" · "}<a data-architecture-reference="sequence" href={`#claim-${sequenceClaim.id}`} className={claimLink}>View claim</a></dd>
        </div>
        <div>
          <dt className="text-xs font-semibold tracking-wider text-muted uppercase">Cited molecular weight</dt>
          <dd className="mt-1 text-ink">
            {massClaim && molecular.weight !== undefined ? (
              <>
                <span className="font-semibold tabular-nums">{compound.slug === "hgh" ? "≈ " : ""}{molecular.weight.toLocaleString("en-US", { maximumFractionDigits: 10 })} g/mol</span>
                {" · "}<a data-primary-source="" href={massClaim.locator?.url ?? massClaim.url} className={claimLink}>{massClaim.source}</a>
                {" · "}<a data-architecture-reference="mass" href={`#claim-${massClaim.id}`} className={claimLink}>View claim</a>
              </>
            ) : "Not filed for this molecular form."}
          </dd>
        </div>
      </dl>
      {tracks.length > 0 && (
        <details data-research-disclosure="architecture_sequence" className="mt-3 text-sm">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold text-nitrogen">Inspect backbone sequence by chain</summary>
          {tracks.map(track => (
            <div key={track.name} className="mt-2">
              <p className="text-muted">{track.name} · {track.residues.length} residues</p>
              <p className="mt-1 break-words font-mono text-ink [overflow-wrap:anywhere]">{track.residues.join(track.residues.some(r => r.length > 1) ? " " : "")}</p>
            </div>
          ))}
          {molecular.notation && <div className="mt-3">
            <p className="text-muted">Filed notation</p>
            <p className="mt-1 break-words font-mono text-ink [overflow-wrap:anywhere]">{molecular.notation}</p>
            {molecular.notation.includes("Aib") && <p className="mt-1 text-muted">Aib · α-aminoisobutyric acid</p>}
          </div>}
        </details>
      )}
    </figure>
  );
}
