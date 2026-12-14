# Citation audit · 2026-12-13

The production catalog at 1aa5f92 contained 211 claims on 78 profiles and 185 distinct citation destinations after stripping fragments and preferring passage locators.

## What was checked

- All 94 distinct PubMed IDs from 103 PubMed links resolved through NCBI EFetch. The website returned an interstitial. Two additional full-text links matched the PMC identifiers on their PubMed records.
- The first author surname appeared in each corresponding citation. Six differences between citation year and issue year matched electronic publication years. Seven numerical flags across six studies reflected decimal punctuation, leading zeroes or numbers written as words. These checks screen for discrepancies and cannot establish that each conclusion follows from its source.
- All 90 available article DOIs matched Crossref and returned successful DOI handle lookups. PubMed supplied no DOI for 9820297, 34324435, 18454096 or 12195242. A null entry preserves that distinction.
- PubChem PUG REST returned all 50 requested CIDs. UniProt REST matched all ten accessions linked through browser entry pages. Other non-PubMed destinations returned HTTP 200. An HTTP response alone cannot verify a passage, a chemical identity or an approval decision.

## Updating the index

For each added PMID, fetch the MEDLINE record and match the article, authors, scope and dates. Read the DOI from PubmedData/ArticleIdList on the article itself. Reference lists may contain unrelated identifiers. Confirm the DOI through Crossref and the DOI resolver before editing src/lib/pubmed-dois.json. Use null only after confirming that PubMed supplies no DOI. For a new PMC link, check its full-text identifier against the same article and extend the integrity check.

Run npm run check:integrity and the production SEO suite. Keep passage verification dates separate from link checks. Review primary documents and product-specific regulatory decisions separately before changing claims or status.
