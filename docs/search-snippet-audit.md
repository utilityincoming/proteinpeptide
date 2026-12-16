# Search snippet audit

Run `npm run build` and then `python3 scripts/audit_metadata.py > /tmp/metadata.csv` from the repository root. The script checks each sitemap URL against its generated HTML head. It reports empty or repeated text and flags longer strings for editorial review.

## Follow-up against main at e926391

The production build contains the same 1,054 sitemap URLs before and after this pass. The 142 affected pages include 16 that needed both changes. The two CSV exports differed only in the flagged titles and descriptions and their corresponding lengths and flags.

| Page group | Titles over 60 before | Descriptions over 160 before | Remaining flags |
| --- | ---: | ---: | ---: |
| Comparisons | 69 | 0 | 0 |
| Compound profiles | 24 | 38 | 0 |
| Guides | 13 | 12 | 0 |
| Research history | 1 | 0 | 0 |
| Glossary | 0 | 1 | 0 |
| Total | 107 | 51 | 0 |

Full titles keep the site suffix where it fits. Seven comparison titles use BDNF or VEGF-B, with full names retained in the page content. Profile and guide descriptions use separate search copy to preserve the longer introductions and distinguish laboratory work from human studies. The HTTP suite checks character limits and case-insensitive uniqueness across the sitemap.

## Original results against main at 4e6e174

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

The original audit left 107 titles over 60 characters and 51 long descriptions for follow-up.

These thresholds help prioritize review. Google can rewrite snippets and display length varies by device and query. This audit measures rendered metadata only. It cannot establish changes in ranking or click-through rate.
