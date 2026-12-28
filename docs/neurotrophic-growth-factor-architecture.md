# Neurotrophic growth factor architecture

Checked 2026-12-28. The four diagrams depict one canonical human mature chain and cited intrachain disulfides, not a dimer, receptor complex, product-specific proteoform, or three-dimensional conformation. The existing checked UniProt boundary claim and exact reviewed sequence passage must both resolve before admission.

| Protein | Precursor positions | Mature residues | Mature disulfide pairs | Sequence source |
| --- | --- | ---: | --- | --- |
| Brain-derived neurotrophic factor | 129–247 of 247 | 119 | 13–80, 58–109, 68–111 | [P23560 · sequence version 1](https://rest.uniprot.org/uniprotkb/P23560.txt) |
| Beta nerve growth factor | 122–241 of 241 | 120 | 15–80, 58–108, 68–110 | [P01138 · sequence version 3](https://rest.uniprot.org/uniprotkb/P01138.txt) |
| Neurotrophin-3 | 139–257 of 257 | 119 | 14–79, 57–108, 67–110 | [P20783 · sequence version 1](https://rest.uniprot.org/uniprotkb/P20783.fasta) |
| Neurotrophin-4 | 81–210 of 210 | 130 | 17–90, 61–119, 78–121 | [P34130 · sequence version 1](https://rest.uniprot.org/uniprotkb/P34130.txt) |

- BDNF: UniProt entry version 236; precursor form 19–247 and mature 129–247 are distinct. The entry describes monomers and homodimers. No additional precursor residues enter the schematic.
- NGF: UniProt entry version 243; human beta-NGF is the 120-residue mature chain. The entry describes homodimers, not a mouse multicomponent NGF complex.
- NT-3: canonical UniProt FASTA sequence version 1, using the independently filed mature boundary. [PMID 8819011](https://pubmed.ncbi.nlm.nih.gov/8819011/) establishes the disulfide pairs through peptide mapping of recombinant human NT-3. [PDB 1NT3](https://www.rcsb.org/structure/1NT3) documents a 119-residue deposited chain and author-assigned homodimer; the deposited chain length is not a statement that every residue is modeled.
- NT-4: UniProt entry version 212. [PDB 1B98](https://www.rcsb.org/structure/1B98) documents a human NT-4 homodimer. This is assembly context, not a claim that only one assembly exists.

## Comparisons

All six pairs already have indexed comparison routes. They share the same ordinal pattern of three bonds among six checked cysteines (1–4, 2–5, 3–6). The comparison validates these positions and bonds in both filed chains, anchors corresponding cysteines, and performs the existing global token alignment only on intervening segments. Positions remain local to each mature sequence. If the topology is unresolved or differs from this pattern, no neurotrophin alignment is emitted. This is a constrained molecular sequence comparison, not an experimentally determined structure superposition, receptor-binding prediction, or clinical equivalence claim.

Precursor molecular weights, assembly masses and calculated masses are not used as measured mature-chain weights. UniProt data are available under CC BY 4.0; source identifiers and verified sequence versions are retained. No new indexed routes or clinical efficacy claims are introduced.
