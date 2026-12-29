import { atlasBackbones, atlasFeatures, atlasTopologies, atlasProvenance, emptyAtlasFilters, filterAtlas, type AtlasFilters, type AtlasIndexEntry } from "./atlas-filter";

export const atlasSectionId = "atlas-search";
const prefix = "#" + atlasSectionId;
const keys = Object.keys(emptyAtlasFilters) as (keyof AtlasFilters)[];
const allowed: Partial<Record<keyof AtlasFilters, object>> = { backbone: atlasBackbones, feature: atlasFeatures, topology: atlasTopologies, provenance: atlasProvenance };
export type AtlasView = { filters: AtlasFilters; record: string };
export const emptyAtlasView: AtlasView = { filters: emptyAtlasFilters, record: "" };

function validRecord(record: string) {
  return record.length <= 100 && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(record);
}

/** Only the atlas's own fragment namespace is interpreted; ordinary page anchors remain ordinary anchors. */
export function parseAtlasView(hash: string): AtlasView | undefined {
  if (hash !== prefix && !hash.startsWith(prefix + "?")) return;
  const params = new URLSearchParams(hash.slice(prefix.length + 1));
  const filters = { ...emptyAtlasFilters };
  for (const key of keys) {
    const value = (params.get(key) ?? "").slice(0, 256);
    const choices = allowed[key];
    filters[key] = !choices || Object.hasOwn(choices, value) ? value : "";
  }
  const record = params.get("record") ?? "";
  return { filters, record: validRecord(record) ? record : "" };
}

export function atlasViewHash(view: AtlasView) {
  const params = new URLSearchParams();
  if (validRecord(view.record)) params.set("record", view.record);
  for (const key of keys) {
    const value = view.filters[key].slice(0, 256);
    if (value) params.set(key, value);
  }
  const query = params.toString();
  return prefix + (query ? "?" + query : "");
}

export function atlasRecordHref(slug: string) {
  return "/molecular-atlas" + atlasViewHash({ ...emptyAtlasView, record: slug });
}

export function atlasQueryHref(query: string) {
  return "/molecular-atlas" + atlasViewHash({ ...emptyAtlasView, filters: { ...emptyAtlasFilters, query } });
}

export function filterAtlasView<T extends AtlasIndexEntry>(entries: readonly T[], view: AtlasView) {
  // Exact registry lookup must see the full index before applying record focus.
  return filterAtlas(entries, view.filters).filter(entry => !view.record || entry.slug === view.record);
}
