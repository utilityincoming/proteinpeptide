# Comparison review · December 12, 2026

All 430 canonical comparisons now have cited sequences for both records. The [current CSV](comparison-review.csv) keeps the original review group and score for each URL. The [earlier CSV](comparison-audit.csv) preserves the previous audit. Both snapshots cover the same routes.

| Measure | Main at `0b8befe` | Reviewed build |
| --- | ---: | ---: |
| Records with a cited sequence or chain set | 37 | 78 |
| Records with residue counts | 42 | 78 |
| Comparisons with two sequences | 154 | 430 |
| Comparisons with links to both records’ claims | 430 | 430 |
| Dedicated questions with cited answers | 49 | 77 |
| Global alignments | 62 | 75 |
| Pages with a nearest match at or above 80% | 20 | 0 |
| Highest similarity | 92.5% | 79.2% |
| Distinct descriptions after replacing compound names | 392 | 402 |

## Repetitive comparisons

The 20 flagged pages now answer individual questions about positions, termini or chain organization. The largest similarity score within that original group fell to 56.3%. The shared clinical results remain on the compound records. For example, the [ganirelix and nafarelin comparison](https://proteinpeptide.com/compare/ganirelix-vs-nafarelin) identifies the residues following Tyr5. The [glucagon and insulin aspart comparison](https://proteinpeptide.com/compare/glucagon-vs-insulin-aspart) distinguishes position 28 of glucagon from insulin B28.

## Structural coverage and relevance

The earlier screen treated separate A and B chains as missing when it looked only for residue tokens. Recomputing coverage from the previous source showed that 25 of the 119 flagged pairs already had one sequence. The other 94 had neither. All 119 now have two. Of these, 33 show global alignments and eight received dedicated answers. The other 111 retain separate source excerpts pending evidence of a more specific shared question.

| Group | Pages | Editorial decision |
| --- | ---: | --- |
| Metabolic | 48 | Explain why detemir and degludec have identical backbones. For comparisons across different chain arrangements, identify each structure and retain separate study endpoints. |
| Endocrine | 34 | Compare vertebral fracture reporting in PROOF and the parathyroid hormone trial. Keep each placebo group with its own trial. Different outcomes such as stool frequency and hormone levels do not support a ranking. |
| Growth hormone family | 19 | Explain the IGF-I truncation and the termini of lanreotide and octreotide. Keep the bovine source and human reference separately labeled. |
| Reproductive | 9 | Identify the single substitutions in histrelin versus leuprolide and nafarelin versus triptorelin. Keep other label descriptions separate from clinical endpoints. |
| Hematopoietic | 6 | Explain the EPO chain boundary and the polyethylene glycol attachment in pegfilgrastim. The cross-family EPO and filgrastim pages are the closest remaining matches. Check query demand before further expansion. |
| Growth factors | 3 | Retain the chain and subunit descriptions. Class membership alone does not establish a common outcome. |

The viewer now shows 49 additional alignments and suppresses 36 earlier ones. It requires corresponding chain names, one-letter sequences and chain lengths within a factor of two. The length limit is an editorial display rule that reduces gap-heavy comparisons. It has no biological significance. Modified monomers retain their notation. Even an exact sequence match can omit chemical differences such as a polymer or lipid attachment.

## Verification and limits

Run `npm run build` followed by `python3 scripts/audit_comparisons.py > comparison-review.csv`. The audit checks the rendered alignment viewer against its page marker and counts references with either residue tokens or one-letter chains. The overlap calculation is unchanged from the earlier audit below. The sitemap, canonical paths and indexing policy are unchanged. No Search Console or traffic data was available. Overlap measures text similarity only. It cannot measure usefulness, ranking or organic traffic.

## Previous audit at `0b8befe`

The audit covers the same 430 canonical comparison URLs on the production build of commit `f4e6d7a` and the rebuilt feature branch. The [per-page report](comparison-audit.csv) lists each URL, its closest textual match after editing, and the review group. All URLs, canonicals and indexing rules remain in place.

| Rendered-page measure | Before | After |
| --- | ---: | ---: |
| Direct links to individual claims on both records | 40 | 430 |
| Dedicated comparison questions with cited answers | 40 | 49 |
| Pages with a sequence alignment | 62 | 62 |
| Neither both claim links nor an alignment | 340 | 0 |
| Pages with a nearest match at or above 80% | 129 | 20 |
| Distinct meta descriptions after replacing compound names | 1 | 392 |

The nine new answers cover aspart and glulisine, detemir and glargine, abaloparatide and teriparatide, exenatide and lixisenatide, goserelin and triptorelin, linaclotide and plecanatide, lanreotide and pasireotide, growth hormone and its 176–191 fragment, and IGF-1 DES and LR3. The other 381 pages without dedicated answers now show two source excerpts with tier, date and links. Each excerpt keeps the study limitation where available. Side-by-side excerpts alone do not establish comparative efficacy.

### Earlier editorial priorities

1. Review 20 high-overlap pages in ten pairs. Twelve reproductive pages alternate cetrorelix and ganirelix against the same six other compounds. Both records cite [Wilcox et al.](https://pubmed.ncbi.nlm.nih.gov/16009165/). Eight metabolic pages alternate aspart and glulisine against four other compounds and share [van Bon et al.](https://pubmed.ncbi.nlm.nih.gov/21457066/). The closest match rose from 89.4% to 92.5%, between cetrorelix vs oxytocin and ganirelix vs oxytocin. Check the actual search queries for each pair and seek molecule-specific structural citations before expanding these pages.
2. Review 119 additional comparisons with no dedicated answer, no alignment and no residue tokens for either record. The largest groups are metabolic (48) and endocrine (34). Decide whether both records answer a common question before adding more text. Start with vertebral fracture outcomes for salmon calcitonin and teriparatide. Check the differing populations, formulations and follow-up periods.
3. Review structural coverage on 192 other pages without a dedicated answer or alignment. At least one record has residue tokens. Check for compatible chain annotations and modified residues before adding alignment. Separately, the 66 comparisons in the named category merit a relevance check because that filing alone implies no common biological role.

### Earlier method and limits

The script reads sitemap URLs and rendered articles, removes scripts, styles and SVG, substitutes a common token for each compound name, and compares sets of consecutive five-word sequences. Similarity is intersection size divided by union size. Each page receives its highest score against any other page. The 80% threshold is an editorial screening choice. The absence of links and alignment is a second screen for limited content. Neither metric measures usefulness or search engine penalties.

The report groups pages by dedicated answer first, then overlap, then structural coverage. No Search Console query, traffic or conversion data was available. Before consolidating or excluding pages, check search intent, impressions and links. Retain shared numerical findings exactly where the same paper applies.
