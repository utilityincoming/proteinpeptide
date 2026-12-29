import { atlasViewHash, parseAtlasView, emptyAtlasView, type AtlasView } from "./atlas-view";

export const workspacePanels = {
  "atlas-comparisons": { title: "Illustrated comparisons", description: "Reviewed pairwise backbone panels" },
  "shared-motifs": { title: "Shared residue motifs", description: "Exact windows and chain positions" },
  "molecular-chemistry": { title: "Molecular chemistry", description: "Filed links, terminal notation and residues" },
  "molecular-forms": { title: "Molecular forms", description: "Precursor scope, variants and mass" },
  "molecular-relationships": { title: "Filed relationships", description: "Checked relationships and supporting claims" },
  "knowledge-graph": { title: "Scientific knowledge graph", description: "Direct connections and reference nodes" },
} as const;
export type WorkspacePanelId = keyof typeof workspacePanels;
export type WorkspaceSection = WorkspacePanelId | "atlas-workspace" | "atlas-search" | "atlas-results";
export type WorkspaceView = { section: WorkspaceSection; view: AtlasView };

export function isWorkspacePanel(section: string): section is WorkspacePanelId {
  return Object.hasOwn(workspacePanels, section);
}

function isWorkspaceSection(section: string): section is WorkspaceSection {
  return isWorkspacePanel(section) || section === "atlas-workspace" || section === "atlas-search" || section === "atlas-results";
}

/** Keep the existing atlas-search fragment schema; the workspace may carry that same view between its anchors. */
export function parseWorkspaceView(hash: string): WorkspaceView | undefined {
  if (!hash.startsWith("#")) return;
  const [section, ...parts] = hash.slice(1).split("?");
  if (!isWorkspaceSection(section)) return;
  const view = parseAtlasView("#atlas-search" + (parts.length ? "?" + parts.join("?") : "")) ?? emptyAtlasView;
  return { section, view };
}
export function workspaceHref(section: WorkspaceSection, view: AtlasView) {
  return "#" + section + atlasViewHash(view).slice("#atlas-search".length);
}
