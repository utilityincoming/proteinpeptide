import { absoluteUrl } from "./site";

export function itemList(name: string, entries: readonly { title: string; path: string }[]) {
  return {
    "@type": "ItemList",
    name,
    numberOfItems: entries.length,
    itemListElement: entries.map(({ title, path }, index) => ({
      "@type": "ListItem", position: index + 1, name: title, item: absoluteUrl(path),
    })),
  };
}
