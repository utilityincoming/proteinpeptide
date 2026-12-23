// Validate the filed catalog. Run without NODE_ENV=production so placeholder
// citations stay visible. Append a YYYY-MM-DD date to simulate a later run.
import { compounds } from "../src/lib/catalog";
import { auditRecords, inventory } from "../src/lib/evidence-audit";

const args = process.argv.slice(2);
const asOf = args.find(arg => !arg.startsWith("--")) ?? new Date().toISOString().slice(0, 10);
const issues = auditRecords(compounds, asOf);
const errors = issues.filter(issue => issue.severity === "error");

if (args.includes("--json")) {
  console.log(JSON.stringify({ asOf, inventory: inventory(compounds), issues }, null, 2));
} else {
  const { records, claims, tiers } = inventory(compounds);
  console.log(`Checked ${records} records and ${claims} cited claims as of ${asOf}.`);
  console.log(Object.entries(tiers).map(([tier, count]) => `${tier} ${count.claims}`).join(" · "));
  for (const severity of ["error", "warning"] as const) {
    const codes = Map.groupBy(issues.filter(issue => issue.severity === severity), issue => issue.code);
    for (const [code, rows] of codes) {
      console.log(`\n${severity} ${code} (${rows.length})`);
      const shown = severity === "error" || args.includes("--verbose") ? rows : rows.slice(0, 5);
      for (const row of shown) console.log(`  ${row.at} · ${row.message}`);
      if (shown.length < rows.length) console.log(`  ${rows.length - shown.length} more. Add --verbose to list them.`);
    }
  }
  console.log(`\n${errors.length} errors, ${issues.length - errors.length} warnings.`);
}
if (errors.length) process.exitCode = 1;
