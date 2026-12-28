import { compounds } from "../src/lib/catalog";
import { structuralProvenanceReport } from "../src/lib/structural-provenance-report";

const report = structuralProvenanceReport(compounds);
console.log(JSON.stringify(report, null, 2));
if (report.errors.length) process.exitCode = 1;
