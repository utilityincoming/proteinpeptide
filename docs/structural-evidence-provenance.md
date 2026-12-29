# Structural evidence provenance (PR 256)

Seven newly transcribed records augment the atlas and complete the seven-record human insulin comparison group. The molecular form, cited source revision date, checked date, passage name, and backbone derivation are explicit on each new monograph. Regulatory indication claims retain their original tier and dates; these additional identity claims are REF.

| Record | Backbone evidence | Molecular form |
| --- | --- | --- |
| Insulin glulisine | [Apidra §11, SPL v28](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=e7af6a7a-8046-4fb4-9979-4ec4230b23aa&version=28) | B3 and B29 substitutions |
| Insulin detemir | [Levemir §11, updated 2024-10-09](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=82192527-99aa-4b53-8ce9-9173668d309c) | B30 deletion; C14 lipid |
| Insulin degludec | [Tresiba §11, updated 2023-12-12](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=84197351-cb71-4282-8217-13103404a2b4) | B30 deletion; C16 diacid via glutamate |
| Leuprolide | [Description, updated 2026-04-23](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=d6bd26bd-b8d8-4c5a-bc5c-7b8a1efaa584) | Free nonapeptide, not acetate |
| Triptorelin | [Trelstar §11, SPL v20](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=b1b84d62-a369-a4b7-5c41-dd1f553a18f3&version=20) | Free decapeptide, not pamoate |
| Octreotide | [Description, updated 2025-01-16](https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=01962c67-e551-47b6-a276-e1ae1860d2a4) | Free octapeptide with threoninol |
| Lanreotide | [Somatuline §11, SPL v16](https://dailymed.nlm.nih.gov/dailymed/lookup.cfm?setid=6e4a41fd-a753-4362-87ee-8cc56ed3660d&version=16) | Free cyclic octapeptide |

All listed description passages were checked on 2026-12-28. Three exact archived versions were opened; four are dated label records, not immutable snapshots. The latter remain explicitly flagged as such. Octreotide's chemical name is additionally corroborated by the [sequence diagram in this label PDF, page 18](https://dailymed.nlm.nih.gov/dailymed/getFile.cfm?setid=e5c21813-4714-4f23-be8b-765bd58f63b3#page=18).

## Workflow

1. Identify a molecule-specific authoritative identity passage, not merely a mass or activity claim. Record revision/date, locator, checked date, and molecular form; transcribe without guessing residue stereochemistry or modifications.
2. Add a reviewed entry to `src/lib/structural-provenance.ts`. Its claim is filed automatically. For mature insulin deltas validate each original B-chain residue before applying the edit; the parent UniProt claim must resolve.
3. Add a matching architecture specification with only the features supported by that passage; retain the separately cited free-peptide or modified-compound molar mass. The label salt mass must not replace the free-peptide registry mass.
4. Run `npm run report:structure`, `npm run check:integrity`, `npm run check:evidence`, and tests. A missing or changed source passage, unresolved expected diagram, duplicate cohort, wrong mass or stale queue entry fails the gate. The JSON inventory accounts for every catalog record, including earlier reviewed diagrams and records that are not illustrated. It does not fetch live sources or imply fresh review of earlier diagrams.

At the time of PR 256, the bounded follow-up queue covered goserelin, histrelin, nafarelin, cetrorelix, ganirelix and pasireotide. These are editorial gaps, not an assertion that their structures are unknown. Do not extrapolate disulfides or pharmacology from an insulin parent; matching residue tokens do not establish matching chemistry.

PR 256 baseline totals: 39 atlas entries, 209 reviewed comparative panels, 54 residue comparisons, 71 links to already indexed comparison pages. No new indexation or analytics event definitions.

PR 258 closes this queue; see [Advanced peptide chemistry](advanced-peptide-chemistry.md).

## Exact shared residue windows

The atlas shared motif explorer reuses the 125 filed backbone records already supplied to atlas search. Opening it enumerates whole-token windows of 3–8 residues from a selected displayed chain and counts distinct **other** records with an exact occurrence. A record with multiple occurrences counts once. Positions use one-based coordinates within each displayed chain; only a documented single-chain head-to-tail closure permits wraparound. No motif crosses separate chains. The selected window uses the existing atlas exact-match function and shareable view fragment. Comparison links are restricted to the existing indexed comparative architecture subset. A repeated window does not establish evolutionary conservation, activity, identity or chemical equivalence; no new scientific relationship or source claim is generated.

## Molecular chemistry inventory

The on-demand molecular chemistry explorer and `/molecular-chemistry.json` (schema version 1) project the resolved atlas backbones. Disulfide links, cyclic closures and externally attached groups use the filed feature kind and positions. Interchain sites without a partner in the displayed backbone are separate from explicit two-endpoint links. Terminal notation is restricted to literal tokens in the checked backbone notation, with the attached L-cysteine suffix removed for the etelcalcetide backbone. Explicit annotation labels provide additional terminal, conjugation, glycosylation and phosphorylation observations; predicted and similarity-based qualifiers remain intact. Other marked residues are not automatically called modifications. Nonstandard tokens use the displayed chain and the sequence claim; no residue is inferred from a name or mass difference. Each observation links to a checked claim and its source. Categories overlap and count distinct catalog records; repeated notes and notation may describe the same feature. No absence, glycan occupancy, mass, complete chemical structure or function is inferred. The static JSON is noindex and only fetched after opening the explorer.

## Molecular form and proteoform inventory

`/molecular-atlas#molecular-forms` and the versioned `/molecular-forms.json` (noindex) expose the checked backbone basis, selected molecular form, chain lengths, explicit precursor reference, separately linked mass claim and filed scope notes. Only the structured `mature_chain` basis supplies a mapped precursor span; the parent FGF7 and PDGF-B references for palifermin and becaplermin do not acquire product mappings. The insulin delta and separate cysteine-conjugate bases retain their explicit edits or attached group. Mass is shown only when `architectureFor` resolves the cited mass and its claim; no mass is calculated from sequence or used to infer a glycoform. The side-by-side comparator uses the 19 already validated relationships and links only to existing indexed comparative architecture pages. Independent comparisons bear no inferred connection. Form basis is an editorial description of the filed source, not a statement that a complete proteoform is characterized. The data is computed from the current catalog and fetched only after opening the explorer.

## Atlas research workspace

The six atlas research panels now share a compact disclosure workspace before the searchable catalog. The initial HTML retains all monograph, comparison, reference and export links, but all six tool panels are collapsed until selected. One panel opens at a time with JavaScript; previously loaded explorer state stays mounted while another panel is selected. Native disclosures remain usable without JavaScript. The existing `#atlas-search?record=…` fragment and its parameter allowlist are unchanged. Workspace fragments use the same filter parameters (for example `#molecular-forms?query=insulin`) so moving between tools and the catalog retains search context, while direct links to plain anchors still work. Advanced catalog filters are grouped separately from the primary name/registry and motif search fields. The existing on-demand JSON fetches are unchanged; no new public dataset or inference is introduced.

### Workspace interaction regression guard

The canonical atlas filter view is memoized independently of the workspace section; the result tree is memoized so disclosure navigation does not rerun catalog matching or regenerate the cards. In-page destination links retain their real fragment hrefs and move keyboard focus to the destination; Escape and Close return focus to the disclosure summary. Browser history restores the active panel and filters. CI runs an isolated, pinned Chromium harness against the production build at mobile and desktop widths, validating exact registry lookup, panel focus and history, preserved explorer state, absence of unsolicited dataset requests, and horizontal overflow. A JavaScript-disabled run verifies all 125 cards and native disclosure access. These are behavioral and request-count budgets, not a claim about measured Core Web Vitals.
