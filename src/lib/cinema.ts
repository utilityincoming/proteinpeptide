import { duration, movements, shotSeconds, volumeTwo } from "./cinema-volume-two";

export type ScientificFilm = {
  slug: string;
  study: "translation" | "folding" | "recognition" | "defense" | "clock" | "insulin" | "conversation" | "letters" | "relay" | "silence" | "fade" | "frame" | "motor" | "rotor" | "force" | "wave" | "photon";
  metaTitle: string;
  description: string;
  archive: { label: string; url: string };
  yearLabel: string;
  number: string;
  title: string;
  subtitle: string;
  original: string;
  year: number;
  institution: string;
  credits: string;
  video: { provider: "youtube"; id: string } | { provider: "original"; duration: number; narration: string[] };
  introduction: string;
  history: string;
  topics: string[];
  annotations: { seconds: number; text: string }[];
  cast: { name: string; metaphor: string; role: string; pdb: string; reading: string; href: string }[];
  structures: { id: string; topic: string; stage: string; evidence: string }[];
  sources: { title: string; url: string }[];
  limitations: string[];
  rights: string;
  published: string;
  reviewed: string;
};

const synthesis: ScientificFilm = {
  slug: "protein-synthesis-1971",
  number: "001",
  title: "Before We Could See",
  subtitle: "The choreography of life, 1971.",
  original: "Protein Synthesis: An Epic on the Cellular Level",
  year: 1971,
  yearLabel: "Produced",
  study: "translation",
  metaTitle: "Before We Could See · Protein Synthesis in 1971",
  description: "Explore the 1971 protein synthesis film through human choreography, seven molecular roles and the structures that reveal how translation works.",
  archive: { label: "Stanford’s film archive", url: "https://cmgm-new.stanford.edu/movie/" },
  institution: "Stanford University",
  credits: "A Senses Bureau film. Robert “Gabe” Weiss conceived the project. Jacquelyn Benington choreographed the dance. Paul Berg introduced the science and Ann Bailey narrated.",
  video: { provider: "youtube", id: "u9dhO0iCLww" },
  introduction: "How do you get an audience to see a codon? At Stanford, three people put their arms around one another. A rope held them together. Each wore a color for one of the four letters of RNA.",
  history: "In 1971, Paul Berg could draw the steps of protein synthesis on a blackboard. His students wanted to show how the parts moved together. On May 23 they turned a field into a working diagram, with folk dancers carrying the message. Decades later, we can look between those dancers, down to the paired bases inside a ribosome.",
  topics: ["Translation", "RNA", "Structural biology"],
  annotations: [
    { seconds: 0, text: "Start with Berg’s explanation. Keep track of what carries the instructions and what carries the cargo." },
    { seconds: 300, text: "Look for groups of three. Follow a single triplet as the rest of the field moves around it." },
    { seconds: 480, text: "Watch for a puff of smoke. The filmmakers give an invisible chemical event, GTP hydrolysis, a visible cue." },
  ],
  cast: [
    { name: "Messenger RNA", metaphor: "The script", role: "The ribosome reads a messenger RNA strand in successive three-base units called codons. Their order specifies the order of residues in the chain.", pdb: "1IBM", reading: "Glossary", href: "/glossary" },
    { name: "Ribosome", metaphor: "The stage and machinery", role: "The small subunit checks the match between message and adapter. The large subunit brings the reacting ends of two tRNAs together.", pdb: "4V51", reading: "Molecular atlas", href: "/molecular-atlas" },
    { name: "Transfer RNA", metaphor: "The adapter", role: "An anticodon at one end pairs with a codon. The distant acceptor end can carry an amino acid, connecting the language of bases to the chemistry of proteins.", pdb: "4V51", reading: "Molecular reference", href: "/molecular-reference" },
    { name: "Aminoacyl-tRNA synthetases", metaphor: "The preparation crew", role: "These enzymes use ATP to attach amino acids to their corresponding tRNAs. A correct codon match alone cannot guarantee the right cargo.", pdb: "1ASZ", reading: "Protein basics", href: "/basics" },
    { name: "Translation factors", metaphor: "The supporting cast", role: "Different factors help start, advance and finish translation. In bacteria, elongation factor G helps move the message and tRNAs through the ribosome.", pdb: "4V7B", reading: "Glossary", href: "/glossary" },
    { name: "Amino acids", metaphor: "The building blocks", role: "The incoming amino group attacks the linkage holding the growing chain to its tRNA. A new peptide bond joins the incoming residue to the chain.", pdb: "1VY4", reading: "Peptide bonds", href: "/basics" },
    { name: "Emerging polypeptide", metaphor: "The unfolding performance", role: "The oldest end of the chain leads the way out through a tunnel in the large subunit. Some sequences can slow their own synthesis inside that passage.", pdb: "3JBU", reading: "Chains and folding", href: "/basics" },
  ],
  structures: [
    { id: "1ASZ", topic: "Charging", stage: "An adapter arrives carrying its partner.", evidence: "Before arrival, a synthetase must select its cargo. Inspect the active site of yeast aspartyl-tRNA synthetase, which attaches aspartate to its tRNA." },
    { id: "4V51", topic: "Architecture", stage: "Two groups close around a line of people.", evidence: "Find the message between the two subunits of a bacterial 70S ribosome. The tRNAs span the gap. This complex also contains the antibiotic paromomycin." },
    { id: "1IBM", topic: "Decoding", stage: "A triplet meets its match.", evidence: "Zoom in on the small subunit. A fragment of messenger RNA pairs with an anticodon stem-loop at the A site. Only part of the adapter is present here." },
    { id: "1VY4", topic: "Peptide bond", stage: "The chain changes hands.", evidence: "Compare the ends of the A-site and P-site tRNAs just before reaction. The chain transfers from the P-site tRNA to the amino acid on the A-site tRNA. This crystal captures the setup." },
    { id: "4V7B", topic: "Translocation", stage: "The formation shifts one place.", evidence: "Two tRNAs occupy intermediate positions during movement assisted by EF-G. Over a complete step the message advances by one codon relative to the ribosome." },
    { id: "3JBU", topic: "Emergence", stage: "A line winds out of the crowd.", evidence: "Trace the SecM nascent chain inside the exit tunnel. This bacterial example captures a stall, an unusual pause that reveals how the tunnel can interact with its cargo." },
    { id: "3JAG", topic: "Termination", stage: "The last link lets go.", evidence: "At UAA, a release factor takes the place of an incoming tRNA. This mammalian complex contains engineered eRF1(AAQ) and ABCE1. The mutation traps the complex before normal hydrolysis releases the chain." },
  ],
  sources: [
    { title: "Jane Gitschier · The making of a ’70s cult classic · Stanford Medicine (2023)", url: "https://stanmed.stanford.edu/protein-synthesis-an-epic-on-the-cellular-level/" },
    { title: "Stanford University · Paul Berg’s Protein Synthesis Movie", url: "https://cmgm-new.stanford.edu/movie/" },
    { title: "Another burst of smoke · GTPases in the film and the ribosome", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3312549/" },
  ],
  limitations: [
    "A rope makes the reading frame easy to remember. Real RNA has a continuous backbone. Where translation starts determines which bases the ribosome groups into threes.",
    "Smoke marks a cue in the dance. Hydrolysis of GTP helps translation factors change state. The energy for peptide transfer comes from the activated linkage to tRNA. The choreography compresses the earlier work of charging and checking the adapters.",
    "The dancers knew their marks. Molecules move through thermal fluctuations, and binding favors some arrangements over others. Even a detailed structure samples only one arrangement. These experiments span different organisms, drugs and engineered traps. They cannot be spliced into a literal movie of one ribosome.",
  ],
  rights: "Film rights remain with their holders. The player uses a third-party upload. All graphics and viewing notes here are original interpretations.",
  published: "2026-12-29",
  reviewed: "2026-12-29",
};

const folding: ScientificFilm = {
  slug: "protein-folding",
  study: "folding",
  number: "002",
  title: "The Shape of a Chain",
  subtitle: "From amino acid sequence to three-dimensional architecture.",
  metaTitle: "Protein Folding · The Shape of a Chain",
  description: "Watch a six-microsecond simulation of villin folding, then trace how three phenylalanines meet inside a 35-residue protein domain.",
  original: "Six Microseconds of Protein Folding",
  year: 2012,
  yearLabel: "Uploaded",
  institution: "University of Illinois Urbana-Champaign",
  credits: "Illinois’s Theoretical and Computational Biophysics Group made the movie with VMD. The group’s 2012 upload accompanies a 2009 study by Peter L. Freddolino and Klaus Schulten.",
  video: { provider: "youtube", id: "sD6vyfTtE4U" },
  archive: { label: "the Illinois movie gallery", url: "https://www.ks.uiuc.edu/Gallery/Movies/ProteinFoldingStretching/" },
  introduction: "Count eleven steps from the sixth amino acid and you reach the seventeenth. In the folded protein, their side chains touch. What happened to the distance between them?",
  history: "The filmmakers give away the ending first. You see the shape derived from a crystal, then a computer’s account of how the chain might get there. Watch the three helices. A chain can make all three and still have one facing the wrong way.",
  topics: ["Sequence", "Helices", "Packing"],
  annotations: [
    { seconds: 0, text: "Look at the opening bundle. Follow one colored stretch as the chain moves. When does it take on a helical form, and when does it settle against its neighbors?" },
  ],
  cast: [
    { name: "Primary structure", metaphor: "The order of the letters", role: "HP35 is a short part of the chicken villin headpiece. In this experimental version, the sixth, tenth and seventeenth residues are all phenylalanine, written F. Their order stays fixed throughout folding.", pdb: "1YRF", reading: "Residue", href: "/glossary#residue" },
    { name: "Secondary structure", metaphor: "A pattern within a stretch", role: "Backbone hydrogen bonds help maintain an α-helix. Chiu and colleagues describe helices at positions 2–11, 13–20 and 21–33. The first two contain the three core phenylalanines.", pdb: "1YRF", reading: "Protein basics", href: "/basics" },
    { name: "Tertiary structure", metaphor: "How the stretches fit", role: "The three helices pack together. F6 and F10 on the first helix contact F17 on the second. Side chains on the third helix help shield the core from water.", pdb: "1YRF", reading: "Molecular atlas", href: "/molecular-atlas" },
  ],
  structures: [
    { id: "1VII", topic: "Solution NMR", stage: "The outline of a bundle", evidence: "This 1997 model shows three helices in a 36-residue construct. It includes an extra methionine at the beginning and has asparagine where the film study’s reference has histidine. Compare the fold before comparing residue numbers." },
    { id: "1YRF", topic: "X-ray crystallography", stage: "The reference for the simulations", evidence: "The 2005 crystal model at pH 6.7 is the 35-residue N68H variant used as the reference by Freddolino and Schulten. In the local numbering above, headpiece position 68 is residue 27. Look for the aromatic rings between the first two helices." },
    { id: "1YRI", topic: "X-ray crystallography", stage: "Another view of the same variant", evidence: "This crystal structure of N68H was measured at pH 6.4. Compare the relative positions of the helices with 1YRF. The two deposits are separate experiments, not successive moments in a folding trajectory." },
  ],
  sources: [
    { title: "Freddolino & Schulten · Common structural transitions in explicit-solvent simulations of villin headpiece folding (2009)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2764099/" },
    { title: "Chiu et al. · High-resolution X-ray crystal structures of the villin headpiece subdomain (2005) · Table 3", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC1140446/" },
    { title: "Sequence comparison · HP36 and HP35 in explicit solvent", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC2905458/" },
    { title: "Illinois TCBG · Protein folding and stretching movie gallery", url: "https://www.ks.uiuc.edu/Gallery/Movies/ProteinFoldingStretching/" },
  ],
  limitations: [
    "Six microseconds refers to modeled molecular time. The computer calculates motion using a physical model of the protein and surrounding water. The camera angle, ribbon shapes and playback speed are choices made for the viewer.",
    "In three simulations of the N68H variant, the first helix sometimes faced the wrong way. The bundle opened before packing again. Other variants in the same study followed different routes, so this example cannot establish a universal sequence of events.",
    "A crystal structure can help judge whether a simulation reached a plausible shape. It cannot tell us which path an individual molecule took. The contact diagram above describes the folded state alone.",
  ],
  rights: "Movie copyright belongs to the Theoretical and Computational Biophysics Group. The poster is an original illustration. The interactive diagram uses published contact data.",
  published: "2026-12-29",
  reviewed: "2026-12-29",
};

const recognition: ScientificFilm = {
  slug: "peptide-recognition",
  study: "recognition",
  number: "003",
  title: "The Art of Recognition",
  subtitle: "A message across a membrane.",
  original: "GLP-1 and its receptor · A silent study in three shots",
  metaTitle: "The Art of Recognition · GLP-1 and its receptor",
  description: "Watch GLP-1 meet its receptor in an original silent short. Compare an isolated binding domain with a complete signaling complex in three dimensions.",
  year: 2026,
  yearLabel: "Produced",
  institution: "ProteinPeptide",
  credits: "Original illustration and direction by ProteinPeptide. Each shot lasts eight seconds.",
  video: { provider: "original", duration: 24, narration: [
    "Outside the cell, the receptor holds one end of the hormone.",
    "The other end reaches into a pocket between the receptor’s helices.",
    "Inside the cell, a G protein meets the receptor. The hormone stays outside.",
  ] },
  archive: { label: "the GLP-1 receptor complex", url: "https://www.rcsb.org/structure/6X18" },
  introduction: "The hormone stays outside. The cell answers inside. What connects the two sides of the membrane?",
  history: "In 2010, crystallographers showed where one end of GLP-1 rests on the receptor’s outer domain. Seven years later, cryo-electron microscopy brought the membrane-spanning core and its G protein into the same picture. The camera in this film follows that change in perspective.",
  topics: ["GLP-1", "Receptor", "G protein"],
  annotations: [
    { seconds: 0, text: "Outside the cell, the receptor’s outer domain holds the helical region near the C-terminus of GLP-1." },
    { seconds: 8, text: "Follow the coral peptide down. Its N-terminus reaches into a pocket between the receptor’s membrane-spanning helices." },
    { seconds: 16, text: "Inside the cell, the active receptor opens a cavity for part of the G protein Gs. The peptide remains on the other side." },
  ],
  cast: [
    { name: "GLP-1", metaphor: "The coral thread", role: "Glucagon-like peptide 1 is a hormone. The two ends of the same chain make different contacts with the receptor.", pdb: "3IOL", reading: "Residues", href: "/glossary#residue" },
    { name: "GLP-1 receptor", metaphor: "Seven crossings", role: "Seven helices cross the membrane. Binding favors arrangements of these helices that can engage a signaling partner inside the cell.", pdb: "6X18", reading: "GLP-1 agonists", href: "/topics/glp-1-agonists" },
    { name: "Gs", metaphor: "The inner voice", role: "The alpha subunit of this stimulatory G protein fits into the receptor’s inner face. Activated Gs can stimulate adenylyl cyclase to produce cyclic AMP.", pdb: "6X18", reading: "Molecular atlas", href: "/molecular-atlas" },
  ],
  structures: [
    { id: "3IOL", topic: "X-ray crystallography", stage: "The outer domain", evidence: "Trace the peptide helix along the surface of the isolated extracellular domain. The experimental construct omits the membrane-spanning core, so this view cannot show the signaling interface." },
    { id: "6X18", topic: "Cryo-electron microscopy", stage: "Across the membrane", evidence: "Find GLP-1 at the top of the helical bundle. Turn the model over to locate Gs on the opposite face. This preparation stabilizes a coupled state." },
  ],
  sources: [
    { title: "Zhang et al. · Activated GLP-1 receptor in complex with a G protein · Nature (2017)", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC5587415/" },
    { title: "RCSB PDB · GLP-1 and the extracellular domain (2010)", url: "https://www.rcsb.org/structure/3IOL" },
    { title: "RCSB PDB · Peptide-bound GLP-1 receptor complex (2020)", url: "https://www.rcsb.org/structure/6X18" },
  ],
  limitations: [
    "The camera moves over a schematic of a bound complex. The colors, distances and timing are artistic choices. Neither experiment recorded a binding trajectory.",
    "The deposits come from separate preparations. A single structure cannot tell us how often a receptor adopts a particular shape or how strong a cellular response will be.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. The drawings interpret published structures. The linked models remain available through the Protein Data Bank.",
  published: "2026-12-30",
  reviewed: "2026-12-30",
};

const defense: ScientificFilm = {
  slug: "molecular-defense",
  study: "defense",
  number: "004",
  title: "The Molecular Defense",
  subtitle: "The choreography of innate immunity.",
  original: "LL-37 · A boundary and a signal",
  metaTitle: "The Molecular Defense · LL-37 and innate immunity",
  description: "Watch a silent short about the human defense peptide LL-37. Compare two experimental structures and see how immune cells respond to a chemical signal.",
  year: 2026,
  yearLabel: "Produced",
  institution: "ProteinPeptide",
  credits: "Original illustration and direction by ProteinPeptide. Three shots, eight seconds each.",
  video: { provider: "original", duration: 24, narration: [
    "In this model, a human defense peptide forms a bent helix.",
    "The ivory beads mark the lipid surface where the peptide can bind.",
    "In a separate experiment, a white blood cell follows a chemical signal.",
  ] },
  archive: { label: "the LL-37 ensemble", url: "https://www.rcsb.org/structure/2K6O" },
  introduction: "A peptide meets a membrane. A white blood cell changes course. What connects these two scenes is one human defense peptide, LL-37.",
  history: "A microscope can follow a moving cell. To see the bend in a peptide, researchers turned to nuclear magnetic resonance. Then X-ray crystallography revealed a pair of LL-37 chains packed together. Each instrument gives the film a different scale.",
  topics: ["LL-37", "Lipids", "Innate immunity"],
  annotations: [
    { seconds: 0, text: "The crimson ribbon is LL-37, a human antimicrobial peptide. Much of its 37-residue chain forms a bent helix in a model of a membrane surface." },
    { seconds: 8, text: "The ivory beads mark the heads of lipids. LL-37 can associate with a lipid surface. The two faces of its helix differ in how they interact with water." },
    { seconds: 16, text: "Cut to a separate experiment. A neutrophil, a white blood cell, moves toward a stronger LL-37 signal. Researchers call this directed movement chemotaxis." },
  ],
  cast: [
    { name: "LL-37", metaphor: "The crimson ribbon", role: "LL-37 belongs to a family of defense peptides called cathelicidins. In the NMR models, the helical part bends and the short tail takes several shapes.", pdb: "2K6O", reading: "Alpha helix", href: "/glossary#alpha-helix" },
    { name: "The lipid surface", metaphor: "An ivory shoreline", role: "A membrane has water-facing heads and an oily interior. The NMR study used small clusters called micelles to examine how LL-37 associates with a surface.", pdb: "2K6O", reading: "Molecular atlas", href: "/molecular-atlas" },
    { name: "Two chains", metaphor: "A duet in a crystal", role: "In a crystal, two copies of the peptide share an interface. Compare that contact with the exposed surfaces of a single chain in the NMR models.", pdb: "5NNM", reading: "Protein structure", href: "/basics#tertiary-structure" },
  ],
  structures: [
    { id: "2K6O", topic: "Solution NMR", stage: "A family of shapes", evidence: "Look for the bend in the helix. The ensemble represents models consistent with the measurements. Their order carries no information about time." },
    { id: "5NNM", topic: "X-ray crystallography", stage: "Two chains together", evidence: "Open the biological assembly and trace the two chains. The crystal captures one arrangement of LL-37. Other environments can favor other arrangements." },
  ],
  sources: [
    { title: "RCSB PDB · Human LL-37 in a micelle environment · 2K6O", url: "https://www.rcsb.org/structure/2K6O" },
    { title: "RCSB PDB · Dimeric LL-37 · 5NNM", url: "https://www.rcsb.org/structure/5NNM" },
    { title: "Human eosinophils and neutrophils respond to LL-37 · Cell migration study", url: "https://pubmed.ncbi.nlm.nih.gov/16557028/" },
  ],
  limitations: [
    "The first two shots use a flat membrane as a visual guide. A micelle has a curved surface, and neither structure shows an intact microbial cell. Surface binding alone cannot tell us whether a membrane will leak.",
    "The final shot changes scale. Each crimson dot represents a relative signal level. The migration study measured a cellular response separately from the structural experiments. The film’s timing and distances are illustrative.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. The drawings interpret published findings. The Protein Data Bank hosts the experimental models.",
  published: "2026-12-30",
  reviewed: "2026-12-30",
};

const clock: ScientificFilm = {
  slug: "molecular-clock",
  study: "clock",
  number: "005",
  title: "The Molecular Clock",
  subtitle: "What time does a hormone keep?",
  original: "Growth hormone · A night in three movements",
  metaTitle: "The Molecular Clock · Growth hormone and sleep",
  description: "Watch a growth hormone pulse shift with sleep, see how sampling changes the picture and compare two hormone-receptor structures in a silent short.",
  year: 2026,
  yearLabel: "Produced",
  institution: "ProteinPeptide",
  credits: "Original illustration and direction by ProteinPeptide. The curves are schematic. The film compresses a night into 24 seconds.",
  video: { provider: "original", duration: 24, narration: [
    "The pituitary releases growth hormone in bursts. This curve illustrates one imagined night.",
    "On the lower line, deep sleep begins later. The large hormone peak shifts too.",
    "One blood sample can miss a peak. Repeated measurements reveal the rhythm.",
  ] },
  archive: { label: "the 1968 sleep study", url: "https://www.jci.org/articles/view/105893" },
  introduction: "Move bedtime later. Does the hormone peak keep its appointment with the clock, or does it follow sleep?",
  history: "In 1968, Y. Takahashi, D. M. Kipnis and W. H. Daughaday followed eight young adults across 38 nights. They recorded sleep and collected blood every half hour. In seven participants, a large growth hormone peak appeared around the onset of deep sleep. When sleep began later, the peak also came later.",
  topics: ["Sleep", "Growth hormone", "Receptors"],
  annotations: [
    { seconds: 0, text: "The pituitary releases growth hormone in bursts. The silver line traces an imagined night of rises and falls in blood concentration." },
    { seconds: 8, text: "Read both nights from left to right. The blue marks show the start of deep sleep. On the lower line, sleep begins later and the large peak follows." },
    { seconds: 16, text: "Each dot is a sample. A single reading in the valley misses the peak. Repeated samples reveal how the concentration changes over time." },
  ],
  cast: [
    { name: "Growth hormone-releasing hormone", metaphor: "The cue", role: "The hypothalamus sends this peptide, often shortened to GHRH, to the pituitary. Its receptor helps signal pituitary cells to release growth hormone.", pdb: "7CZ5", reading: "Peptide structure", href: "/basics" },
    { name: "Growth hormone", metaphor: "The pulse", role: "Growth hormone, or GH, travels in the blood. Its concentration reflects both secretion and clearance. Researchers use models to estimate how much the pituitary released from a series of blood measurements.", pdb: "3HHR", reading: "Human growth hormone", href: "/compounds/hgh" },
    { name: "Growth hormone receptor", metaphor: "The receiving end", role: "A target cell senses GH through a different receptor from the one that senses GHRH. Look for two receptor surfaces touching a single hormone molecule.", pdb: "3HHR", reading: "Receptor recognition", href: "/cinema/peptide-recognition" },
  ],
  structures: [
    { id: "7CZ5", topic: "Cryo-electron microscopy", stage: "A signal to the pituitary", evidence: "Find the peptide GHRH inside its receptor and the stimulatory G protein on the other side. This structure captures one part of the control of GH release." },
    { id: "3HHR", topic: "X-ray crystallography", stage: "A signal from the pituitary", evidence: "One human growth hormone molecule sits between two extracellular receptor domains. This model shows the binding surfaces. It omits the portions of the receptors inside the cell." },
  ],
  sources: [
    { title: "Takahashi, Kipnis and Daughaday · Growth hormone secretion during sleep (1968)", url: "https://www.jci.org/articles/view/105893" },
    { title: "Temporal structure of in vivo growth hormone secretory events in humans (1991)", url: "https://pubmed.ncbi.nlm.nih.gov/1987784/" },
    { title: "RCSB PDB · GHRH bound to its receptor and Gs · 7CZ5", url: "https://www.rcsb.org/structure/7CZ5" },
    { title: "RCSB PDB · Growth hormone with two receptor domains · 3HHR", url: "https://www.rcsb.org/structure/3HHR" },
  ],
  limitations: [
    "The clock is a metaphor for timing. This film explores pulses linked to sleep. The small sleep study cannot establish a universal schedule or separate every influence of sleep and circadian timing.",
    "The curves and dots illustrate sampling with invented values. Their heights and spacing have no clinical units. Neither molecular structure records when a pulse occurs.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. The drawings interpret published findings and use no participant records.",
  published: "2026-12-30",
  reviewed: "2026-12-30",
};

const insulin: ScientificFilm = {
  slug: "the-messenger",
  study: "insulin",
  number: "006",
  title: "The Messenger",
  subtitle: "Twelve days in Toronto. Two chains of insulin.",
  original: "Insulin · From a hospital ward to a cell surface",
  metaTitle: "The Messenger · Insulin and its receptor",
  description: "Revisit two January days in Toronto in 1922, trace the three disulfide bonds of human insulin and explore a receptor complex in this silent short.",
  year: 2026,
  yearLabel: "Produced",
  institution: "ProteinPeptide",
  credits: "Original intertitles and illustrations by ProteinPeptide. The University of Toronto Libraries collection documents the events in the opening shot.",
  video: { provider: "original", duration: 24, narration: [
    "Toronto, January nineteen twenty-two. Twelve days separated two treatments for Leonard Thompson.",
    "Two gold bridges join the insulin chains. A third connects two points on the shorter chain.",
    "In this structure, four insulin molecules bind to one T-shaped receptor.",
  ] },
  archive: { label: "the Toronto collection", url: "https://collections.library.utoronto.ca/explore/insulin/about/best" },
  introduction: "The first clue was a change in a patient’s blood sugar. It would take decades to see where the message arrived.",
  history: "On January 11, 1922, at Toronto General Hospital, Leonard Thompson received a pancreatic extract prepared by Charles Best. His blood sugar fell, yet his condition improved little. On January 23, a purer extract prepared by James Collip brought a clear clinical response. The film cuts from those twelve days to a modern view of human insulin.",
  topics: ["Insulin", "Disulfide bonds", "Receptor"],
  annotations: [
    { seconds: 0, text: "Toronto, January 1922. Leonard Thompson showed little clinical improvement on the 11th. A purer pancreatic extract made a difference on the 23rd." },
    { seconds: 8, text: "Each bead represents one amino acid. Two gold bridges join the green A chain to the ivory B chain. A third bridge loops back within A." },
    { seconds: 16, text: "At the cell surface, insulin binds its receptor. Four small two-tone symbols mark the insulin molecules in this particular T-shaped complex." },
  ],
  cast: [
    { name: "The A and B chains", metaphor: "Two lines of type", role: "Mature human insulin has 21 residues in chain A and 30 in chain B. Read the diagram from left to right, starting at the amino end of each chain.", pdb: "1ZNJ", reading: "Insulin record", href: "/compounds/insulin" },
    { name: "Disulfide bonds", metaphor: "Three gold bridges", role: "Cysteines form the links. A7 connects to B7 and A20 to B19. The arch above the shorter chain joins A6 to A11.", pdb: "1ZNJ", reading: "Compare insulin and insulin lispro", href: "/compare/insulin-vs-insulin-lispro" },
    { name: "The insulin receptor", metaphor: "The receiving surface", role: "Insulin binds on the outside of the cell. The receptor carries that signal across the membrane, where its kinase domains can start a response inside the cell.", pdb: "6PXV", reading: "Molecular atlas", href: "/molecular-atlas" },
  ],
  structures: [
    { id: "1ZNJ", topic: "X-ray crystallography", stage: "Inside the insulin crystal", evidence: "The crystal contains multiple copies of human insulin. Pick one A and B chain pair and follow its sulfur bridges. Compare the folded chains with the flat diagram in the film." },
    { id: "6PXV", topic: "Cryo-electron microscopy", stage: "At the receptor", evidence: "In this 2019 study, researchers focused refinement on the extracellular region. Trace the arms of the T and look for the four bound insulin molecules." },
  ],
  sources: [
    { title: "University of Toronto Libraries · Charles Best and the early development of insulin", url: "https://collections.library.utoronto.ca/explore/insulin/about/best" },
    { title: "Chang et al. · Disulfide bonds in human insulin (2003)", url: "https://pubmed.ncbi.nlm.nih.gov/14744022/" },
    { title: "RCSB PDB · Human insulin crystal · 1ZNJ", url: "https://www.rcsb.org/structure/1ZNJ" },
    { title: "RCSB PDB · Insulin bound to the insulin receptor · 6PXV", url: "https://www.rcsb.org/structure/6PXV" },
    { title: "Insulin receptor activation · eLife (2019)", url: "https://doi.org/10.7554/eLife.48630" },
  ],
  limitations: [
    "The opening dates come from the Toronto archive. The title cards are contemporary illustrations. The structures depict modern molecular preparations, distinct from the extracts given in 1922.",
    "The chain diagram preserves residue counts and bond connections. The receptor drawing simplifies the three-dimensional arrangement. Four bound molecules describe one experimental state. The film cannot establish a binding order or a minimum number needed for signaling.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. No archival footage or patient images appear in the film.",
  published: "2026-12-30",
  reviewed: "2026-12-30",
};

function validate(films: ScientificFilm[]) {
  const seen = new Set<string>();
  for (const f of films) {
    const ids = new Set(f.structures.map(s => s.id));
    const invalidDate = (d: string) => !/^\d{4}-\d\d-\d\d$/.test(d) ||
      !Number.isFinite(Date.parse(d)) || new Date(d).toISOString().slice(0, 10) !== d;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug) || !/^\d{3}$/.test(f.number) || new URL(f.archive.url).protocol !== "https:" ||
        seen.has(f.slug) || seen.has(f.number) || (f.video.provider === "youtube"
          ? !/^[\w-]{11}$/.test(f.video.id)
          : f.video.narration.length !== f.annotations.length || f.video.narration.some(line => !line.trim()) || f.annotations[0]?.seconds !== 0 || f.video.duration <= (f.annotations.at(-1)?.seconds ?? 0)) || !Number.isInteger(f.year) || f.year < 1888 ||
        invalidDate(f.published) || invalidDate(f.reviewed) || f.reviewed < f.published ||
        f.year > Number(f.published.slice(0, 4)) ||
        [f.topics, f.sources, f.cast, f.annotations, f.structures, f.limitations].some(a => !a.length) ||
        [f, f.archive, ...f.cast, ...f.sources, ...f.structures, ...f.annotations, f.topics, f.limitations]
          .some(row => Object.values(row).some(v => typeof v === "string" && !v.trim())) ||
        ids.size !== f.structures.length || f.structures.some(s => !/^[1-9][A-Z0-9]{3}$/.test(s.id)) ||
        f.cast.some(c => !ids.has(c.pdb) || !/^\/[a-z]/.test(c.href)) ||
        f.sources.some(s => new URL(s.url).protocol !== "https:") ||
        f.annotations.some(({ seconds }, i) => !Number.isInteger(seconds) || seconds <= (f.annotations[i-1]?.seconds ?? -1))) {
      throw new Error("Invalid cinema entry " + f.slug);
    }
    seen.add(f.slug);
    seen.add(f.number);
  }
  return films;
}

const { film } = volumeTwo;
export const conversation: ScientificFilm = {
  ...film,
  slug: film.path.split("/").pop()!,
  study: "conversation",
  metaTitle: "The Chemical Conversation · Vasopressin",
  description: "Follow vasopressin from the pituitary to the kidney in a short film with director’s commentary, structural evidence and a classroom study guide.",
  original: "Vasopressin · From nerve ending to water channel",
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  archive: { label: movements[1].credit, url: movements[1].source },
  credits: "Original illustrations by ProteinPeptide.",
  introduction: "A nerve ending releases a peptide. Far away, a kidney cell changes how readily it lets water through. What travels between them?",
  history: "In 2021 a cryo-EM structure brought vasopressin, the V2 receptor and Gs into one view.",
  topics: ["Vasopressin", "Receptor signaling", "Water transport"],
  annotations: movements.map((m, i) => ({ seconds: i * shotSeconds, text: m.drawing })),
  video: { provider: "original", duration, narration: movements.map(m => m.caption) },
  structures: movements.slice(1).map(m => ({
    id: m.source.split("/").pop()!, topic: m.credit.split(" · ")[1], stage: m.title, evidence: m.evidence,
  })),
  sources: [
    ...movements.map(m => ({ title: m.credit, url: m.source })),
    { title: "Physiology, Vasopressin", url: "https://www.ncbi.nlm.nih.gov/books/NBK526069/" },
  ],
  cast: [
    { name: "Vasopressin", metaphor: "Copper ring", role: movements[1].caption, pdb: "7KH0", reading: "Disulfide bridge", href: "/glossary#disulfide-bridge" },
    { name: "Aquaporin-2", metaphor: "Water pathway", role: movements[2].caption, pdb: "4NEF", reading: "Molecular atlas", href: "/molecular-atlas#cinema-strip" },
  ],
  limitations: ["The drawings simplify scale, timing and molecular shape. Each cut changes the viewpoint."],
  rights: "Original silent film © 2026 ProteinPeptide. The diagrams are schematic.",
  published: film.date, reviewed: film.date,
};

export const letters: ScientificFilm = {
  slug: "two-letters-apart", study: "letters", number: "008",
  title: "Two Letters Apart", subtitle: "Oxytocin and vasopressin, side by side.",
  metaTitle: "Two Letters Apart · Oxytocin and vasopressin",
  description: "Watch two nine-residue hormones meet their receptors. Compare oxytocin and vasopressin at positions 3 and 8, then explore two experimental structures.",
  original: "Two Letters Apart · A study in three movements",
  archive: { label: "the oxytocin receptor complex", url: "https://www.rcsb.org/structure/7RYC" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "Nine letters in each line. Seven match. Follow the two that change, one inside a loop and one on a short tail.",
  history: "In 2022 the Protein Data Bank released 7RYC, a view of oxytocin bound to its receptor. A year earlier, 7KH0 had captured arginine vasopressin at the V2 receptor. Put the two views together and a question emerges. How much can we tell from a pair of portraits?",
  credits: "Original animation and scientific diagrams by ProteinPeptide.",
  topics: ["Oxytocin", "Arginine vasopressin", "Receptor selectivity"],
  video: { provider: "original", duration: 24, narration: [
    "Two hormones, nine residues each. A disulfide bridge closes each loop between positions one and six.",
    "Look at three, inside the loop. Now eight, on the tail. Only these two letters differ.",
    "Each portrait shows one bound pair. To measure preference, we need to test both hormones at both receptors.",
  ] },
  annotations: [
    { seconds: 0, text: "Resemblance. Turquoise oxytocin and copper arginine vasopressin each trace a six-residue loop and a three-residue tail." },
    { seconds: 8, text: "Divergence. The rows align. Position 3 pairs isoleucine with phenylalanine. Position 8 pairs leucine with arginine." },
    { seconds: 16, text: "Recognition. Oxytocin meets the oxytocin receptor above Gq. Vasopressin meets the V2 receptor above Gs. The two drawings represent separate experiments." },
  ],
  cast: [
    { name: "Oxytocin", metaphor: "Follow the turquoise loop", role: "Cysteines 1 and 6 form a disulfide bridge. Isoleucine sits at position 3 and leucine at position 8.", pdb: "7RYC", reading: "Oxytocin record", href: "/compounds/oxytocin" },
    { name: "Arginine vasopressin", metaphor: "Trace the copper tail", role: "Phenylalanine occupies position 3. The positively charged side chain of arginine at position 8 gives this form of vasopressin its name.", pdb: "7KH0", reading: "Follow vasopressin to the kidney", href: "/cinema/the-chemical-conversation" },
  ],
  structures: [
    { id: "7RYC", topic: "Cryo-electron microscopy", stage: "Oxytocin · OTR · Gq", evidence: "Locate oxytocin in the receptor pocket. Follow the helical bundle to the G protein on the intracellular face. The experimental complex stabilizes a bound state." },
    { id: "7KH0", topic: "Cryo-electron microscopy", stage: "Vasopressin · V2 · Gs", evidence: "Find the cyclic part of vasopressin at the V2 receptor. The G protein on the far side differs from the one in 7RYC. The two preparations also differ in receptor and peptide." },
  ],
  sources: [
    { title: "Oxytocin bound to its receptor · RCSB PDB 7RYC", url: "https://www.rcsb.org/structure/7RYC" },
    { title: "Arginine vasopressin at V2 · RCSB PDB 7KH0", url: "https://www.rcsb.org/structure/7KH0" },
    { title: "Oxytocin and vasopressin · Sequences and disulfide bridges", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9916674/" },
    { title: "Molecular basis for agonist selectivity in the vasopressin/oxytocin receptor family", url: "https://pubmed.ncbi.nlm.nih.gov/8713982/" },
  ],
  limitations: [
    "Receptor selectivity describes a relative preference. These peptides can also interact with other members of the receptor family. Two bound structures cannot rank affinity or assign a response to either substitution alone.",
    "The lines show sequence order. Spacing, colors and simultaneous docking are editorial choices. The drawings omit solvent, experimental stabilizers and much of each signaling complex.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. Optional narration uses the browser’s voice.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const relay: ScientificFilm = {
  slug: "the-second-messenger", study: "relay", number: "009",
  title: "The Second Messenger", subtitle: "One signal outside. Many messengers within.",
  metaTitle: "The Second Messenger · How cyclic AMP carries a signal",
  description: "Follow a signal from the V2 receptor to protein kinase A. Pause the film to explore Gs, adenylyl cyclase and cyclic AMP alongside two crystal structures.",
  original: "The Second Messenger · A study in three movements",
  archive: { label: "the binding sites for cyclic AMP", url: "https://www.rcsb.org/structure/1RGS" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "The hormone stays outside. How does a message reach the other side of the membrane? Step into the cut between the last two scenes of Film 007.",
  history: "The pictures arrived in reverse order. In 1996 the Protein Data Bank released a view of cyclic AMP at its destination on a protein kinase. In 1998 came a view of the machinery that makes it. Run those pictures the other way and a story begins to take shape.",
  credits: "Original animation and scientific diagrams by ProteinPeptide.",
  topics: ["G proteins", "Cyclic AMP", "Protein kinase A"],
  video: { provider: "original", duration: 24, narration: [
    "Vasopressin stays outside. Its receptor activates a G protein just inside the cell.",
    "Adenylyl cyclase makes cyclic AMP from ATP, over and over.",
    "The new messenger binds the regulatory part of protein kinase A. The kinase can now phosphorylate targets.",
  ] },
  annotations: [
    { seconds: 0, text: "Activation. A copper loop settles on the V2 receptor. Below the membrane, the alpha subunit of Gs exchanges GDP for GTP." },
    { seconds: 8, text: "Amplification. Gαs stimulates adenylyl cyclase. Amber circles spread out as the enzyme converts successive ATP molecules into cyclic AMP." },
    { seconds: 16, text: "Response. Two amber circles settle into sites on a regulatory subunit of protein kinase A. A change in outline suggests relief of inhibition." },
  ],
  cast: [
    { name: "Gαs", metaphor: "The switch", role: "When vasopressin binds V2, the receptor promotes exchange of GDP for GTP on the alpha subunit of Gs. GTP-bound Gαs stimulates adenylyl cyclase.", pdb: "1AZS", reading: "See the receptor in Film 007", href: "/cinema/the-chemical-conversation#model-7KH0" },
    { name: "Adenylyl cyclase", metaphor: "The source", role: "An active enzyme can convert many ATP molecules into cyclic AMP and pyrophosphate. Repeated turnover can amplify a signal.", pdb: "1AZS", reading: "Study amplification", href: "/cinema/classroom#relay" },
    { name: "Protein kinase A", metaphor: "The receiver", role: "Cyclic AMP binds the regulatory subunits of PKA. This relieves inhibition of catalytic activity, allowing phosphate transfer from ATP to target proteins.", pdb: "1RGS", reading: "Follow the kidney response", href: "/cinema/the-chemical-conversation#screen" },
  ],
  structures: [
    { id: "1AZS", topic: "X-ray crystallography", stage: "Gαs and adenylyl cyclase", evidence: "Find Gαs against the soluble catalytic domains of adenylyl cyclase. The preparation includes forskolin and a GTP analogue. The receptor and membrane are outside this view." },
    { id: "1RGS", topic: "X-ray crystallography", stage: "Cyclic AMP and PKA", evidence: "Look for two cyclic AMP molecules on a truncated regulatory subunit. The crystal shows their binding sites. The catalytic subunit and its targets are absent." },
  ],
  sources: [
    { title: "Vasopressin at the V2 receptor · RCSB PDB 7KH0", url: "https://www.rcsb.org/structure/7KH0" },
    { title: "The Gαs–cyclase complex · RCSB PDB 1AZS", url: "https://www.rcsb.org/structure/1AZS" },
    { title: "Regulatory subunit of PKA · RCSB PDB 1RGS", url: "https://www.rcsb.org/structure/1RGS" },
    { title: "Second messengers · NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK10794/" },
    { title: "Tesmer and colleagues · The catalytic domains of adenylyl cyclase", url: "https://pubmed.ncbi.nlm.nih.gov/9417641/" },
  ],
  limitations: [
    "The drawings combine separate experiments. The number, speed and paths of the amber circles illustrate repeated production. They carry no measurement of concentration or gain.",
    "We follow one branch of signaling and one regulatory subunit. Other targets, local barriers to diffusion and the breakdown of cyclic AMP by phosphodiesterases are outside the frame.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. Optional narration uses the browser’s voice.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const silence: ScientificFilm = {
  slug: "the-art-of-silence", study: "silence", number: "010",
  title: "The Art of Silence", subtitle: "How a cell knows when to stop listening.",
  metaTitle: "The Art of Silence · How cells clear cyclic AMP",
  description: "Watch phosphodiesterase open the ring of cyclic AMP. Compare production and breakdown in a signal decay explorer and inspect the product bound to PDE4D.",
  original: "The Art of Silence · A study in three movements",
  archive: { label: "AMP bound to PDE4D", url: "https://www.rcsb.org/structure/1PTW" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "Turn off the projector and the image disappears. Turn off the source of a chemical signal and the molecules are still there. What clears the frame?",
  history: "In 2003 researchers caught a human phosphodiesterase holding AMP. The crystal gave them the end of a reaction. From the position of the phosphate and two metal ions, they proposed how the enzyme might have opened the ring.",
  credits: "Original animation and scientific diagrams by ProteinPeptide.",
  topics: ["Cyclic AMP", "Phosphodiesterase", "Signal termination"],
  video: { provider: "original", duration: 24, narration: [
    "The source falls quiet. The cyclic AMP already inside the cell can still carry a message.",
    "Phosphodiesterase uses water to open the cyclic phosphate ring. The product is AMP.",
    "As cyclic AMP falls, the signal fades. A message that never ends loses its meaning.",
  ] },
  annotations: [
    { seconds: 0, text: "Echo. Amber rings radiate from the center. The source dims while rings remain in the frame." },
    { seconds: 8, text: "Erasure. An amber ring enters the silver contours of PDE4D. The ring opens to represent hydrolysis, leaving a silver arc for AMP." },
    { seconds: 16, text: "Silence. Amber rings give way to silver arcs. The field darkens. A message that never ends loses its meaning." },
  ],
  cast: [
    { name: "Cyclic AMP", metaphor: "The echo", role: "Adenylyl cyclase makes this messenger. Even after production slows, the existing pool can still bind targets such as protein kinase A.", pdb: "1PTW", reading: "Revisit the source in Film 009", href: "/cinema/the-second-messenger#pathway" },
    { name: "Phosphodiesterase 4D", metaphor: "The open ring", role: "PDE4D hydrolyzes the cyclic phosphate linkage of cAMP to yield 5′-AMP. The nucleotide remains, but its role as a cyclic messenger ends.", pdb: "1PTW", reading: "Compare production and clearance", href: "/cinema/classroom#silence" },
  ],
  structures: [
    { id: "1PTW", topic: "X-ray crystallography", stage: "AMP in the active site of PDE4D2", evidence: "Find the phosphate of AMP near two metal ions in the human catalytic domain. This is the product. The crystal cannot show the ring opening or tell us how long a signal lasts." },
  ],
  sources: [
    { title: "AMP bound to PDE4D · RCSB PDB 1PTW", url: "https://www.rcsb.org/structure/1PTW" },
    { title: "The crystal structure of AMP-bound PDE4 suggests a mechanism for phosphodiesterase catalysis", url: "https://pubmed.ncbi.nlm.nih.gov/14609333/" },
    { title: "Optical mapping of cAMP signaling at the nanometer scale", url: "https://pubmed.ncbi.nlm.nih.gov/32846156/" },
    { title: "Second messengers · NCBI Bookshelf", url: "https://www.ncbi.nlm.nih.gov/books/NBK10794/" },
  ],
  limitations: [
    "The ring stands for a cyclic phosphate linkage. The arc stands for AMP. Neither symbol maps individual atoms. The final darkness is an editorial choice.",
    "Production and breakdown can overlap. This film isolates one route of clearance. Cyclic AMP can vary across small regions of a cell, and downstream responses can outlast a local pulse.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. Optional narration uses the browser’s voice.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const fade: ScientificFilm = {
  slug: "after-the-fade", study: "fade", number: "011",
  title: "After the Fade", subtitle: "Where does a signal go when a receptor leaves the surface?",
  metaTitle: "After the Fade · Vasopressin and endosomal signaling",
  description: "Follow the V2 receptor into the cell. Compare vasopressin receptor complexes with Gs and β-arrestin 1, then examine the evidence for sustained signaling.",
  original: "After the Fade · A study in three movements",
  archive: { label: "V2 bound to β-arrestin 1", url: "https://www.rcsb.org/structure/7R0C" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "Film 010 ended when the amber light went out. This time, keep watching. A point of light appears deeper in the cell.",
  history: "In 2023 researchers measured G protein activation at endosomes after stimulating the vasopressin V2 receptor. In 2025 another team found that signaling could persist even without arrestin-mediated receptor uptake. How long a hormone stayed bound mattered in their experiments.",
  credits: "Original illustration and animation by ProteinPeptide.",
  topics: ["Vasopressin", "Endosomes", "β-arrestin 1"],
  video: { provider: "original", duration: 24, narration: [
    "Look again. At the surface, the vasopressin receptor can recruit a partner called arrestin.",
    "The membrane curves inward. A small vesicle carries the receptor into the cell.",
    "Researchers detected G protein activity at endosomes. The message had changed its address.",
  ] },
  annotations: [
    { seconds: 0, text: "Departure. The closing words of Film 010 fade. A violet partner meets the teal V2 receptor as the membrane bends inward." },
    { seconds: 8, text: "Descent. A vesicle moves into the cell. The copper hormone faces the interior of the vesicle. The violet partner fades from the drawing." },
    { seconds: 16, text: "Persistence. After a cut to an endosome, an amber light appears on its cytoplasmic side. The message had changed its address." },
  ],
  cast: [
    { name: "Vasopressin and V2", metaphor: "The copper loop and the teal bundle", role: "The hormone binds the outer face of V2. When a patch of membrane folds inward and pinches off, that face lines the vesicle interior.", pdb: "7KH0", reading: "Track the hormone in Film 007", href: "/cinema/the-chemical-conversation#screen" },
    { name: "β-arrestin 1", metaphor: "The violet partner", role: "In one preparation, β-arrestin 1 contacts the intracellular loops and phosphorylated tail of V2. Arrestins can help recruit receptors into the cell.", pdb: "7R0C", reading: "Compare the trilogy", href: "/cinema/classroom#trilogy" },
    { name: "Gs", metaphor: "The returning light", role: "V2 can activate Gs. The amber light here represents G protein activity detected near endosomes. The experiments address a different question from the structure of a bound complex.", pdb: "7KH0", reading: "Follow Gs in Film 009", href: "/cinema/the-second-messenger#pathway" },
  ],
  structures: [
    { id: "7KH0", topic: "Cryo-electron microscopy", stage: "Vasopressin · V2 · Gs", evidence: "Look for the end of the Gαs helix in the intracellular cavity of V2. The model captures a bound complex. It cannot locate that complex in a living cell." },
    { id: "7R0C", topic: "Cryo-electron microscopy", stage: "Vasopressin · V2 · β-arrestin 1", evidence: "Follow the receptor tail to the N-terminal lobe of β-arrestin 1. The preparation includes a stabilizing antibody fragment. A single structure cannot establish the order of recruitment or the duration of signaling." },
  ],
  sources: [
    { title: "V2 and Gs · RCSB PDB 7KH0", url: "https://www.rcsb.org/structure/7KH0" },
    { title: "V2 and β-arrestin 1 · RCSB PDB 7R0C", url: "https://www.rcsb.org/structure/7R0C" },
    { title: "Endosomal G protein activation by V2 · 2023", url: "https://pubmed.ncbi.nlm.nih.gov/37855711/" },
    { title: "Ligand dependence of sustained V2 signaling · 2025", url: "https://pubmed.ncbi.nlm.nih.gov/40136046/" },
  ],
  limitations: [
    "This is one possible route. The cut skips vesicle delivery to an endosome. The violet fade leaves the fate of arrestin open. The amber light represents activity, with no measured intensity or timing.",
    "Film 010 showed clearance of an existing pool of cyclic AMP. Here we follow an upstream source of signaling. Sustained signaling alone cannot establish where it occurs or whether a receptor had to move.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. Optional narration uses the browser’s voice.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const frame: ScientificFilm = {
  slug: "the-missing-frame", study: "frame", number: "012",
  title: "The Missing Frame", subtitle: "What did we see? What did we draw?",
  metaTitle: "The Missing Frame · Evidence in molecular animation",
  description: "Rewind a molecular animation. Use the Evidence Lens to separate experimental structures, scientific inference and illustration in the Volume II finale.",
  original: "The Missing Frame · A study in three movements",
  archive: { label: "the 2025 study of sustained signaling", url: "https://pubmed.ncbi.nlm.nih.gov/40136046/" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "Watch the light beneath the endosome. It appears just as the receptor arrives. Who decided those two things should happen together?",
  history: "The two receptor portraits came from separate cryo-electron microscopy experiments. Neither team filmed a handoff. In 2023 researchers measured G protein activation at endosomes. In 2025 another group found that signaling could persist without arrestin-mediated receptor uptake in their system.",
  credits: "Original animation by ProteinPeptide. The opening replays a sequence from Film 011.",
  topics: ["Structural evidence", "Inference", "Scientific illustration"],
  video: { provider: "original", duration: 24, narration: [
    "A receptor moves inside. A light comes on. It looks like one continuous event.",
    "Stop. Run it back. Two experiments gave us two structures. Who put the motion between them?",
    "Between two structures lies a story. Someone has to decide how to tell it.",
  ] },
  annotations: [
    { seconds: 0, text: "The Illusion. Film 011 plays in miniature. A vesicle descends and amber light appears beneath an endosome." },
    { seconds: 8, text: "The Interruption. The image holds, then runs backward. Two drawings of experimental complexes flank an empty frame." },
    { seconds: 16, text: "The Reconstruction. A dotted line joins the portraits. An amber pulse enters the gap. Between two structures lies a story. Someone has to decide how to tell it." },
  ],
  cast: [
    { name: "The receptor", metaphor: "A fixed point", role: "Vasopressin and its V2 receptor appear in both preparations. Aligning the drawings makes it easier to compare the partners on the intracellular side.", pdb: "7KH0", reading: "Compare the two partners", href: "/cinema/after-the-fade#partners" },
    { name: "The cut", metaphor: "A missing interval", role: "A cut from Gs to β-arrestin 1 suggests a sequence. Establishing the timing of a transition requires evidence beyond either structure.", pdb: "7R0C", reading: "Try the editing exercise", href: "/cinema/classroom#editing" },
  ],
  structures: fade.structures,
  sources: fade.sources,
  limitations: [
    "Even the observed layer uses drawings. Follow the Protein Data Bank links to inspect the experimental models. The colors and positions on the filmstrip belong to this edition.",
    "The dotted line proposes a possible connection. The amber pulse sets a rhythm. Neither establishes the path, order or rate of a molecular exchange.",
  ],
  rights: "Original silent film © 2026 ProteinPeptide. Optional narration uses the browser’s voice.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const motor: ScientificFilm = {
  slug: "eight-nanometers", study: "motor", number: "013",
  title: "Eight Nanometers", subtitle: "The smallest walk you will ever see.",
  metaTitle: "Eight Nanometers · How kinesin walks",
  description: "Watch kinesin carry cargo along a microtubule. Track one head in two competing models and compare your prediction with a single-molecule experiment.",
  original: "Eight Nanometers · A study in three movements",
  archive: { label: "the single-head tracking study", url: "https://pubmed.ncbi.nlm.nih.gov/14684828/" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "A parcel moves through a cell. If you could put a drop of paint on the machine carrying it, where would you put it? The answer changes the size of a step.",
  history: "Two proposed walks gave the same advance at the center of kinesin. In 2004, Ahmet Yildiz and colleagues reported what happened when they attached a fluorescent dye to just one head. Big jumps alternated with pauses. The heads were trading places.",
  credits: "Original animation and diagrams by ProteinPeptide.",
  topics: ["Kinesin", "Microtubules", "Intracellular transport"],
  video: { provider: "original", duration: 24, narration: [
    "Inside a cell, a railway builds itself from repeating pairs of proteins.",
    "Watch the blue head. It passes its partner, then waits a turn.",
    "Somewhere inside you, a journey of eight nanometers has just begun.",
  ] },
  annotations: [
    { seconds: 0, text: "The Railway. Rows of tubulin emerge from the dark. A ruler marks the repeat along one row of the microtubule." },
    { seconds: 8, text: "The Walker. Two kinesin heads take turns passing each other. The center advances with every step." },
    { seconds: 16, text: "The Cargo. The camera draws back along a stalk to reveal a vesicle riding above the track." },
  ],
  cast: [
    { name: "Kinesin", metaphor: "The walker", role: "The two motor domains take turns advancing as the motor consumes ATP.", pdb: "3J8Y", reading: "Track one head", href: "/cinema/eight-nanometers#motor" },
    { name: "Microtubule", metaphor: "The railway", role: "Pairs of alpha and beta tubulin repeat along the track. Their spacing sets the stride of the motor.", pdb: "3J8Y", reading: "Compare measurements", href: "/cinema/classroom#steps" },
  ],
  structures: [
    { id: "3J8Y", topic: "Cryo-electron microscopy", stage: "A foothold", evidence: "The model shows a kinesin motor domain bound to an ATP analog on a microtubule. It shows the interface at one state. The second head, the walk and the cargo are outside this view." },
  ],
  sources: [
    { title: "Yildiz et al. · Kinesin walks hand-over-hand (2004)", url: "https://pubmed.ncbi.nlm.nih.gov/14684828/" },
    { title: "RCSB PDB · Kinesin on microtubules with an ATP analog", url: "https://www.rcsb.org/structure/3J8Y" },
  ],
  limitations: [
    "The title rounds 8.3 nanometers. The explorer uses the midpoint of two binding sites as a proxy for the motor center.",
    "The drawings simplify the track, stalk and cargo. The timing, lift and relative sizes are artistic choices. The film omits nucleotide changes and cargo adaptors.",
  ],
  rights: "Original illustrations by ProteinPeptide. Experimental references appear below.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const rotor: ScientificFilm = {
  slug: "the-turning-point", study: "rotor", number: "014",
  title: "The Turning Point", subtitle: "Life runs in circles.",
  metaTitle: "The Turning Point · How ATP synthase rotates",
  description: "Watch ATP synthase turn. Compare proton-driven ATP synthesis with the rotating actin filament that made a molecular motor visible in 1997.",
  original: "The Turning Point · A study in three movements",
  archive: { label: "the 1997 rotation paper", url: "https://pubmed.ncbi.nlm.nih.gov/9069291/" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "The first time anyone saw this motor turn, the most conspicuous thing in the picture was a piece the scientists had added.",
  history: "In 1997 Hiroyuki Noji and colleagues fixed part of a bacterial F₁ motor to glass. They attached a fluorescent actin filament to its central shaft. As the motor consumed ATP, the filament swung like the hand of a clock. In 1998 Ryohei Yasuda and colleagues resolved individual 120° steps at low ATP concentrations.",
  credits: "Original animation by ProteinPeptide. The final scene reconstructs the experiment.",
  topics: ["ATP synthase", "Proton motive force", "Rotary motors"],
  video: { provider: "original", duration: 24, narration: [
    "Across a membrane, an imbalance of charge and acidity can set a motor turning.",
    "A shaft turns inside a crown. Three sites take turns making and releasing ATP.",
    "To see the shaft turn, scientists gave it a luminous hand. This time, the motor spent ATP.",
  ] },
  annotations: [
    { seconds: 0, text: "The Current. Gold marks approach the membrane motor. A shaft links the embedded ring to a silver crown." },
    { seconds: 8, text: "The Crown. Looking along the shaft, a gold pointer turns past three catalytic sites. Each lights in sequence." },
    { seconds: 16, text: "The Witness. The membrane disappears. A fluorescent actin filament sweeps in the opposite direction above an isolated F₁ motor." },
  ],
  cast: [
    { name: "Fₒ", metaphor: "The turbine", role: "Protons moving down their electrochemical gradient through the membrane sector drive the rotation of a ring of proteins.", pdb: "6OQR", reading: "Follow the energy", href: "/cinema/the-turning-point#rotor" },
    { name: "F₁", metaphor: "The crown", role: "The central shaft turns within a ring of three alpha and three beta subunits. The three catalytic sites change shape in sequence.", pdb: "6OQR", reading: "Compare two motors", href: "/cinema/classroom#motors" },
  ],
  structures: [
    { id: "6OQR", topic: "Cryo-electron microscopy", stage: "E. coli ATP synthase · ADP state 1a", evidence: "This bacterial complex shows how the membrane ring connects to the catalytic head. It captures one arrangement. The 1997 researchers used a different bacterium and an isolated part of the motor." },
  ],
  sources: [
    { title: "Noji et al. · Direct observation of rotation (1997)", url: "https://pubmed.ncbi.nlm.nih.gov/9069291/" },
    { title: "Yasuda et al. · Discrete 120° steps (1998)", url: "https://pubmed.ncbi.nlm.nih.gov/9657145/" },
    { title: "Twisting and subunit rotation in single ATP synthases", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3538427/" },
    { title: "RCSB PDB · E. coli ATP synthase, ADP state 1a", url: "https://www.rcsb.org/structure/6OQR" },
  ],
  limitations: [
    "The film compresses several experiments into one sequence. The actin filament was a marker added to the isolated motor. It has no role in ATP synthesis.",
    "The angular scale groups smaller movements into thirds. The gold particles indicate flow. Neither their number nor their spacing specifies a proton count, route or rate.",
  ],
  rights: "Original diagrams and animation by ProteinPeptide. No experimental footage appears in the film.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const force: ScientificFilm = {
  slug: "the-tension-between-us", study: "force", number: "015",
  title: "The Tension Between Us", subtitle: "How much force can one molecule exert?",
  metaTitle: "The Tension Between Us · Myosin and muscle contraction",
  description: "Follow myosin from one actin filament to a contracting sarcomere. Compare nanometers of motion with piconewtons of force in an optical trap.",
  original: "The Tension Between Us · A study in three movements",
  archive: { label: "the 1994 optical trap study", url: "https://pubmed.ncbi.nlm.nih.gov/8139653/" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "Hold a book at arm’s length. The book stays still. Your muscles keep working. What would stillness look like at the scale of a single motor?",
  history: "In 1994 Finer, Simmons and Spudich suspended an actin filament between two laser traps. When a single myosin molecule pulled against a light load, the filament moved. When feedback held its position nearly fixed, the researchers could measure the brief tug itself.",
  credits: "Original animation by ProteinPeptide. The optical trap scene reconstructs the principle of the experiment.",
  topics: ["Myosin", "Actin", "Optical trapping", "Muscle contraction"],
  video: { provider: "original", duration: 24, narration: [
    "One head catches a filament. A change in shape draws the filament along.",
    "Let the filament slide and you can measure distance. Hold it still and you can measure the pull.",
    "Across a muscle, countless heads take turns. The filaments keep their length. The space between the ends narrows.",
  ] },
  annotations: [
    { seconds: 0, text: "The Catch. An ivory myosin head binds a crimson actin filament. The lever swings and the filament slides to the right." },
    { seconds: 8, text: "The Balance. Beads suspend actin in two traps. The filament moves under low load. A second view holds it steady as opposing arrows appear." },
    { seconds: 16, text: "The Chorus. The view widens into rows of sarcomeres. Thin filaments slide toward the middle and the boundaries draw closer." },
  ],
  cast: [
    { name: "Myosin II", metaphor: "The pull", role: "A motor domain binds actin. Motion of its lever can move the filament or develop tension against a load. ATP binding allows the head to detach.", pdb: "5H53", reading: "Change the load", href: "/cinema/the-tension-between-us#force" },
    { name: "Actin", metaphor: "The thread", role: "In muscle, thin filaments anchor at the Z discs. Their overlap with thick filaments increases as the sarcomere shortens.", pdb: "5H53", reading: "Compare three motors", href: "/cinema/classroom#motion" },
  ],
  structures: [
    { id: "5H53", topic: "Cryo-electron microscopy", stage: "Rabbit skeletal muscle · Rigor complex", evidence: "This model shows a myosin head tightly bound to actin without nucleotide in the active site. One bound arrangement cannot tell us the path of the lever or the force of a stroke." },
  ],
  sources: [
    { title: "Finer, Simmons and Spudich · Single myosin molecule mechanics (1994)", url: "https://pubmed.ncbi.nlm.nih.gov/8139653/" },
    { title: "Characterization of single actin–myosin interactions", url: "https://pubmed.ncbi.nlm.nih.gov/7787094/" },
    { title: "RCSB PDB · Rabbit skeletal muscle actomyosin in rigor", url: "https://www.rcsb.org/structure/5H53" },
    { title: "Poorly understood aspects of striated muscle contraction", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4415482/" },
  ],
  limitations: [
    "The two averages describe different conditions in one experiment. They cannot be paired to calculate the work of a single stroke.",
    "The film exaggerates displacement and simplifies the lever, bead attachments and filament geometry. It omits the ATPase cycle and calcium regulation. The final shot illustrates shortening. Muscle can also sustain force at fixed length.",
  ],
  rights: "Original illustrations by ProteinPeptide. The trap views are diagrams based on published observations.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const wave: ScientificFilm = {
  slug: "the-wave-within", study: "wave", number: "016",
  title: "The Wave Within", subtitle: "How does a straight pull become a wave?",
  metaTitle: "The Wave Within · How dynein bends a flagellum",
  description: "Compare sliding with bending in a flagellum. Follow the evidence from a 1971 sea urchin experiment to a 2018 map of dynein activity.",
  original: "The Wave Within · A study in three movements",
  archive: { label: "the 1971 sliding study", url: "https://pubmed.ncbi.nlm.nih.gov/5289252/" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "A flagellum bends first one way, then the other. Look inside and the motors pull along its length. Where does the curve come from?",
  history: "In 1971, the year Stanford put a ribosome on a playing field, Summers and Gibbons watched sea urchin flagella come apart under a microscope. In partially digested specimens, groups of microtubules slid past each other when the researchers added ATP. They proposed that the intact structure resists sliding and converts it into bending.",
  credits: "Original animation by ProteinPeptide. The dark-field sequence is a reconstruction.",
  topics: ["Axonemal dynein", "Motile cilia", "Flagellar bending"],
  video: { provider: "original", duration: 24, narration: [
    "In 1971, a flagellum coming apart gave away a secret. Its inner fibers could slide.",
    "Hold those fibers together. As the motors pull, the bundle bends.",
    "Watch for the quiet motors. Their positions change sides, and a bend travels down the tail.",
  ] },
  annotations: [
    { seconds: 0, text: "The Slide. In a dark field, two silver bundles slip past each other. A fixed line marks their original alignment." },
    { seconds: 8, text: "The Bend. A close view shows linked tracks curving together. Open circles pick out a few quiet motors." },
    { seconds: 16, text: "The Beat. The view widens to a beating flagellum. The pattern of open circles switches sides as bends pass from base to tip." },
  ],
  cast: [
    { name: "Axonemal dynein", metaphor: "The pull", role: "Dynein arms anchored on one microtubule doublet use ATP to generate force against a neighboring doublet.", pdb: "7KZM", reading: "Follow the quiet motors", href: "/cinema/the-wave-within#wave" },
    { name: "Microtubule doublets", metaphor: "The tracks", role: "Doublets run lengthwise in the axoneme, the internal framework of a motile cilium or flagellum. Connections limit how far they can slide.", pdb: "7KZM", reading: "Compare two views from 1971", href: "/cinema/classroom#field" },
  ],
  structures: [
    { id: "7KZM", topic: "Cryo-electron microscopy", stage: "An outer dynein arm on its doublet", evidence: "This model shows dynein attached to a doublet in the green alga Chlamydomonas reinhardtii. The two experiments in the film used sea urchin sperm. The algal structure helps locate the motor, but cannot show a beat or identify which side is inhibited." },
  ],
  sources: [
    { title: "Summers and Gibbons · Sliding in sea urchin flagella (1971)", url: "https://pubmed.ncbi.nlm.nih.gov/5289252/" },
    { title: "Lin and Nicastro · Spatial switching of dynein activity (2018)", url: "https://pubmed.ncbi.nlm.nih.gov/29700238/" },
    { title: "RCSB PDB · Outer dynein arm on an algal doublet", url: "https://www.rcsb.org/structure/7KZM" },
  ],
  limitations: [
    "Two drawn tracks stand in for a three-dimensional array. The film omits the central pair, most connecting structures and the helical coiling seen in some disrupted specimens.",
    "The 2018 team compared frozen specimens. The proposed switching mechanism, the drawn motor symbols and the timing of a continuous wave carry different levels of evidence.",
  ],
  rights: "Original diagrams and animation by ProteinPeptide. The images reconstruct published findings.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

export const audience: ScientificFilm = {
  slug: "the-audience", study: "photon", number: "017",
  title: "The Audience", subtitle: "The last molecular machine is you.",
  metaTitle: "The Audience · Rhodopsin and the chemistry of sight",
  description: "Follow a peptide bond from the ribosome to the eye. Explore rhodopsin, lysine 296 and the signal that begins when a rod absorbs light.",
  original: "The Audience · The final reel",
  archive: { label: "the dark-state rhodopsin structure", url: "https://www.rcsb.org/structure/1F88" },
  year: 2026, yearLabel: "Produced", institution: "ProteinPeptide",
  introduction: "In our first film, a crowd on a field built a protein. For the last film, we follow a protein in the eye of someone watching.",
  history: "In 2000, Krzysztof Palczewski and colleagues published a crystal structure of bovine rhodopsin. Inside seven helices lay a small molecule called retinal. One amino acid in the protein held it in place. The same chemistry that joined the dancers on that field now brings us to the other side of the screen.",
  credits: "An original 72-second film by ProteinPeptide. The score, Afterimage, was composed with Sound for this final reel.",
  topics: ["Peptide bonds", "Rhodopsin", "Phototransduction"],
  video: { provider: "original", duration: 72, narration: [
    "First, a little light in a dark room.",
    "On a field in 1971, people stood in for amino acids. One by one, they joined hands.",
    "A ribosome makes that connection in the language of chemistry. A peptide bond.",
    "In a rod cell, a chain of 348 amino acids crosses a membrane seven times.",
    "At position 296, a lysine holds retinal. One photon changes the shape of retinal.",
    "The protein changes shape, too. Channels close. The rod releases less of its chemical messenger.",
    "The signal travels through the retina and on to the brain. And here you are.",
    "You have spent seventeen films watching molecules move. It took molecules moving for you to see them.",
    "You were part of the film all along.",
  ] },
  annotations: [
    { seconds: 0, text: "The Light. A projector opens in the dark. Sixteen miniature motifs pass through its beam." },
    { seconds: 8, text: "The Field. A crowd seen from above gathers into a chain, echoing the Stanford film." },
    { seconds: 16, text: "The Bond. A schematic ribosome frames a growing chain. A single carbon–nitrogen link glows." },
    { seconds: 24, text: "The Fold. Seven helices traverse a membrane. A gold mark locates lysine 296 on the seventh." },
    { seconds: 32, text: "The Photon. A point of light reaches the pigment. The bent retinal symbol straightens." },
    { seconds: 40, text: "The Signal. A channel closes. Fewer points of light leave the rod terminal." },
    { seconds: 48, text: "The Eye. The camera withdraws through a luminous iris. A spectator faces a distant screen." },
    { seconds: 56, text: "The Audience. The screen goes dark. Two lines recall the molecules on both sides of the screen." },
    { seconds: 64, text: "The Last Frame. A final sentence appears and fades to black." },
  ],
  cast: [
    { name: "Opsin", metaphor: "The chain", role: "Peptide bonds join the amino acids of rod opsin. Seven stretches of this polypeptide form helices across the membrane.", pdb: "1F88", reading: "Return to the ribosome", href: "/cinema/protein-synthesis-1971#screen" },
    { name: "Lysine 296", metaphor: "The tether", role: "Its side chain attaches to retinal through a Schiff base. The peptide bonds on either side of the lysine remain intact when light arrives.", pdb: "1F88", reading: "Find the two bonds", href: "/cinema/the-audience#photon" },
    { name: "Retinal", metaphor: "The light switch", role: "This vitamin A derivative absorbs light. Its change from 11-cis to all-trans helps activate rhodopsin.", pdb: "3PXO", reading: "Follow the response", href: "/cinema/classroom#sight" },
  ],
  structures: [
    { id: "1F88", topic: "Bovine rhodopsin", stage: "Before light", evidence: "The dark-state crystal structure places 11-cis-retinal inside the helical bundle, attached to lysine 296. The sequence has 348 residues. Some flexible regions lack coordinates." },
    { id: "3PXO", topic: "Metarhodopsin II", stage: "An active state", evidence: "Researchers introduced all-trans-retinal into opsin crystals. The model shows a linkage to lysine 296 in an active state. It comes from a separate preparation." },
  ],
  sources: [
    { title: "Palczewski et al. · Bovine rhodopsin (2000)", url: "https://www.rcsb.org/structure/1F88" },
    { title: "RCSB PDB · Metarhodopsin II", url: "https://www.rcsb.org/structure/3PXO" },
    { title: "Rod opsin, its chromophore and transducin", url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4050118/" },
    { title: "Neuroscience · Phototransduction", url: "https://www.ncbi.nlm.nih.gov/books/NBK10806/" },
    { title: "National Eye Institute · How the eyes work", url: "https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work" },
  ],
  limitations: [
    "We follow one rod pathway in dim light. Cones contribute to daylight and color vision. Seeing a film requires many receptors and extensive neural processing.",
    "The field, molecular drawings and spectator are original illustrations. The cut between two crystal structures invents a path and a timescale. The Stanford film illustrates translation. Its dancers do not assemble this specific opsin sequence.",
  ],
  rights: "Original animation and score for Molecular Cinema. The field sequence is an illustrated homage.",
  published: "2026-12-31", reviewed: "2026-12-31",
};

// Keep the original exhibition and its dedicated dynamic routes intact.
export const films = [synthesis, folding, recognition, defense, clock, insulin];
export const volumeThree = [motor, rotor, force, wave, audience];
export const collection = validate([...films, conversation, letters, relay, silence, fade, frame, ...volumeThree]);
export const screeningPages = collection.filter(f => f.study !== "conversation");
export const volumeOf = (entry: ScientificFilm) => films.includes(entry) ? "I" : volumeThree.includes(entry) ? "III" : "II";


// A date belongs to the research or historical event, independently of the film's release.
export const milestones = [
  { film: insulin, year: 1922, heading: "Twelve days in Toronto", source: insulin.archive.url,
    text: "A second pancreatic extract brought Leonard Thompson a clear clinical improvement. The film opens with the twelve days between treatments in Toronto." },
  { film: clock, year: 1968, heading: "A pulse follows sleep", source: clock.archive.url,
    text: "Researchers tracked sleep and blood hormone levels over 38 nights. When sleep began later, the growth hormone peak shifted too." },
  { film: synthesis, year: 1971, heading: "A field becomes a ribosome", source: synthesis.sources[0].url,
    text: "At Stanford, dancers took the parts of RNA, amino acids and the ribosome. A crowd made the steps of translation visible." },
  { film: force, year: 1994, heading: "A tug in a beam of light", source: force.archive.url,
    text: "Finer and colleagues used laser traps to measure a single myosin molecule pulling on actin. Changing the load changed what they could measure." },
  { film: relay, year: 1996, heading: "Two seats for a messenger", source: relay.archive.url,
    text: "The release of 1RGS revealed two binding sites for cyclic AMP in a fragment of a protein kinase A regulatory subunit." },
  { film: folding, year: 1997, heading: "Three helices in solution", source: "https://www.rcsb.org/structure/1VII",
    text: "An NMR study resolved the fold of a villin headpiece fragment. The model offers a point of comparison for a later simulation." },
  { film: rotor, year: 1998, heading: "A third of a turn", source: rotor.sources[1].url,
    text: "A year after the first direct observation of F₁ rotation, Yasuda and colleagues resolved steps of 120° as the motor consumed ATP." },
  { film: audience, year: 2000, heading: "A protein that catches light", source: audience.archive.url,
    text: "Palczewski and colleagues resolved bovine rhodopsin. In the pocket of a membrane protein, a lysine side chain connects the chain to retinal." },
  { film: silence, year: 2003, heading: "After the ring opens", source: silence.archive.url,
    text: "A crystal of human PDE4D2 caught the product AMP beside two metal ions. The arrangement helped researchers propose a mechanism for hydrolysis." },
  { film: motor, year: 2004, heading: "One head in the spotlight", source: motor.archive.url,
    text: "A dye on one kinesin head revealed long jumps alternating with pauses. The center alone could hide that pattern." },
  { film: defense, year: 2008, heading: "A bend in a defense peptide", source: defense.archive.url,
    text: "A family of NMR models revealed a bend in LL-37 in a micelle environment. Each model fits the measurements." },
  { film: recognition, year: 2017, heading: "Across a membrane", source: recognition.sources[0].url,
    text: "Cryo-electron microscopy brought GLP-1, its receptor and a G protein into one view. The signal could be traced from outside the cell to inside." },
  { film: wave, year: 2018, heading: "Which motors fall quiet?", source: wave.sources[1].url,
    text: "Lin and Nicastro mapped dynein conformations along sea urchin flagella. The smaller population of inactive motors changed sides with bend direction." },
  { film: conversation, year: 2021, heading: "A message across the kidney cell", source: conversation.archive.url,
    text: conversation.history },
  { film: letters, year: 2022, heading: "Oxytocin meets its receptor", source: letters.archive.url,
    text: "The release of 7RYC made it possible to compare an oxytocin receptor complex with the earlier view of vasopressin at V2." },
  { film: fade, year: 2023, heading: "A signal inside the cell", source: fade.sources[2].url,
    text: "Researchers detected G protein activation at endosomes after V2 stimulation. Later work asked whether sustained signaling requires receptor uptake." },
  { film: frame, year: 2025, heading: "A question of necessity", source: frame.archive.url,
    text: "Researchers found that V2 signaling could persist without arrestin-mediated receptor uptake. In their experiments, how long the ligand stayed bound helped explain the duration of signaling." },
].map(({ film, ...event }) => ({
  ...event, number: film.number, title: film.title, slug: film.slug, study: film.study,
}));
