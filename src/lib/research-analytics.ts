// Categorical research events only: never return a URL, slug, query, fragment, or link text.
type PageKind = "compound" | "pair" | "trial" | "guide" | "guide_index";
type Properties = Record<string, string | boolean>;
type ResearchEvent = { name: string; properties: Properties };

function kind(path: string): PageKind | undefined {
  if (path === "/topics") return "guide_index";
  const match = /^\/(compounds|compare|trials|topics)\/[a-z0-9-]+$/.exec(path);
  if (!match) return;
  const routes: Record<string, PageKind> = { compounds: "compound", compare: "pair", trials: "trial", topics: "guide" };
  return routes[match[1]];
}

function internal(href: string, origin: string) {
  try {
    const url = new URL(href, origin);
    return url.origin === origin && /^https?:$/.test(url.protocol) ? url : undefined;
  } catch { return undefined; }
}

export function discoveryClick(path: string, origin: string, href: string, placement: string): ResearchEvent | undefined {
  const from = kind(path);
  const url = internal(href, origin);
  const to = url && kind(url.pathname);
  if (!from || !url || !to || url.pathname === path) return;
  const related = ["compound", "pair", "trial"].includes(from);
  const allowed = (
    (related && ["preview", "expanded"].includes(placement) && ["pair", "trial", "guide"].includes(to)) ||
    (related && placement === "guide_index" && to === "guide_index") ||
    (from === "guide" && placement === "guide_trial" && to === "trial") ||
    (from === "guide" && placement === "guide_chart" && to === "compound" && url.hash === "#clinical-chart") ||
    (from === "guide" && placement === "guide_comparison" && to === "pair") ||
    (from === "trial" && placement === "trial_record" && to === "compound" && url.hash.startsWith("#claim-"))
  );
  if (!allowed) return;
  return { name: "research_discovery_click", properties: { from_type: from, to_type: to, placement } };
}

const sections: Record<string, string> = {
  "#compound-opening": "summary", "#clinical-chart": "study_chart", "#evidence-summary": "finding",
  "#architecture": "structure", "#claims": "evidence", "#lesson": "lesson", "#sources": "sources", "#related": "related",
};

export function sectionJump(path: string, origin: string, href: string): ResearchEvent | undefined {
  const url = internal(href, origin);
  if (kind(path) !== "compound" || !url || url.pathname !== path || !Object.hasOwn(sections, url.hash)) return;
  return { name: "research_section_jump", properties: { page_type: "compound", section: sections[url.hash] } };
}

export function architectureReference(path: string, origin: string, href: string, reference: string): ResearchEvent | undefined {
  const url = internal(href, origin);
  if (kind(path) !== "compound" || !url || url.pathname !== path || !url.hash.startsWith("#claim-") ||
      !["feature", "sequence", "mass"].includes(reference)) return;
  return { name: "research_architecture_reference", properties: { page_type: "compound", reference_type: reference } };
}

export function disclosureOpen(path: string, disclosure: string, open: boolean): ResearchEvent | undefined {
  const page = kind(path);
  if (!open || !page) return;
  const valid = (disclosure === "architecture_sequence" && page === "compound") ||
    (disclosure === "discovery_more" && ["compound", "pair", "trial"].includes(page));
  if (!valid) return;
  return { name: "research_disclosure_open", properties: { page_type: page, disclosure } };
}
