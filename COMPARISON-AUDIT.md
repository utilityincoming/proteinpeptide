# Comparison audit · December 12, 2026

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

## Editorial priorities

1. Review 20 high-overlap pages in ten pairs. Twelve reproductive pages alternate cetrorelix and ganirelix against the same six other compounds. Both records cite [Wilcox et al.](https://pubmed.ncbi.nlm.nih.gov/16009165/). Eight metabolic pages alternate aspart and glulisine against four other compounds and share [van Bon et al.](https://pubmed.ncbi.nlm.nih.gov/21457066/). The closest match rose from 89.4% to 92.5%, between cetrorelix vs oxytocin and ganirelix vs oxytocin. Check the actual search queries for each pair and seek molecule-specific structural citations before expanding these pages.
2. Review 119 additional comparisons with no dedicated answer, no alignment and no residue tokens for either record. The largest groups are metabolic (48) and endocrine (34). Decide whether both records answer a common question before adding more text. Start with vertebral fracture outcomes for salmon calcitonin and teriparatide. Check the differing populations, formulations and follow-up periods.
3. Review structural coverage on 192 other pages without a dedicated answer or alignment. At least one record has residue tokens. Check for compatible chain annotations and modified residues before adding alignment. Separately, the 66 comparisons in the named category merit a relevance check because that filing alone implies no common biological role.

## Method and limits

Run `python3 scripts/audit_comparisons.py > comparison-review.csv` after a production build. The script reads sitemap URLs and rendered articles, removes scripts, styles and SVG, substitutes a common token for each compound name, and compares sets of consecutive five-word sequences. Similarity is intersection size divided by union size. Each page receives its highest score against any other page. The 80% threshold is an editorial screening choice. The absence of links and alignment is a second screen for limited content. Neither metric measures usefulness or search engine penalties.

The report groups pages by dedicated answer first, then overlap, then structural coverage. No Search Console query, traffic or conversion data was available. Before consolidating or excluding pages, check search intent, impressions and links. Retain shared numerical findings exactly where the same paper applies.
