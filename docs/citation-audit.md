# Citation audit · 2026-12-15

At 9cc72f9 all 382 cited claims were within the 180-day review window. Checking both source and passage URLs added three destinations. All 320 distinct URLs responded without broken or unconfirmed results. PubChem matched 46 property claims and 12 residue notations.

Run `python3 scripts/check_pubmed.py` to repeat the weekly NCBI EFetch check. All 175 article records matched the DOI index, including seven without a DOI. No retraction or expression of concern surfaced. Missing or duplicate records, DOI changes and retraction or concern flags fail the job. Corrections and updates generate review warnings.

## Corrections awaiting passage review

PubMed linked 11 corrections to 10 papers. Six notices have PMIDs but no abstracts. Five have only journal references in the source record. Start with the two table corrections for PMID 37786396 and the figure correction for PMID 27533157. Compare each publisher notice with the passages on all listed profiles before changing a claim or its review date. Link and metadata checks alone cannot establish whether a correction affects a claim.

| Paper PMID | Profile slugs | Correction PMID or journal reference |
| --- | --- | --- |
| [11371646](https://pubmed.ncbi.nlm.nih.gov/11371646/) | humanin | Proc Natl Acad Sci U S A 2001 Oct 23;98(22):12854 |
| [22397653](https://pubmed.ncbi.nlm.nih.gov/22397653/) | pasireotide | N Engl J Med. 2012 Aug 23;367(8):780 |
| [25018121](https://pubmed.ncbi.nlm.nih.gov/25018121/) | dulaglutide, liraglutide | Lancet. 2014 Oct 11:384(9951):1348 |
| [27533157](https://pubmed.ncbi.nlm.nih.gov/27533157/) | abaloparatide, teriparatide | [28118431](https://pubmed.ncbi.nlm.nih.gov/28118431/) |
| [37786396](https://pubmed.ncbi.nlm.nih.gov/37786396/) | insulin-lispro, tirzepatide | [37883095](https://pubmed.ncbi.nlm.nih.gov/37883095/) |
| [37786396](https://pubmed.ncbi.nlm.nih.gov/37786396/) | insulin-lispro, tirzepatide | [40136274](https://pubmed.ncbi.nlm.nih.gov/40136274/) |
| [38095657](https://pubmed.ncbi.nlm.nih.gov/38095657/) | semaglutide, survodutide | [38349400](https://pubmed.ncbi.nlm.nih.gov/38349400/) |
| [38330987](https://pubmed.ncbi.nlm.nih.gov/38330987/) | survodutide | [41421369](https://pubmed.ncbi.nlm.nih.gov/41421369/) |
| [39814420](https://pubmed.ncbi.nlm.nih.gov/39814420/) | thymosin-alpha-1 | [40447307](https://pubmed.ncbi.nlm.nih.gov/40447307/) |
| [7984236](https://pubmed.ncbi.nlm.nih.gov/7984236/) | leptin | Nature 1995 Mar 30;374(6521):479 |
| [9820297](https://pubmed.ncbi.nlm.nih.gov/9820297/) | interferon-beta | Lancet 1999 Feb 20;353(9153):678 |

## Historical audit · 2026-12-13

The production catalog at 1aa5f92 contained 211 claims on 78 profiles and 185 distinct citation destinations after stripping fragments and preferring passage locators.

### What was checked

- All 94 distinct PubMed IDs from 103 PubMed links resolved through NCBI EFetch. The website returned an interstitial. Two additional full-text links matched the PMC identifiers on their PubMed records.
- The first author surname appeared in each corresponding citation. Six differences between citation year and issue year matched electronic publication years. Seven numerical flags across six studies reflected decimal punctuation, leading zeroes or numbers written as words. These checks screen for discrepancies and cannot establish that each conclusion follows from its source.
- All 90 available article DOIs matched Crossref and returned successful DOI handle lookups. PubMed supplied no DOI for 9820297, 34324435, 18454096 or 12195242. A null entry preserves that distinction.
- PubChem PUG REST returned all 50 requested CIDs. UniProt REST matched all ten accessions linked through browser entry pages. Other non-PubMed destinations returned HTTP 200. An HTTP response alone cannot verify a passage, a chemical identity or an approval decision.

### Updating the index

For each added PMID, fetch the MEDLINE record and match the article, authors, scope and dates. Read the DOI from PubmedData/ArticleIdList on the article itself. Reference lists may contain unrelated identifiers. Confirm the DOI through Crossref and the DOI resolver before editing src/lib/pubmed-dois.json. Use null only after confirming that PubMed supplies no DOI. For a new PMC link, check its full-text identifier against the same article and extend the integrity check.

Run npm run check:integrity and the production SEO suite. Keep passage verification dates separate from link checks. Review primary documents and product-specific regulatory decisions separately before changing claims or status.
