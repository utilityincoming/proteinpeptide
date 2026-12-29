import assert from "node:assert/strict";
import { test } from "node:test";
import { molecularAtlas } from "./molecular-atlas";
import { atlasViewHash, emptyAtlasView, filterAtlasView, parseAtlasView } from "./atlas-view";
import { isWorkspacePanel, parseWorkspaceView, workspaceHref, workspacePanels, type WorkspaceSection } from "./atlas-workspace";

test("workspace navigation round-trips existing atlas focus and exact search context", () => {
  const view = { record: "hgh", filters: { ...emptyAtlasView.filters, query: "UniProtKB P01241", motif: "F L R" } };
  assert.equal(workspaceHref("atlas-search", view), atlasViewHash(view));
  assert.deepEqual(parseAtlasView(atlasViewHash(view)), view);
  const sections = ["atlas-search", "atlas-results", "atlas-workspace", ...Object.keys(workspacePanels)] as WorkspaceSection[];
  for (const section of sections) {
    assert.deepEqual(parseWorkspaceView(workspaceHref(section, view)), { section, view });
    assert.deepEqual(parseWorkspaceView("#" + section), { section, view: emptyAtlasView });
    const restored = parseWorkspaceView(workspaceHref(section, view))!;
    assert.deepEqual(filterAtlasView(molecularAtlas().map(item => item.index), restored.view).map(item => item.slug), ["hgh"]);
  }
  assert.equal(parseAtlasView("#shared-motifs"), undefined);
  assert.equal(parseWorkspaceView("#claim-hgh-uniprot"), undefined);
  assert.equal(parseWorkspaceView("#graph-inspector"), undefined);
  assert.equal(isWorkspacePanel("atlas-results"), false);
  assert.equal(isWorkspacePanel("molecular-chemistry"), true);
  assert.equal(isWorkspacePanel("__proto__"), false);
});
test("normalizes workspace search fragments using existing bounds and allowlists", () => {
  const result = parseWorkspaceView("#molecular-forms?record=..%2Fhgh&topology=bad&motif=" + "x".repeat(300) + "&unknown=ignored");
  assert.equal(result?.section, "molecular-forms");
  assert.equal(result?.view.record, "");
  assert.equal(result?.view.filters.topology, "");
  assert.equal(result?.view.filters.motif.length, 256);
  assert.equal(workspaceHref("knowledge-graph", emptyAtlasView), "#knowledge-graph");
  assert.equal(parseWorkspaceView("#unknown?record=hgh"), undefined);
});
