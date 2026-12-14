import { appendFileSync } from "node:fs";
import { compounds } from "../src/lib/catalog";
import { passageReport, reminderDays } from "../src/lib/passage-review";
import { absoluteUrl } from "../src/lib/site";

const asOf = process.argv[2] ?? new Date().toISOString().slice(0, 10);
const report = passageReport(compounds, asOf);
const due = report.queue.filter(row => row.status === "due").length;
const problems = report.queue.length - due;
const summary = [
  '## Passage checks · ' + asOf,
  '',
  report.checked + ' of ' + report.total + ' cited claims have valid check dates.',
  due + ' due at ' + reminderDays + ' days. ' + problems + ' missing or invalid dates.',
  '',
  ...report.queue.map(row => '- ' + row.status + ' · ' + (row.checkedOn || 'undated') + ' · ' + absoluteUrl(row.path)),
].join('\n') + '\n';
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary);
console.log(JSON.stringify({ asOf, reminderDays, due, problems, ...report }, null, 2));
if (problems) process.exitCode = 1;
