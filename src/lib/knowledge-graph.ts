import { CLASS_META, type Claim, type Compound, type MolecularClass } from "./compound";
import { classPath } from "./class-hubs";
import { architectureFor } from "./molecular-architecture";
import { molecularRelationshipReport, type MolecularRelationship } from "./molecular-relationships";
import { registryIdentifiers, registryLabels, type RegistryKind } from "./registry-identifiers";
import { absoluteUrl } from "./site";

export const graphPath = "/molecular-graph.json";
export const graphSchemaVersion = 1;
const nodeTypes = ["compound", "catalog_class", "registry_identifier", "reference_claim"] as const;
const edgeTypes = ["catalog_membership", "checked_reference", "sequence_reference", "annotation_reference", "precursor_reference", "registry_reference", "molecular_relationship"] as const;

type NodeBase = { id: string };
type CompoundNode = NodeBase & {
  type: "compound"; slug: string; name: string; aliases: string[]; kind: Compound["kind"]; url: string; lastReviewed: string;
  architecture?: { residueCount: number; chains: { name: string; residueCount: number }[]; numbering: string; form?: string; provenance?: string };
};
type ClassNode = NodeBase & { type: "catalog_class"; classId: MolecularClass; name: string; url: string };
type IdentifierNode = NodeBase & { type: "registry_identifier"; namespace: RegistryKind; value: string; label: string };
type ReferenceNode = NodeBase & {
  type: "reference_claim"; compoundId: string; claimId: string; claimUrl: string; source: string; sourceUrl: string;
  date: string; checkedOn: string; scope?: string; locator?: Claim["locator"]; tier: "reference";
};
export type KnowledgeNode = CompoundNode | ClassNode | IdentifierNode | ReferenceNode;
type EdgeBase = { id: string; from: string; to: string };
export type KnowledgeEdge =
  | (EdgeBase & { type: "catalog_membership" | "checked_reference" | "sequence_reference" })
  | (EdgeBase & { type: "annotation_reference"; annotations: { kind: string; label: string }[] })
  | (EdgeBase & { type: "precursor_reference"; count: number; scope: "parent_protein" | "mapped_precursor" | "reported_precursor"; label: string })
  | (EdgeBase & { type: "registry_reference"; scope: string; evidence: string[] })
  | (EdgeBase & { type: "molecular_relationship"; kind: MolecularRelationship["kind"]; summary: string; evidence: string[]; direction: "filed_order" });

const compoundId = (slug: string) => "compound:" + slug;
const classId = (id: MolecularClass) => "class:" + id;
const identifierId = (kind: RegistryKind, value: string) => "identifier:" + kind + ":" + value;
const claimId = (slug: string, id: string) => "claim:" + slug + ":" + id;
const edgeId = (type: KnowledgeEdge["type"], from: string, to: string) => type + "|" + from + "|" + to;
const ordered = <T extends { id: string }>(items: T[]) => items.sort((a,b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0);
function httpsUrl(value?: string) {
  try { const url = new URL(value ?? ""); return url.protocol === "https:" && !!url.hostname && !url.username && !url.password; }
  catch { return false; }
}
function counts<T extends string>(types: readonly T[], values: readonly { type: T }[]) {
  return Object.fromEntries(types.map(type => [type, values.filter(value => value.type === type).length])) as Record<T, number>;
}
function totals(nodes: KnowledgeNode[], edges: KnowledgeEdge[]) {
  return { nodes: counts(nodeTypes, nodes), edges: counts(edgeTypes, edges), nodeCount: nodes.length, edgeCount: edges.length };
}
export type KnowledgeGraph = {
  schemaVersion: typeof graphSchemaVersion; datasetUrl: string; catalogUrl: string; atlasUrl: string;
  scope: string[]; summary: ReturnType<typeof totals>; nodes: KnowledgeNode[]; edges: KnowledgeEdge[];
};

/** Structural validation independent of the catalog projection. Every scientific edge must retain its source boundary. */
export function validateKnowledgeGraph(graph: KnowledgeGraph) {
  const errors: string[] = [];
  if (graph.schemaVersion !== graphSchemaVersion || graph.datasetUrl !== absoluteUrl(graphPath) || graph.catalogUrl !== absoluteUrl("/catalog.json") || graph.atlasUrl !== absoluteUrl("/molecular-atlas")) errors.push("invalid graph version or dataset URLs");
  const nodes = new Map<string, KnowledgeNode>();
  const seen = new Set<string>();
  const membership = new Map<string,number>();
  const sequence = new Map<string,number>();
  const ownership = new Map<string,number>();
  const identifiers = new Set<string>();
  const classes = new Set<string>();
  const related = new Set<string>();
  const increment = (map: Map<string,number>, id: string) => map.set(id, (map.get(id) ?? 0) + 1);
  for (const node of graph.nodes) {
    if (nodes.has(node.id)) errors.push("duplicate node " + node.id);
    nodes.set(node.id,node);
    if (node.type === "compound") {
      const a = node.architecture;
      if (node.id !== compoundId(node.slug) || node.url !== absoluteUrl("/compounds/" + node.slug)) errors.push("invalid compound identity " + node.id);
      if (a && (a.residueCount <= 0 || !a.chains.length || a.chains.some(c => !c.name.trim() || !Number.isInteger(c.residueCount) || c.residueCount <= 0) ||
        a.chains.reduce((n,c) => n + c.residueCount,0) !== a.residueCount)) errors.push("invalid displayed chain counts " + node.id);
    } else if (node.type === "catalog_class" && (node.id !== classId(node.classId) || node.url !== absoluteUrl(classPath(node.classId)))) errors.push("invalid class identity " + node.id);
    else if (node.type === "registry_identifier" && node.id !== identifierId(node.namespace,node.value)) errors.push("invalid identifier identity " + node.id);
    else if (node.type === "reference_claim" && (node.tier !== "reference" || !node.source.trim() || !/^\d{4}-\d{2}-\d{2}$/.test(node.checkedOn) ||
      !/^\d{4}(?:-\d{2}(?:-\d{2})?)?$/.test(node.date) || node.date > node.checkedOn || !httpsUrl(node.sourceUrl) || (node.locator && !httpsUrl(node.locator.url)) || !httpsUrl(node.claimUrl))) errors.push("invalid checked reference " + node.id);
  }
  for (const edge of graph.edges) {
    const fail = (what: string) => errors.push(edge.id + ": " + what);
    if (seen.has(edge.id) || edge.id !== edgeId(edge.type,edge.from,edge.to)) fail("duplicate or inconsistent edge id");
    seen.add(edge.id);
    const from = nodes.get(edge.from), to = nodes.get(edge.to);
    if (from?.type !== "compound" || !to) { fail("unresolved endpoint"); continue; }
    if (edge.type === "catalog_membership") {
      if (to.type !== "catalog_class") fail("membership is not a catalog class");
      else { increment(membership, from.id); classes.add(to.id); }
    } else if (edge.type === "registry_reference" || edge.type === "molecular_relationship") {
      const owners = new Set<string>();
      for (const id of edge.evidence) {
        const ref = nodes.get(id);
        if (ref?.type !== "reference_claim") fail("missing checked evidence " + id);
        else owners.add(ref.compoundId);
      }
      if (new Set(edge.evidence).size !== edge.evidence.length) fail("duplicate evidence");
      if (edge.type === "registry_reference") {
        if (to.type !== "registry_identifier" || !edge.scope.trim() || edge.evidence.length !== 1 || owners.size !== 1 || !owners.has(from.id)) fail("invalid registry scope");
        else identifiers.add(to.id);
      } else {
        const pair = [from.id,to.id].sort().join("|");
        if (to.type !== "compound" || from.id === to.id || edge.direction !== "filed_order" || !edge.summary.trim() ||
          owners.size !== 2 || !owners.has(from.id) || !owners.has(to.id) || related.has(pair)) fail("invalid or duplicate molecular relationship");
        related.add(pair);
      }
    } else {
      if (to.type !== "reference_claim" || to.compoundId !== from.id) { fail("reference is not scoped to the compound"); continue; }
      if (edge.type === "checked_reference") increment(ownership,to.id);
      if (edge.type === "sequence_reference") increment(sequence,from.id);
      if (edge.type === "annotation_reference" && (!edge.annotations.length || edge.annotations.some(a => !a.kind || !a.label.trim()))) fail("missing filed annotations");
      if (edge.type === "precursor_reference" && (!Number.isInteger(edge.count) || edge.count < 1 || !edge.label.trim())) fail("invalid precursor scope");
    }
  }
  for (const node of graph.nodes) {
    if (node.type === "compound" && (membership.get(node.id) !== 1 || (sequence.get(node.id) ?? 0) !== (node.architecture ? 1 : 0))) errors.push("incomplete compound projection " + node.id);
    else if (node.type === "reference_claim") {
      const owner = nodes.get(node.compoundId);
      if (owner?.type !== "compound" || ownership.get(node.id) !== 1 || node.id !== claimId(owner.slug,node.claimId) ||
        node.claimUrl !== absoluteUrl("/compounds/" + owner.slug + "#claim-" + node.claimId)) errors.push("unowned or mismatched reference " + node.id);
    } else if (node.type === "registry_identifier" && !identifiers.has(node.id)) errors.push("unreferenced identifier " + node.id);
    else if (node.type === "catalog_class" && !classes.has(node.id)) errors.push("empty class " + node.id);
  }
  if (JSON.stringify(graph.summary) !== JSON.stringify(totals(graph.nodes,graph.edges))) errors.push("inconsistent graph counts");
  return errors;
}

/** A reproducible, catalog-derived graph. No inferred edges, external fetches, or generated timestamps. */
export function knowledgeGraphReport(records: readonly Compound[]) {
  const nodes = new Map<string, KnowledgeNode>();
  const edges: KnowledgeEdge[] = [];
  const errors: string[] = [];
  const put = (node: KnowledgeNode) => {
    if (nodes.has(node.id)) errors.push("duplicate filed node " + node.id);
    else nodes.set(node.id,node);
  };
  for (const record of records) {
    const from = compoundId(record.slug);
    const family = classId(record.molecularClass);
    if (!nodes.has(family)) put({ id:family, type:"catalog_class", classId:record.molecularClass, name:CLASS_META[record.molecularClass].label, url:absoluteUrl(classPath(record.molecularClass)) });
    const a = architectureFor(record);
    put({id:from,type:"compound",slug:record.slug,name:record.name,aliases:[...record.aliases],kind:record.kind,url:absoluteUrl("/compounds/"+record.slug),lastReviewed:record.lastReviewed,
      architecture:a ? {residueCount:a.tracks.reduce((n,t)=>n+t.residues.length,0),chains:a.tracks.map(t=>({name:t.name,residueCount:t.residues.length})),numbering:a.numbering,form:a.provenance?.form,provenance:a.provenance?.revision} : undefined});
    edges.push({id:edgeId("catalog_membership",from,family),type:"catalog_membership",from,to:family});
    for (const claim of record.claims) {
      if (claim.tier !== "reference" || claim.placeholder || !claim.checkedOn) continue;
      const to = claimId(record.slug,claim.id);
      if (!claim.source.trim() || !claim.url || !httpsUrl(claim.url) || (claim.locator && !httpsUrl(claim.locator.url))) { errors.push("invalid filed reference " + to); continue; }
      put({ id:to,type:"reference_claim",compoundId:from,claimId:claim.id,claimUrl:absoluteUrl("/compounds/"+record.slug+"#claim-"+claim.id),
        source:claim.source,sourceUrl:claim.url,date:claim.date,checkedOn:claim.checkedOn,scope:claim.scope,locator:claim.locator,tier:"reference" });
      edges.push({id:edgeId("checked_reference",from,to),type:"checked_reference",from,to});
    }
    const checked = (id: string) => {
      const to = claimId(record.slug,id);
      if (!nodes.has(to)) { errors.push("unresolved structural reference "+to); return; }
      return to;
    };
    if (a) {
      const to = checked(a.sequenceClaimId);
      if (to) edges.push({id:edgeId("sequence_reference",from,to),type:"sequence_reference",from,to});
      const groups = new Map<string,{kind:string;label:string}[]>();
      for (const feature of a.features) {
        const items = groups.get(feature.claimId) ?? [];
        items.push({kind:feature.kind,label:feature.label}); groups.set(feature.claimId,items);
      }
      for (const [id,annotations] of groups) {
        const to = checked(id);
        if (to) edges.push({id:edgeId("annotation_reference",from,to),type:"annotation_reference",from,to,annotations});
      }
      const precursor = a.molecular.precursorReference;
      if (precursor) {
        const to = checked(precursor.claimId);
        if (to) edges.push({id:edgeId("precursor_reference",from,to),type:"precursor_reference",from,to,count:precursor.count,scope:precursor.kind,label:precursor.label});
      }
    }
    for (const identifier of registryIdentifiers(record)) {
      const evidence = checked(identifier.claimId);
      if (!evidence) continue;
      const to = identifierId(identifier.kind,identifier.value);
      if (!nodes.has(to)) put({id:to,type:"registry_identifier",namespace:identifier.kind,value:identifier.value,label:registryLabels[identifier.kind]});
      edges.push({id:edgeId("registry_reference",from,to),type:"registry_reference",from,to,scope:identifier.scope,evidence:[evidence]});
    }
  }
  const relationships = molecularRelationshipReport(records);
  errors.push(...relationships.errors);
  for (const relationship of relationships.relationships) {
    const from = compoundId(relationship.from.slug), to = compoundId(relationship.to.slug);
    const evidence = relationship.sources.map(source => claimId(source.slug,source.claimId)).sort();
    if (evidence.some(id=>!nodes.has(id))) { errors.push("unresolved relationship evidence "+relationship.id); continue; }
    edges.push({id:edgeId("molecular_relationship",from,to),type:"molecular_relationship",from,to,kind:relationship.kind,summary:relationship.summary,evidence,direction:"filed_order"});
  }
  const nodeList = ordered([...nodes.values()]);
  const edgeList = ordered(edges);
  const graph: KnowledgeGraph = {schemaVersion:graphSchemaVersion,datasetUrl:absoluteUrl(graphPath),catalogUrl:absoluteUrl("/catalog.json"),atlasUrl:absoluteUrl("/molecular-atlas"),
    scope:["Catalog classes are editorial filing categories, not inferred biological relationships.","Only checked reference claims are represented; clinical, preclinical and other evidence remain in the catalog.","Registry identifiers reference filed entries, not chemical or clinical equivalence.","Displayed architecture counts refer to the selected backbone, not a complete proteoform.","Molecular relationship direction preserves filed order only, not inferred ancestry or causality."],
    summary:totals(nodeList,edgeList),nodes:nodeList,edges:edgeList};
  return {graph,errors:[...errors,...validateKnowledgeGraph(graph)]};
}

export function knowledgeGraph(records: readonly Compound[]) {
  const report = knowledgeGraphReport(records);
  if (report.errors.length) throw new Error("Knowledge graph integrity: " + report.errors.join("; "));
  return report.graph;
}
