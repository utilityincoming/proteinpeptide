// Only join known numbered labels. A number after a brand may instead be a
// duration or residue count, as in "Wegovy 68 weeks".
export function joinIdentifiers(text: string) {
  return text.replace(/\b(ghrp|ghrh|igf|igfbp|bpc|cjc|aod|glp|fgf|il|nt|tb|ll|kp|shlp|kisspeptin|interleukin|neurotrophin|relaxin|step|surpass|surmount|award|duo)[\s‐‑–—-]+(?=\d)/g, "$1");
}

export function normalizeSearch(text: string) {
  return joinIdentifiers(text.toLowerCase().normalize("NFD").replace(/\p{M}/gu, ""))
    .replace(/[‐‑–—-]/g, "").replace(/[?.,]/g, " ").trim().replace(/\s+/g, " ");
}
