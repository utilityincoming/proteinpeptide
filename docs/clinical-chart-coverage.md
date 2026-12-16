# Clinical chart coverage after PR #197

Run `npm run --silent audit:charts` to regenerate the JSON inventory. This is a review queue based on catalog claims. It does not verify publications or approve new charts.

## Coverage

Of 125 profiles, 79 have at least one cited clinical claim. Of those, 30 lead with structure and 49 lead with clinical evidence. The current profile layout can show a chart only in the latter group. It shows 15 charts (31% of 49), with eight direct connections to evidence guides. The other 46 profiles have no cited clinical claim after placeholders are excluded.

Of the 34 clinical profiles without charts, 33 have a checked PubMed claim with a limitation and a paper that has no chart anywhere in the catalog. Insulin has only a label claim. The 45 distinct remaining PMIDs are papers, not necessarily distinct trials. Five papers occur under two profiles each. Grouping by PMID prevents counting ACTIVE twice and excludes DEVOTE, which already appears on insulin degludec.

## Recommended order for source review

Prioritize claims with arm-level percentages, a common endpoint and an existing guide that can help explain it. Guide paths in the JSON indicate compound overlap only. Confirm the exact study before adding a chart link.

| Priority | Profile and source | Why review it | What to verify before plotting |
| --- | --- | --- | --- |
| 1 | [Plecanatide](https://pubmed.ncbi.nlm.nih.gov/28169285/) | The claim reports both active arms and placebo for a 12-week durable response. The constipation guide explains the endpoint. | Check arm order, analysis denominators and the full weekly response rule. Keep the comparison within this trial. |
| 2 | [Teriparatide](https://pubmed.ncbi.nlm.nih.gov/11346808/) | Three reported percentages for new vertebral fractures fit the existing chart. | Confirm imaging eligibility, follow-up and arm labels. This placebo-controlled study is separate from ACTIVE. |
| 3 | [Goserelin](https://pubmed.ncbi.nlm.nih.gov/25738668/) | Two groups report ovarian failure at two years. The endocrine guide explains why endpoint definitions matter. | Distinguish the 135 participants with endpoint data from enrollment. Explain missing outcomes and avoid interpreting ovarian failure as pregnancy. |

## Hold for further review

- [ACTIVE](https://pubmed.ncbi.nlm.nih.gov/27533157/) has a direct guide connection. The current claim gives direction only. Verify absolute rates and the primary placebo comparison before including the open-label arm.
- [PROOF](https://pubmed.ncbi.nlm.nih.gov/10996576/) has a direct guide connection. The claim gives counts for one active arm and placebo. Check all arms, attrition and the published analysis before choosing a display.
- For each candidate, verify the source passage, population, analysis set, time point, endpoint, estimates and uncertainty. Check corrections and registry identifiers. Use the existing chart only when its scale and units preserve the reported result.
