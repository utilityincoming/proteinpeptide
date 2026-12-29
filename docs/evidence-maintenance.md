# Phase 13 evidence maintenance

The Citation links workflow runs Mondays at 13:23 UTC and supports manual runs. Its two jobs check link availability and evidence maintenance independently. The jobs have read-only repository access.

Run `npm run --silent check:freshness` for today's UTC report. Append `-- 2027-12-14` to simulate a later date. GitHub Actions displays a summary and retains the passage-review JSON artifact for 30 days. Each queued item includes the claim path and source URL. The report covers cited compound claims and excludes placeholders.

- **Due** means at least 180 days have elapsed since the recorded check. This scheduling reminder leaves the claim in the checked count and the job can pass. Review changed labels, corrections and retractions as soon as they come to attention.
- **Missing or invalid** dates fail the check. Look for missing dates, impossible dates, future dates, checks before publication or checks after the record's last review.
- **PubChem failures** require checking the service response and linked CID. Retry transient network failures. Investigate differences against the source before changing any claim. See [the fifth review](phase-12-coverage.md#fifth-review-december-14-2026) for coverage and the local command.

Open the claim and compare its wording with the exact passage and version. Record a new check date only after completing that comparison. Update the record review date as appropriate and submit any changes for review. Neither a successful link request nor a property match renews a passage check or establishes medical approval.

## Evidence rules and gap report

`npm run check:evidence` checks every filed claim for a citation URL and identifier, a known tier, a valid date and a caveat where VEN or COMM sits beside CLIN or PRE. It also checks status against catalog part. CI fails on an error. Warnings list editorial leads, including registry lookups older than 180 days. Append `-- --verbose` for every warning, `-- --json` for data or `-- 2027-12-14` for a later date.

After changing records, run `npm run report:evidence` to refresh the [evidence data audit](evidence-audit.md) and the [content gap report](content-gap-report.md).

## Clinical comparison coverage

During each comparison review, list the population, endpoint and follow-up implied by the page and its search aliases. Search PubMed and ClinicalTrials.gov for both compounds together and check for newly published results, corrections and retractions. Distinguish direct trials from common comparators. Check that each relevant head-to-head publication appears on both compound records, in clinical search and on the comparison with the right endpoint and units. Record gaps even when every existing passage has a check date.

On 2026-12-16 the semaglutide and tirzepatide review added [SURMOUNT-5](https://pubmed.ncbi.nlm.nih.gov/40353578/) for weight change at 72 weeks. The abstract and [NCT05822830](https://clinicaltrials.gov/study/NCT05822830) identify the primary outcome. The chart uses the published estimates. SURPASS-2 covers HbA1c at 40 weeks. STEP 1 provides placebo context. The regression test checks coverage of those two direct endpoints. It cannot detect future publications.

### Trial coverage report

Run `npm run --silent check:trials` to produce the weekly trial-coverage artifact locally. For every compound, it lists the number of clinical claims, links to charted trials and source links for claims without charts. Missing checks on a listed intervention or ambiguous endpoint assignments fail the job. Uncharted sources are leads for editorial review. They can include regulatory labels, biomarkers or background treatments that should never inherit a treatment chart.

See the [clinical profile review](clinical-record-review.md) for the December 16 source decisions. Source notes in `src/lib/clinical-review.ts` appear on every clinical claim sharing that ID. Check each linked profile when changing a note. Keep publication samples separate from parent enrollment and verify the actual treatment arms before adding a chart.

For a new trial, check the intervention arms, population, measurement time, endpoint and units against the publication. Record each distinct outcome with its own limitation. Compare the registry and paper, check corrections, and add only the compounds being compared to the intervention list. Confirm each cited claim passes the source and passage checks. A clean report cannot establish that every relevant publication has been found.

The 2026-12-16 directory release uses published results for SURMOUNT-5 (PMID 40353578), AWARD-6 (PMID 25018121) and GetGoal-X (PMID 23698396). GetGoal-X enrolled 318 and 316 participants in the two arms. The AWARD-6 record carries the catalog’s outstanding journal correction notice.

### Phase 2 weight changes

- [Cagrilintide](https://pubmed.ncbi.nlm.nih.gov/34798060/) uses the paper’s week 26 estimates assuming adherence. The chart includes the highest cagrilintide group, liraglutide and pooled placebo. The [registry](https://clinicaltrials.gov/study/NCT03856047#results) also reports descriptive means from a different analysis. Keep these separate.
- [Survodutide](https://pubmed.ncbi.nlm.nih.gov/38330987/) uses the planned-treatment analysis. All five estimates match the [registry primary outcome](https://clinicaltrials.gov/study/NCT04667377#results) to one decimal place. Keep the [correction notice](https://pubmed.ncbi.nlm.nih.gov/41421369/) visible until its scope is confirmed.
- [Mazdutide](https://pubmed.ncbi.nlm.nih.gov/38092790/) uses the 24-week interim analysis. The placebo mean increased 1.0%. Verify both directions from the same zero with the browser chart check.

### Insulin comparisons and parathyroid hormone

- [4B](https://pubmed.ncbi.nlm.nih.gov/25011946/) compares exenatide and insulin lispro after 12 weeks of optimization. Glargine and metformin continued in both groups. The chart uses change from randomization at 30 weeks.
- [BEGIN VICTOZA ADD-ON](https://pubmed.ncbi.nlm.nih.gov/24443830/) compares 88 participants assigned to liraglutide and 89 assigned to insulin aspart. The chart excludes the 236 participants in the observational group. Both randomized arms continued degludec and metformin.
- [Etelcalcetide](https://pubmed.ncbi.nlm.nih.gov/28097355/) reports two trials on one page. The chart shows the proportion with a greater than 30% drop in mean PTH. Trial A reports 188/254 versus 21/254. Trial B reports 192/255 versus 25/260. Keep the paired comparisons separate from the mean concentrations in the text.

### Pooled studies and findings without a statistically significant difference

- [Tesamorelin](https://pubmed.ncbi.nlm.nih.gov/20554713/) combines two phase 3 trials. The chart uses the absolute change in CT area at 26 weeks. The primary analysis used percentage change. IGF-1 was a measured marker. The placebo group switched treatment in the extension.
- [Desmopressin](https://pubmed.ncbi.nlm.nih.gov/31397969/) reports separate studies in men and women. Use the female columns of [Table 3](https://pmc.ncbi.nlm.nih.gov/articles/PMC7004048/#luts12276-tbl-0003) for both adjusted means and the confidence interval. The female trial randomized 190 participants and analyzed 187. Keep the separate time-to-awakening result distinct from the primary nighttime void count.
- [Ipamorelin](https://pubmed.ncbi.nlm.nih.gov/25331030/) reports median hours from the first study dose to a tolerated solid meal. The trial enrolled 117 people and analyzed 114. The difference did not reach statistical significance. The abstract reports a P value without a confidence interval for this comparison.

### Linaclotide, oxytocin and glucagon

- [Linaclotide](https://pubmed.ncbi.nlm.nih.gov/21830967/) reports separate chronic constipation trials. In order of 145 μg, 290 μg and placebo, [303](https://clinicaltrials.gov/study/NCT00730015#results) reports 46/217, 42/216 and 7/209 responders. [01](https://clinicaltrials.gov/study/NCT00765882#results) reports 34/213, 43/202 and 13/215. The registries list groups in different orders.
- [CHAMPION](https://pubmed.ncbi.nlm.nih.gov/29949473/) compared heat-stable carbetocin with oxytocin. Noninferiority held for the composite outcome only. The second primary outcome used blood loss of at least 1,000 mL alone.
- [Glucagon crossover study](https://pmc.ncbi.nlm.nih.gov/articles/PMC4722945/) enrolled 77 adults. Only the 75 who completed both visits contributed to the paired efficacy analysis. The chart counts visits meeting the glucose recovery threshold within 30 minutes.

### Sunlight exposure and patient-reported scores

- [Afamelanotide Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC4780255/#T2) reports medians over six months in the US and nine months in the EU. Compare within each trial. The article reports 168 randomized across both trials, with 163 in Table 2. The EU placebo median of 0.75 hours in the registry rounds to 0.8 in the paper.
- [RECONNECT](https://pmc.ncbi.nlm.nih.gov/articles/PMC6819021/) reports differences from placebo. The chart uses the separate main study mean changes on the FSFI desire domain in [301](https://clinicaltrials.gov/study/NCT02333071#results) and [302](https://clinicaltrials.gov/study/NCT02338960#results). Distress is a separate scale where lower scores indicate improvement. Keep the open-label extensions separate.

## Public catalog evidence coverage

`/method#evidence-coverage` projects named, HTTPS-linked, non-placeholder compound claims by molecular class and tier, with recorded passage check counts and date ranges. The count is a claim count, not a count of unique studies. The structural breakdown uses the same provenance categories as the atlas. Record check dates must be valid and fall between the filed source date and last record review. Neither the passage-check range nor a tier count is a live source check or a measure of evidence quality. The absence of a tier means no such claim is filed in this catalog, not that research does not exist. The dashboard serializes public coverage counts only. The editorial review queues, warning reasons, due status, and source-maintenance artifacts stay in the existing offline workflow.
