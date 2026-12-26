import { citedClaims, type Compound } from "./compound";
import { summaryEdited } from "./compound-summaries";
import { contentDates } from "./content-dates";
import type { guides } from "./guides";
import { profileLessons } from "./profile-lessons";

/** Versions behind each record. Change one only when that format changes. */
export const methodology = {
  tierSchema: "0.1.1",
  catalogSchema: 1,
} as const;

export type ChangelogEntry = { date: string; text: string };

const newestFirst = (a: ChangelogEntry, b: ChangelogEntry) => b.date.localeCompare(a.date);

/** Built from dates already on the record. It never infers an unrecorded edit. */
export function recordChangelog(compound: Compound): ChangelogEntry[] {
  const checks = new Map<string, number>();
  for (const claim of citedClaims(compound)) {
    if (claim.checkedOn && !claim.placeholder) checks.set(claim.checkedOn, (checks.get(claim.checkedOn) ?? 0) + 1);
  }
  const entries = [...checks].map(([date, count]) => ({
    date, text: `${count} source ${count === 1 ? "passage" : "passages"} checked`,
  }));
  entries.push({ date: compound.lastReviewed, text: "Record reviewed" });
  const lesson = profileLessons[compound.slug]?.edited;
  if (lesson) entries.push({ date: lesson, text: "Study lesson edited" });
  const summary = summaryEdited(compound.slug);
  if (summary) entries.push({ date: summary, text: "Summary edited" });
  return entries.sort(newestFirst);
}

export function guideChangelog(guide: (typeof guides)[number]): ChangelogEntry[] {
  const records = [...new Map(guide.comparisons.flatMap(({ first, second }) => [first, second])
    .map(record => [record.slug, record])).values()];
  return [
    { date: contentDates[guide.path], text: "Guide edited" },
    ...records.map(record => ({ date: record.lastReviewed, text: `${record.name} record reviewed` })),
  ].sort(newestFirst);
}
