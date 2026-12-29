import type { KnowledgeEdge, KnowledgeGraph, KnowledgeNode } from "./knowledge-graph";
import { registryMatcher } from "./registry-identifiers";

type CompoundNode = Extract<KnowledgeNode, { type: "compound" }>;
type ReferenceNode = Extract<KnowledgeNode, { type: "reference_claim" }>;
type Connection = { node: KnowledgeNode; edges: KnowledgeEdge[] };
export type GraphConnection = Connection;
export type GraphIndex = ReturnType<typeof indexGraph>;

export function indexGraph(graph: KnowledgeGraph) {
  const nodes = new Map(graph.nodes.map(node => [node.id, node]));
  const incident = new Map<string, KnowledgeEdge[]>();
  for (const edge of graph.edges) {
    for (const id of [edge.from, edge.to]) {
      const list = incident.get(id) ?? [];
      list.push(edge);
      incident.set(id, list);
    }
  }
  const compounds = graph.nodes.filter((node): node is CompoundNode => node.type === "compound")
    .sort((a, b) => a.name.localeCompare(b.name, "en"));
  return { nodes, incident, compounds };
}

export function graphConnections(index: GraphIndex, id: string): Connection[] {
  if (!index.nodes.has(id)) return [];
  const grouped = new Map<string, Connection>();
  for (const edge of index.incident.get(id) ?? []) {
    const other = index.nodes.get(edge.from === id ? edge.to : edge.from);
    if (!other) continue;
    const connection = grouped.get(other.id) ?? { node: other, edges: [] };
    connection.edges.push(edge);
    grouped.set(other.id, connection);
  }
  return [...grouped.values()];
}

export function searchGraph(index: GraphIndex, query: string) {
  const entries = index.compounds.map(compound => ({
    compound,
    registryIdentifiers: graphConnections(index, compound.id).flatMap(({ node }) =>
      node.type === "registry_identifier" ? [{ kind: node.namespace, value: node.value }] : []),
  }));
  const exact = registryMatcher(entries, query);
  const text = query.trim().toLowerCase();
  return entries.filter(entry => exact ? exact(entry) :
    [entry.compound.name, entry.compound.slug, ...entry.compound.aliases].some(name => name.toLowerCase().includes(text)))
    .map(entry => entry.compound);
}

export function graphEvidence(index: GraphIndex, connection: Connection): ReferenceNode[] {
  const ids = new Set<string>();
  if (connection.node.type === "reference_claim") ids.add(connection.node.id);
  for (const edge of connection.edges) {
    if (edge.type === "registry_reference" || edge.type === "molecular_relationship")
      for (const id of edge.evidence) ids.add(id);
  }
  return [...ids].flatMap(id => {
    const node = index.nodes.get(id);
    return node?.type === "reference_claim" ? [node] : [];
  });
}

export function connectionLabel(node: KnowledgeNode) {
  return node.type === "reference_claim" ? node.source :
    node.type === "registry_identifier" ? node.label + " " + node.value : node.name;
}
