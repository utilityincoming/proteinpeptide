# Search snippet audit

Run `npm run build` and then `python3 scripts/audit_metadata.py > /tmp/metadata.csv` from the repository root. The script checks each sitemap URL against its generated HTML head. It reports empty or repeated text and flags longer strings for editorial review.

## Results against main at 4e6e174

Both builds have 1,008 sitemap URLs with unique, nonempty titles and descriptions. All URLs and titles stayed the same.

| Page group | Descriptions over 160 characters before | After |
| --- | ---: | ---: |
| Comparisons | 147 | 0 |
| Classes | 15 | 0 |
| Compound profiles | 38 | 38 |
| Guides | 12 | 12 |
| Glossary | 1 | 1 |
| Total | 213 | 51 |

Long comparison descriptions retain the pair and full question. Only the repeated invitation to review the records was removed. Class pages now have individual summaries while their visible introductions remain intact.

Of 107 titles over 60 characters, 31 still exceed that threshold when the standard site suffix is excluded. Preserve scientific names and review the longest titles individually. Next, review the 38 compound summaries for repeated wording while retaining evidence qualifications.

These thresholds help prioritize review. Google can rewrite snippets and display length varies by device and query. This audit measures rendered metadata only. It cannot establish changes in ranking or click-through rate.
