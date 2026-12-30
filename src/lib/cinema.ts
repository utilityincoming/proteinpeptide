export type ScientificFilm = {
  slug: string;
  study: "translation" | "folding";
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
  video: { provider: "youtube"; id: string };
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

function validate(films: ScientificFilm[]) {
  const seen = new Set<string>();
  for (const f of films) {
    const ids = new Set(f.structures.map(s => s.id));
    const invalidDate = (d: string) => !/^\d{4}-\d\d-\d\d$/.test(d) ||
      !Number.isFinite(Date.parse(d)) || new Date(d).toISOString().slice(0, 10) !== d;
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(f.slug) || !/^\d{3}$/.test(f.number) || new URL(f.archive.url).protocol !== "https:" ||
        seen.has(f.slug) || seen.has(f.number) || f.video.provider !== "youtube" ||
        !/^[\w-]{11}$/.test(f.video.id) || !Number.isInteger(f.year) || f.year < 1888 ||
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

export const films = validate([synthesis, folding]);
