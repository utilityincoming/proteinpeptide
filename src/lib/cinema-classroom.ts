import { collection, type ScientificFilm } from "./cinema";

type Lesson = {
  objective: string;
  before: string;
  watch: string;
  check: string;
  choices: [string, string];
  correct: 0 | 1;
  why: string;
  discuss: string;
  response: string;
  model: string;
  term: [string, string];
};

const guides: Record<ScientificFilm["study"], Lesson> = {
  force: {
    objective: "Distinguish displacement under low load from force at nearly fixed length.",
    before: "If a bead stays still, what can you say about the forces on it?",
    watch: "At 00:08 watch the bead relative to the dashed line. In the force explorer select Pull and change the load.",
    check: "Which observation came from the isometric condition?",
    choices: ["Force transients averaging 3–4 pN", "Steps averaging 11 nm"], correct: 0,
    why: "Feedback opposed displacement during the force measurement. The 11 nm average came from low load.",
    discuss: "Could you multiply these averages to find the work of one stroke?",
    response: "No. The measurements came from different conditions. You would need the force along the displacement for the same event.",
    model: "5H53", term: ["polypeptide", "Polypeptide"],
  },
  rotor: {
    objective: "Identify what powered the observed rotation and what made it visible.",
    before: "If a shaft is too small to see, what could you attach to it?",
    watch: "At 00:16 find the filament. In the rotary explorer switch from synthesis to the 1997 experiment. Advance three times.",
    check: "What supplied energy to the isolated motor in the 1997 experiment?",
    choices: ["Protons crossing a membrane", "ATP hydrolysis"], correct: 1,
    why: "The isolated F₁ preparation consumed ATP. The fluorescent filament reported the motion.",
    discuss: "Does one turn of the filament prove that the motor made ATP?",
    response: "No. The assay used ATP to drive rotation. Demonstrating synthesis requires evidence of ATP production under the relevant conditions.",
    model: "6OQR", term: ["polypeptide", "Polypeptide"],
  },
  motor: {
    objective: "Use a single labeled head to distinguish two proposed walks.",
    before: "Where would you attach a dye to find out which head leads?",
    watch: "At 00:08 follow the blue head. Open the motor explorer and advance twice. Switch to Inchworm and repeat from the start.",
    check: "Which pair of advances for head A supports a hand-over-hand walk in this model?",
    choices: ["16.6 nm then 0 nm", "8.3 nm then 8.3 nm"], correct: 0,
    why: "A passes B, then waits. Both walks give the same total after two turns.",
    discuss: "Could a single structure or a measurement every second step settle the question?",
    response: "The structure shows a contact. Sampling only even steps hides the alternating jumps. Follow one head on consecutive turns.",
    model: "3J8Y", term: ["polypeptide", "Polypeptide"],
  },
  frame: {
    objective: "Separate an experimental observation from a proposed sequence and an editing decision.",
    before: "Could you reverse the order of the portraits without changing either structure?",
    watch: "At 00:08 watch the scene reverse. At 00:16 identify the gap. Open the Evidence Lens and move the timing slider under Illustrated.",
    check: "Which feature comes from the editor?",
    choices: ["The time the amber light appears", "The presence of Gs in 7KH0"],
    correct: 0,
    why: "The experimental model includes Gs. The editor determines the timing of the moving symbol.",
    discuss: "What evidence could test a proposed order of recruitment?",
    response: "A measurement that distinguishes the partners over time in the same system could test the order. The two structures alone lack that timing.",
    model: "7KH0", term: ["alpha-helix", "Alpha helix"],
  },
  fade: {
    objective: "Distinguish a receptor interface from a measurement of local signaling.",
    before: "Could a messenger disappear while its source remains active elsewhere?",
    watch: "At 00:08 locate the copper loop. At 00:16 look for the first amber pulse and mark which side of the endosome it occupies.",
    check: "What evidence locates G protein activity at endosomes?",
    choices: ["A structure of V2 bound to arrestin", "A local measurement of G protein activation"],
    correct: 1,
    why: "The structure identifies a binding interface. A measurement in cells can locate activity.",
    discuss: "Does a prolonged response prove that the receptor moved?",
    response: "No. Sustained signaling has also been observed without arrestin-mediated receptor uptake. Duration and location require different measurements.",
    model: "7R0C", term: ["alpha-helix", "Alpha helix"],
  },
  silence: {
    objective: "Separate the effect of stopping synthesis from the effect of clearing an existing pool.",
    before: "If the source stops, what happens to the molecules already present?",
    watch: "At 00:08 watch the ring approach PDE4D. At 00:14 identify the product. Set clearance to zero in the explorer and follow the amber curve after the cut.",
    check: "What does the crystal of PDE4D2 contain?",
    choices: ["AMP after hydrolysis", "Cyclic AMP before hydrolysis"],
    correct: 0,
    why: "The active site in 1PTW contains AMP. The film supplies the motion.",
    discuss: "Why does the amber curve stay flat with zero clearance after the cut?",
    response: "Once production stops there is no input. Zero clearance also removes the loss term, leaving the existing amount unchanged.",
    model: "1PTW", term: ["polypeptide", "Polypeptide"],
  },
  relay: {
    objective: "Locate the step that amplifies a signal and distinguish production from binding.",
    before: "The hormone remains outside. What could carry its message inside?",
    watch: "Pause at 00:12. Mark the source of the amber circles. At 00:20 mark their destination on the regulatory subunit.",
    check: "Which step produces new cyclic AMP molecules?",
    choices: ["Binding to PKA", "Conversion of ATP by adenylyl cyclase"],
    correct: 1,
    why: "Cyclase can turn over repeatedly. PKA binds the messenger that cyclase produces.",
    discuss: "Would two binding sites in 1RGS tell us how many messengers one enzyme made?",
    response: "The structure shows two occupied sites on a fragment. Estimating production requires a separate measurement of enzyme turnover.",
    model: "1RGS", term: ["polypeptide", "Polypeptide"],
  },
  letters: {
    objective: "Locate both sequence differences and distinguish structural evidence from binding measurements.",
    before: "Where would you look for a change in a peptide with a loop and a tail?",
    watch: "At 00:08 find the gold arc. Compare the highlighted positions inside and outside it. At 00:16 read the labels beneath both receptors.",
    check: "Which difference lies beyond the disulfide loop?",
    choices: ["Isoleucine and phenylalanine at 3", "Leucine and arginine at 8"],
    correct: 1,
    why: "The bridge connects cysteines 1 and 6. Residue 8 belongs to the three-residue tail.",
    discuss: "Can these two portraits establish which peptide binds more tightly to V2?",
    response: "Only the vasopressin portrait shows V2. We would need comparable affinity measurements for both peptides at V2 to rank them.",
    model: "7RYC", term: ["disulfide-bridge", "Disulfide bridge"],
  },
  conversation: {
    objective: "Distinguish a receptor from a water channel by locating each on the cell.",
    before: "Does the hormone have to enter the cell for water to cross it?",
    watch: "At 00:10 mark the blood side of the cell. At 00:20 label the tubule side. The camera has changed sides.",
    check: "Which protein couples to Gs in the recognition scene?",
    choices: ["Aquaporin-2", "The V2 receptor"],
    correct: 1,
    why: "Vasopressin binds V2, which couples to Gs. Aquaporin-2 serves as a water channel on the opposite surface.",
    discuss: "Could the structure of the receptor alone tell us how many channels reach the surface?",
    response: "The structure shows a bound complex. To count changes in surface channels we would need separate observations of channel location over time.",
    model: "7KH0", term: ["disulfide-bridge", "Disulfide bridge"],
  },
  translation: {
    objective: "Distinguish the message from the adapter that reads it.",
    before: "If one dancer carries an amino acid, who tells that dancer where to stand?",
    watch: "Around 05:00, pick a group of three. Trace the line it belongs to, then look for a partner arriving from outside the line.",
    check: "Which part of the adapter pairs with a codon?",
    choices: ["The attached amino acid", "The anticodon"],
    correct: 1,
    why: "The anticodon on tRNA pairs with the mRNA codon. The amino acid rides on the other end of a charged tRNA.",
    discuss: "What would you have to add to the triplet diagram to show how the chain grows?",
    response: "Add a second tRNA carrying the growing chain and show the ribosome bringing the partners together for peptide bond formation. The diagram isolates decoding.",
    model: "1IBM", term: ["peptide-bond", "Peptide bond"],
  },
  folding: {
    objective: "Relate positions in a sequence to contacts in a folded structure.",
    before: "How can two residues meet if ten others lie between them?",
    watch: "Follow one colored stretch through the simulation. Watch when a helix forms and when it settles against another helix.",
    check: "What does the arc from F6 to F17 represent?",
    choices: ["A contact in the folded protein", "A new link in the backbone"],
    correct: 0,
    why: "F6 and F17 pack against each other in the folded core. The backbone still passes through residues 7 to 16.",
    discuss: "Can the crystal structure tell us which contact formed first?",
    response: "The crystal model describes a folded arrangement. A simulation proposes a sequence of events, and other trajectories may reach the same fold by different routes.",
    model: "1YRF", term: ["residue", "Residue"],
  },
  recognition: {
    objective: "Locate the peptide and the G protein on opposite sides of the membrane.",
    before: "How can a message reach the inside of a cell while its messenger stays outside?",
    watch: "At 00:08 follow the coral peptide into the receptor. At 00:16 look below the membrane for the G protein.",
    check: "Which component spans the membrane?",
    choices: ["GLP-1", "The GLP-1 receptor"],
    correct: 1,
    why: "The receptor’s helices cross the membrane. GLP-1 binds from outside, and the G protein couples to the receptor inside the cell.",
    discuss: "What information disappears if you crop the picture to the outer binding domain?",
    response: "The crop preserves one binding surface but loses the membrane-spanning bundle and the contact with the G protein. A single bound structure also leaves the timing of activation unresolved.",
    model: "6X18", term: ["alpha-helix", "Alpha helix"],
  },
  insulin: {
    objective: "Distinguish bonds within a chain from bonds between chains.",
    before: "What keeps the two chains of mature insulin together?",
    watch: "Pause at 00:08. Trace each gold bridge from one end to the other and record the chain letters at its ends.",
    check: "Which pattern accounts for all three bridges?",
    choices: ["Two A–B and one A–A", "Three A–B"],
    correct: 0,
    why: "Two disulfide bonds join A to B. The third connects two cysteines on chain A.",
    discuss: "What changes when you move from the flat diagram to a crystal model?",
    response: "The bridge endpoints stay the same. The model adds the spatial arrangement of the folded chains. Choose a single A and B pair when comparing copies in the crystal.",
    model: "1ZNJ", term: ["disulfide-bridge", "Disulfide bridge"],
  },
  defense: {
    objective: "Separate evidence for peptide shape from evidence for cell movement.",
    before: "What could a drawing of one peptide tell you about the movement of a whole cell?",
    watch: "At 00:08 locate the lipid heads. At 00:16 notice the change of scale and identify the object that moves.",
    check: "What does the LL-37 NMR ensemble show?",
    choices: ["Successive frames of cell migration", "Shapes consistent with the measurements"],
    correct: 1,
    why: "The ensemble describes LL-37 in a micelle environment. The ordering of the models gives no time course.",
    discuss: "Which observation would support a claim about directional movement?",
    response: "Look for a cell moving toward a stronger signal in a migration experiment. The peptide structure alone cannot establish how a neutrophil moves.",
    model: "2K6O", term: ["alpha-helix", "Alpha helix"],
  },
  clock: {
    objective: "Explain why sampling time affects the interpretation of a hormone measurement.",
    before: "Could a night with a large pulse and a quiet night give the same reading at one instant?",
    watch: "At 00:08 compare the blue sleep markers with the silver peaks. At 00:16 choose a sample that misses the peak.",
    check: "What can a single low sample establish?",
    choices: ["The concentration was low at that instant", "There was no pulse that night"],
    correct: 0,
    why: "A low reading can fall between pulses. Repeated measurements reveal changes that a single sample misses.",
    discuss: "Which parts of the illustration could you check against the original sleep study?",
    response: "Compare the shift in peak timing when sleep was delayed. The film’s curves are illustrative, so their exact heights cannot be read as participant measurements.",
    model: "3HHR", term: ["polypeptide", "Polypeptide"],
  },
};

function lesson(study: ScientificFilm["study"]) {
  const film = collection.find(f => f.study === study);
  const guide = guides[study];
  const model = film?.structures.find(m => m.id === guide.model);
  if (!film || !model) throw new Error("Missing classroom evidence for " + study);
  return { film, guide, model };
}

export const pathways = [
  {
    id: "architecture", title: "The Architecture of Life",
    question: "How does a line of instructions become a folded object?",
    synthesis: "Trace the message from a codon to a residue. Then explain how folding brings distant positions together while preserving their order.",
    lessons: [lesson("translation"), lesson("folding")],
  },
  {
    id: "language", title: "The Language of Cells",
    question: "Where does a messenger end and its receptor begin?",
    synthesis: "Compare the bonds holding insulin together with the surface where GLP-1 meets its receptor. Distinguish the shape of a messenger from the interactions that transmit a signal.",
    lessons: [lesson("recognition"), lesson("insulin")],
  },
  {
    id: "rhythm", title: "The Rhythm of Survival",
    question: "When does a series of images become evidence of change?",
    synthesis: "Ask which images have a time stamp. The order of NMR models is arbitrary, while the order of blood samples is essential for identifying a pulse.",
    lessons: [lesson("defense"), lesson("clock")],
  },
  {
    id: "signals", title: "Two Messages, One Relay",
    question: "Where do the GLP-1 and vasopressin stories overlap, and where does the evidence end?",
    synthesis: "Both structures place a peptide outside and Gs inside. Compare 6X18 with 7KH0. Only Film 007 follows the signal to water transport. A shared G protein alone cannot establish a shared cellular response.",
    lessons: [
      { ...lesson("recognition"), anchor: "signals-003", guide: {
        ...guides.recognition,
        objective: "Use the GLP-1 receptor complex as a reference for comparing the two films.",
        watch: "At 00:16 sketch three features. Mark the peptide, the receptor bundle and Gs. Keep the same orientation for Film 007.",
        check: "Which partner sits on the cytoplasmic face of this complex?",
        choices: ["Gs", "GLP-1"] as [string, string], correct: 0 as const,
        why: "Gs contacts the intracellular face of the receptor. GLP-1 occupies the outer binding site.",
      } },
      lesson("conversation"),
    ],
  },
  {
    id: "loops", title: "A Loop and a Tail",
    question: "How far can a sequence comparison take us toward explaining receptor preference?",
    synthesis: "Position 3 changes inside the loop and position 8 changes on the tail. Both structures capture binding, but the receptor changes too. Draw a two-by-two table of hormones and receptors and mark which two combinations the films show.",
    lessons: [
      { ...lesson("conversation"), anchor: "loops-007", guide: {
        ...guides.conversation,
        objective: "Track vasopressin from a free peptide symbol to a bound receptor complex.",
        before: "Which part of the copper symbol forms a closed loop?",
        watch: "Pause at 00:10. Sketch the peptide above V2 and mark which side of the membrane contains Gs.",
        discuss: "Does seeing the peptide at V2 tell you whether it can bind a different receptor?",
        response: "This structure establishes one bound arrangement. It gives no direct comparison with another receptor.",
      } },
      lesson("letters"),
    ],
  },
  {
    id: "relay", title: "Between Two Frames",
    question: "What happens between recognition at V2 and the water response in Film 007?",
    synthesis: "Insert the three shots of Film 009 between recognition and response in Film 007. Label Gs, cyclase, cyclic AMP and PKA. Circle the step that can amplify the message. Leave a gap for the events that bring aquaporin-2 to the surface.",
    lessons: [
      { ...lesson("conversation"), anchor: "relay-007", guide: {
        ...guides.conversation,
        objective: "Find the missing steps between the two sides of the kidney cell.",
        before: "Where is vasopressin when the cell responds?",
        watch: "Pause at 00:10 and locate Gs. At 00:20 mark the new surface and name the channel.",
        check: "Which partner connects the receptor to the next film?",
        choices: ["Gs", "Aquaporin-2"] as [string, string], correct: 0 as const,
        why: "Gs contacts the receptor. Aquaporin-2 carries water at the other surface.",
        discuss: "Which messenger appears in the last caption without a scene showing how the cell makes it?",
        response: "Cyclic AMP. The cut skips its production by adenylyl cyclase.",
      } },
      lesson("relay"),
    ],
  },
  {
    id: "silence", title: "Signal & Silence",
    question: "What sets the lifetime of a chemical message?",
    synthesis: "Draw the cut between films. Hold production at 3 and compare clearance settings of 1 and 2. Which curve peaks lower? Which loses a larger fraction after the cut? Mark the part of the comparison that a crystal alone cannot establish.",
    lessons: [
      { ...lesson("relay"), anchor: "silence-009", guide: {
        ...guides.relay,
        objective: "Identify what enters the pool of cyclic AMP and predict what happens when production stops.",
        watch: "At 00:12 find the source of the amber circles. Predict the shape of the curve if the source stays on while clearance doubles.",
        discuss: "Why does faster clearance lower the peak even before the cut?",
        response: "Production and loss occur together. At the same amount, a larger clearance setting removes more messenger per unit time. After the cut the larger setting also removes a greater fraction.",
      } },
      lesson("silence"),
    ],
  },
  {
    id: "trilogy", title: "The Signal Trilogy",
    question: "Can one local signal fade while another persists?",
    synthesis: "Mark the source in 009, the loss of cyclic AMP in 010 and the site of G protein activation in 011. The first two films track a messenger. The third changes both location and measurement. A falling local concentration cannot rule out signaling elsewhere.",
    lessons: [
      { ...lesson("relay"), anchor: "trilogy-009", guide: {
        ...guides.relay,
        before: "What does each amber circle represent in the opening film?",
        discuss: "Which measurement would reveal whether a local supply of cyclic AMP is growing?",
        response: "Follow cyclic AMP concentration in the same region over time. A rise reflects net accumulation there.",
      } },
      { ...lesson("silence"), anchor: "trilogy-010", guide: {
        ...guides.silence,
        before: "If the amber circles disappear, what can we infer about the receptor?",
        discuss: "What is missing from the single pool model when the third film begins?",
        response: "The model has no spatial information. A local measurement is needed to distinguish activity at the surface from activity at endosomes.",
      } },
      lesson("fade"),
    ],
  },
  {
    id: "editing", title: "The Editing Room",
    question: "Which part of a scientific film could you change without changing the evidence?",
    synthesis: "Draw three frames. Label a binding partner in each experimental portrait. In the middle, sketch one possible transition and mark it as an inference. Change the tempo and explain whether your evidence changed.",
    lessons: [
      { ...lesson("fade"), anchor: "editing-011", guide: {
        ...guides.fade,
        before: "What would you expect the light to mean if it appeared before the vesicle moved?",
        watch: "At 00:16 mark the position of the first amber pulse. Describe what the cut suggests happened just before it.",
        discuss: "Does the light prove the vesicle caused the signal?",
        response: "No. A measurement can locate activity. The cut suggests a causal connection that requires separate evidence.",
      } },
      lesson("frame"),
    ],
  },
  {
    id: "intervals", title: "Between Measurements",
    question: "How can two different edits agree with the same observations?",
    synthesis: "Sketch two curves through the same sample points from 005. Then reverse the amber light in 012. Underline what stayed fixed in each case. To distinguish the alternatives, suggest a new sample time or a measurement of partner recruitment.",
    lessons: [
      { ...lesson("clock"), anchor: "intervals-005", guide: {
        ...guides.clock,
        objective: "Distinguish the sampling schedule from the curve an illustrator draws between samples.",
        before: "Could the highest concentration occur between two blood draws?",
        watch: "Open the Evidence Lens. Choose Illustrated and shift the peak. Record which dots move, then select Show only what we know.",
        check: "Which detail comes from the sleep study?",
        choices: ["Half-hour sampling", "The height of the diagram’s peak"] as [string, string], correct: 0 as const,
        why: "The half-hour interval comes from the study. The diagram uses invented values.",
        discuss: "Where would an extra measurement be most informative?",
        response: "Choose a time when the proposed curves disagree most. The growth hormone receptor structure alone gives no sampling times.",
      } },
      { ...lesson("frame"), anchor: "intervals-012", guide: {
        ...guides.frame,
        objective: "Test whether a change in playback direction changes the information in a molecular model.",
        watch: "Choose Illustrated, play the edit and reverse it. Switch to Observed. Name one partner that stayed fixed and one implication that changed.",
        discuss: "How is the gap different from the gap between samples in 005?",
        response: "The blood samples have a known order. The two receptor preparations are separate experiments with no shared timeline.",
      } },
    ],
  },
  {
    id: "steps", title: "Between measurements",
    question: "When does a regular sampling interval hide a pattern?",
    synthesis: "Draw two walks that agree every second step. Circle the extra observation that tells them apart. Try the same idea with a hormone pulse.",
    lessons: [
      { ...lesson("clock"), anchor: "steps-005", guide: {
        ...guides.clock,
        objective: "Identify a pulse that could fall between blood samples.",
        watch: "Compare two curves that agree at the sampling times. Point to where they differ most.",
        discuss: "Where would you add one sample to test the proposed peak?",
        response: "Sample where the curves are farthest apart. The original readings fit both curves.",
      } },
      lesson("motor"),
    ],
  },
  {
    id: "motors", title: "A step and a turn",
    question: "How do you make motion visible at the scale of a protein?",
    synthesis: "Draw a straight ruler for kinesin and a circular one for F₁. Mark the fluorescent probe on each. Explain why nanometers answer one question and degrees answer the other.",
    lessons: [
      { ...lesson("motor"), anchor: "motors-013", guide: {
        ...guides.motor,
        objective: "Distinguish the fluorescent marker from the motor it reports on.",
        watch: "Follow head A through two steps. Sketch the position of its dye after each landing.",
        discuss: "What information would you lose by labeling the midpoint instead?",
        response: "The midpoint moves each time. Tracking it alone would hide the alternating motion of the two heads.",
      } },
      lesson("rotor"),
    ],
  },
  {
    id: "motion", title: "Walk, turn, pull",
    question: "What does each instrument let us see?",
    synthesis: "Make three columns for dye, filament and trapped bead. Match each to its motor and its measurement. Which motor can exert force while its marker barely moves?",
    lessons: [
      { ...lesson("motor"), anchor: "motion-013", guide: {
        ...guides.motor,
        objective: "Choose a reference point for a linear step.",
        before: "Does a head move as far as the midpoint?",
        watch: "Advance once. Switch from head A to motor center and compare the distances.",
        discuss: "Why would a dye on the midpoint miss the alternating steps?",
        response: "The midpoint advances on each turn. Only the labeled head alternates a long jump with a pause.",
      } },
      { ...lesson("rotor"), anchor: "motion-014", guide: {
        ...guides.rotor,
        objective: "Choose an angle to describe a rotary motor.",
        before: "How far has a clock hand traveled when it returns to twelve?",
        watch: "Choose the 1997 experiment. Advance three times and compare the initial and final orientations.",
        discuss: "What would you miss with only the first and last pictures?",
        response: "A full turn and no motion share an endpoint. Intermediate frames reveal direction and rotation.",
      } },
      lesson("force"),
    ],
  },
];
