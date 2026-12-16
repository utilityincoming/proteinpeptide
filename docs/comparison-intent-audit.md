# Comparison editorial audit after PR #205

## Findings

All 797 sitemap comparisons have a dedicated answer, distinct answer text, a unique description and claim links for both compounds. Of 797 questions, 796 are distinct. The only exact repeat is “What did the human studies measure?” The two answers concern different endpoints. Keep both URLs.

| Priority | Page | Suggested question for editorial review |
| --- | --- | --- |
| 1 | [Epitalon vs MOTS-c](https://proteinpeptide.com/compare/epitalon-vs-mots-c) | Did either human study test whether Epitalon or MOTS-c extends lifespan? |
| 2 | [Kisspeptin-10 vs oxytocin](https://proteinpeptide.com/compare/kisspeptin-10-vs-oxytocin) | Did either study measure the chance of conception? |

The first wording puts the existing conclusion first. The second distinguishes the hormone response and postpartum endpoints from fertility outcomes. Review the supporting passages again before publishing either edit.

## Similarity review

- The largest whole-article overlap was 67.5% for AOD-9604 and HGH fragment 176–191, each compared with IGF-1 LR3. One answer covers animal outcomes and the other covers disulfide bridges. Keep the separate explanations.
- The largest answer overlap was 40% for HGH vs IGF-1 LR3 and IGF-1 LR3 vs IGFBP-1. Both cite the same 83-residue structure. Their other chains differ. Preserve the shared structural fact.
- Short answers can resolve precise questions. The insulin vs insulin lispro answer identifies the B28/B29 switch and the shared chain length. Extra prose would add little.

## Reproduction and limits

Run `npm run build`, then `npm run audit:comparisons` and `python3 scripts/audit_comparisons.py > comparisons.csv`. The first audit examines the catalog. The second reads initial HTML and compares all 317,206 unordered page pairs. It reports the closest article and closest answer independently. For this snapshot, every extracted question and answer matched the underlying featured pair.

The score is the intersection divided by the union of distinct consecutive word sequences after replacing the two displayed names. It uses five words for articles and three for shorter answers. The 80% article and 50% answer thresholds are editorial review heuristics. They have no known Google ranking significance. Missing alignment alone does not indicate weak evidence.

No query-level Search Console data was available. To check search intent, group queries by landing page and look for the same query repeatedly switching between URLs with similar answers. Review impressions, clicks and position over comparable periods before considering consolidation. The text audit alone provides no reason to change canonical URLs or indexing directives.
