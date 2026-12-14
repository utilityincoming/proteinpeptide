import { citedClaims, type Compound } from "./compound";

export const reminderDays = 180;

function day(value: string) {
  const ms = Date.parse(value);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(ms) ||
      new Date(ms).toISOString().slice(0, 10) !== value) return null;
  return ms / 86400000;
}

export function passageReport(records: Compound[], asOf: string) {
  const today = day(asOf);
  if (today === null) throw new Error("Expected a valid YYYY-MM-DD report date");
  const passages = records.flatMap(record => citedClaims(record).filter(c => !c.placeholder).map(claim => {
    const checked = claim.checkedOn ? day(claim.checkedOn) : null;
    const status = !claim.checkedOn ? "missing"
      : checked === null || checked > today || claim.checkedOn > record.lastReviewed || claim.checkedOn < claim.date
        ? "invalid"
        : today - checked >= reminderDays ? "due" : "current";
    return {
      status, checkedOn: claim.checkedOn ?? "", source: claim.locator?.url ?? claim.url,
      path: "/compounds/" + record.slug + "#claim-" + claim.id,
    };
  }));
  const dates = passages.filter(p => p.status === "current" || p.status === "due")
    .map(p => p.checkedOn).sort();
  return {
    total: passages.length, checked: dates.length, oldest: dates[0], latest: dates.at(-1),
    queue: passages.filter(p => p.status !== "current").sort((a,b) => a.checkedOn.localeCompare(b.checkedOn)),
  };
}
