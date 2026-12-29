import assert from "node:assert/strict";
import { test } from "node:test";
import { compounds } from "./catalog";
import { knowledgeGraph } from "./knowledge-graph";
import { connectionLabel, graphConnections, graphEvidence, indexGraph, searchGraph } from "./knowledge-graph-explorer";

const index = indexGraph(knowledgeGraph(compounds));

test("graph discovery resolves all records, aliases and exact identifiers without conflating identity", () => {
  assert.equal(searchGraph(index, "").length, 125);
  for (const query of ["P01241", "UniProtKB P01241", "uniprot:p01241"]) {
    assert.deepEqual(searchGraph(index, query).map(node => node.slug).sort(), ["hgh", "hgh-fragment-176-191"]);
  }
  assert.deepEqual(searchGraph(index, "UniProtKB P0124"), []);
  assert.ok(searchGraph(index, "insulin").some(node => node.slug === "insulin"));
  assert.deepEqual(graphConnections(index, "unknown"), []);
  const accession = graphConnections(index, "compound:hgh").find(item => item.node.id === "identifier:uniprot:P01241")!;
  assert.equal(connectionLabel(accession.node), "UniProtKB P01241");
  const members = graphConnections(index, accession.node.id);
  assert.equal(members.length, 2);
  assert.ok(members.some(item => item.node.id === "compound:hgh-fragment-176-191" &&
    item.edges.some(edge => edge.type === "registry_reference" && edge.scope === "Parent protein reference")));
  assert.ok(graphEvidence(index, accession).every(node => node.compoundId === "compound:hgh"));
});

test("one-hop exploration preserves edge scope, incoming filed relationships and checked evidence", () => {
  const neighborhood = graphConnections(index, "compound:pegfilgrastim");
  const relationship = neighborhood.find(item => item.node.id === "compound:filgrastim")!;
  assert.ok(relationship.edges.some(edge => edge.type === "molecular_relationship"));
  const evidence = graphEvidence(index, relationship);
  assert.ok(evidence.some(node => node.id === "claim:pegfilgrastim:pegfilgrastim-attachment"));
  assert.ok(evidence.every(node => node.checkedOn && node.sourceUrl && node.claimUrl && node.tier === "reference"));
  const reference = neighborhood.find(item => item.edges.some(edge => edge.type === "sequence_reference"))!;
  assert.ok(reference.edges.some(edge => edge.type === "checked_reference"));
  assert.equal(graphEvidence(index, reference).length, 1);
  assert.equal(new Set(neighborhood.map(item => item.node.id)).size, neighborhood.length);
  const classification = neighborhood.find(item => item.node.type === "catalog_class")!;
  assert.deepEqual(graphEvidence(index, classification), []);
  assert.ok(graphConnections(index, classification.node.id).every(item => item.edges.every(edge => edge.type === "catalog_membership")));
  assert.ok(!graphConnections(index, "compound:abaloparatide").some(item => item.node.type === "compound"));
});
