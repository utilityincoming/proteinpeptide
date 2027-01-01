import { movements } from "./cinema-volume-two";
import type { ScientificFilm } from "./cinema";

type Cue = {
  title: string;
  direction: string;
  note: string;
  pdb: string;
  point?: [number, number];
  source?: string;
};

// The Stanford times follow the existing viewing notes. The simulation uses
// relative positions so the commentary doesn't assume a runtime or folding rate.
const cues: Record<ScientificFilm["study"], Cue[]> = {
  photon: [
    { title: "The Light", direction: "Count the frames in the beam.",
      note: "Each mark recalls one film. I wanted the projector to look like a source of molecules.", pdb: "1F88", source: "https://www.rcsb.org/structure/1F88" },
    { title: "The Field", direction: "Watch for the line forming in the crowd.",
      note: "These dots recall Stanford’s dancers. They stand in for residues, with no claim about the sequence the dancers performed.", pdb: "1F88", source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4050118/" },
    { title: "The Bond", direction: "Find the link from carbon to nitrogen.",
      note: "The peptide backbone is our oldest recurring character. The bond that holds retinal will be different.", pdb: "1F88", source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4050118/" },
    { title: "The Fold", direction: "Count the membrane crossings.",
      note: "The flat diagram separates the seven helices so that you can find number seven. In the structure they pack together.", pdb: "1F88", source: "https://www.rcsb.org/structure/1F88" },
    { title: "The Photon", direction: "Watch the bend in retinal.",
      note: "The side chain remains tethered. I drew the kink opening in a plane to isolate the change around one double bond.", pdb: "3PXO", source: "https://www.rcsb.org/structure/3PXO" },
    { title: "The Signal", direction: "Watch the spaces between the dots.",
      note: "The surprising response to light is a reduction in transmitter release. I let the picture grow quieter.", pdb: "3PXO", source: "https://www.ncbi.nlm.nih.gov/books/NBK10806/" },
    { title: "The Eye", direction: "Look for the reflected rectangle.",
      note: "The eye hands information to neural circuits. The reflected screen is a visual cue to the viewer’s location.", pdb: "3PXO", source: "https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work" },
    { title: "The Audience", direction: "Read the first line again.",
      note: "Vision depends on many cells. We followed one molecular event to give the whole collection a point of view.", pdb: "3PXO", source: "https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work" },
    { title: "The Last Frame", direction: "Wait for the light to leave.",
      note: "When the image disappears, the viewer remains. The credits lead back to the field.", pdb: "3PXO", source: "https://www.nei.nih.gov/eye-health-information/healthy-vision/how-eyes-work" },
  ],
  wave: [
    { title: "The Slide", direction: "Keep your eye on the vertical line.",
      note: "I borrowed the bright edges of dark-field microscopy and added a registration mark. A disrupted preparation lets you see sliding that the intact bundle constrains.", pdb: "7KZM", source: "https://pubmed.ncbi.nlm.nih.gov/5289252/" },
    { title: "The Bend", direction: "Look between the two tracks.",
      note: "I drew a ladder to make the constraint visible. The algal model gives a much closer view of the point where a dynein arm attaches.", pdb: "7KZM", source: "https://www.rcsb.org/structure/7KZM" },
    { title: "The Beat", direction: "Follow an open circle as a bend passes.",
      note: "Most motors stay bright. I used a few open circles for the inactive group. The researchers compared frozen shapes. I chose the rhythm between them.", pdb: "7KZM", source: "https://pubmed.ncbi.nlm.nih.gov/29700238/" },
  ],
  force: [
    { title: "The Catch", direction: "Keep an eye on the dark pin in the ivory head.",
      note: "The pin helps you see the lever change angle. I drew it for the film. The rigor structure gave us a view of the contact with actin.", pdb: "5H53", source: "https://www.rcsb.org/structure/5H53" },
    { title: "The Balance", direction: "Compare the bead with the dashed line.",
      note: "The cut changes the experimental condition. In the second view I drew opposing arrows because a stationary bead gives the eye almost nothing to follow.", pdb: "5H53", source: "https://pubmed.ncbi.nlm.nih.gov/8139653/" },
    { title: "The Chorus", direction: "Follow the crimson ends toward the middle.",
      note: "The repeated pattern is a sarcomere. The ends approach as overlap increases. Individual heads in muscle bind and release at different times.", pdb: "5H53", source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC4415482/" },
  ],
  rotor: [
    { title: "The Current", direction: "Find the gold ring in the silver membrane.",
      note: "The membrane separates two reservoirs. The gold marks suggest the direction of proton flow. Counting them would tell you how I timed the scene.", pdb: "6OQR", source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3538427/" },
    { title: "The Crown", direction: "Watch the outer rim as the shaft turns.",
      note: "I kept the crown still so you could read the angle. The gold flashes mark a sequence of changes that a single structure cannot show.", pdb: "6OQR", source: "https://www.rcsb.org/structure/6OQR" },
    { title: "The Witness", direction: "Look for the long, bright arm.",
      note: "The researchers added that arm. We have crossed from synthesis into an experiment powered by ATP hydrolysis. That is why the direction changes.", pdb: "6OQR", source: "https://pubmed.ncbi.nlm.nih.gov/9069291/" },
  ],
  motor: [
    { title: "The Railway", direction: "Follow a single row toward the horizon.",
      note: "I gave the track a vanishing point so that the nearest pair of tubulin subunits could serve as a ruler.", pdb: "3J8Y", source: "https://www.rcsb.org/structure/3J8Y" },
    { title: "The Walker", direction: "Cover the copper head and count the blue jumps.",
      note: "The dye in the experiment gave one head a private history. I gave it a color. The arc between landings is my invention.", pdb: "3J8Y", source: "https://pubmed.ncbi.nlm.nih.gov/14684828/" },
    { title: "The Cargo", direction: "Look up the twisted stalk.",
      note: "We have been watching the feet of a courier. I saved the parcel for the last shot. The structural model stops at the motor and its track.", pdb: "3J8Y", source: "https://www.rcsb.org/structure/3J8Y" },
  ],
  frame: [
    { title: "The Illusion", direction: "Watch for the first instant of amber.",
      note: "I cut from a moving vesicle to an endosome. The eye supplies the journey between them. The study measured local activity. I chose when to switch on the light.", pdb: "7KH0", source: "https://pubmed.ncbi.nlm.nih.gov/37855711/" },
    { title: "The Interruption", direction: "Find the empty frame between the two portraits.",
      note: "Running the drawing backward breaks the illusion of a single take. I placed two experiments on one strip. The gap stands for the observations we would need to connect them in time.", pdb: "7R0C", source: "https://www.rcsb.org/structure/7R0C" },
    { title: "The Reconstruction", direction: "Separate the dotted line from the moving light.",
      note: "The line proposes a relationship. The light gives it a tempo. A later experiment found sustained signaling without arrestin-mediated uptake, so I left the line dotted.", pdb: "7KH0", source: "https://pubmed.ncbi.nlm.nih.gov/40136046/" },
  ],
  fade: [
    { title: "Hold the frame", direction: "Watch the last words of Film 010 disappear.",
      note: "I held the old title card to carry a question across the cut. Clearing cyclic AMP tells us about the messenger. What became of the receptor that helped start the signal?", pdb: "7KH0", source: "https://www.rcsb.org/structure/7KH0" },
    { title: "Inside out", direction: "Locate the copper loop on the inside of the circle.",
      note: "The outside face of the membrane now lines the vesicle. I let violet fade so that you can follow the receptor. The drawing leaves open how long arrestin stays bound.", pdb: "7R0C", source: "https://www.rcsb.org/structure/7R0C" },
    { title: "A different light", direction: "Look below the rim of the endosome.",
      note: "Amber stood for cyclic AMP in the previous films. Here it marks local G protein activity. We cut across time and change the measurement. Persistence can also occur without arrestin-mediated uptake.", pdb: "7KH0", source: "https://pubmed.ncbi.nlm.nih.gov/37855711/" },
  ],
  silence: [
    { title: "After the source", direction: "Watch the center go dark before the edges.",
      note: "I borrowed the amber of Film 009 and took away its source. The rings linger because stopping production leaves a pool of messenger to clear.", pdb: "1PTW", source: "https://www.ncbi.nlm.nih.gov/books/NBK10794/" },
    { title: "The missing instant", direction: "Look for the gap in the ring.",
      note: "We have the product in a crystal. I drew the opening to connect two chemical states. The silver arcs describe a change in connectivity, with no claim about the path of individual atoms.", pdb: "1PTW", source: "https://pubmed.ncbi.nlm.nih.gov/14609333/", point: [480,265] },
    { title: "Room tone", direction: "Follow one amber ring until it opens.",
      note: "I let the whole field fade together for the closing line. Optical measurements can separate local signals that disappear in a wide shot.", pdb: "1PTW", source: "https://pubmed.ncbi.nlm.nih.gov/32846156/" },
  ],
  relay: [
    { title: "The stationary messenger", direction: "Keep your eye on the copper loop above the membrane.",
      note: "I kept the color of vasopressin from Film 007. The loop stays on the far side while the lettering changes below. The next crystal picks up the story at the enzyme.", pdb: "1AZS", source: "https://www.rcsb.org/structure/7KH0", point: [480,210] },
    { title: "One becomes many", direction: "Watch the center of the burst.",
      note: "Each flash stands for a fresh round of catalysis. I arranged the paths like spokes to keep the source visible. Measuring amplification would require counting products over time.", pdb: "1AZS", source: "https://pubmed.ncbi.nlm.nih.gov/9417641/", point: [480,265] },
    { title: "A change of scale", direction: "Compare the two curved pockets.",
      note: "I cut from a field of messengers to a single regulatory fragment. The two sites come from the structure. Their mirrored outlines and simultaneous filling belong to the drawing.", pdb: "1RGS", source: "https://www.rcsb.org/structure/1RGS", point: [325,281] },
  ],
  letters: [
    { title: "Resemblance", direction: "Follow the gold bridge from cysteine 1 to cysteine 6.",
      note: "The same outline appears twice. It preserves the shared connections while leaving the three-dimensional folds open.", pdb: "7RYC", source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9916674/" },
    { title: "Divergence", direction: "Read down the highlighted columns.",
      note: "The arc keeps the bridge in view as the beads become rows of letters. The first change falls under that arc and the second beyond it.", pdb: "7KH0", source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC9916674/" },
    { title: "Recognition", direction: "Look below each receptor for a second change.",
      note: "The split screen pairs two experiments in a single instant. It leaves two combinations off screen. What happens if each hormone meets the other receptor?", pdb: "7RYC", source: "https://pubmed.ncbi.nlm.nih.gov/8713982/" },
  ],
  conversation: movements.map((m, i) => ({
    title: m.title, note: m.commentary, direction: m.question,
    pdb: i === 2 ? "4NEF" : "7KH0", source: m.source,
  })),
  translation: [
    { title: "Two kinds of carrier", direction: "Separate the instructions from the cargo.",
      note: "Berg gives us a cast before anyone starts moving. In the ribosome, the message runs between two subunits and transfer RNAs reach across the gap.", pdb: "4V51" },
    { title: "Read in threes", direction: "Pick out a triplet in the crowd.",
      note: "A group of dancers makes a codon easy to count. In the decoding center, the more interesting question is whether its bases pair with the approaching anticodon.", pdb: "1IBM" },
    { title: "The smoke cue", direction: "Look for the instant the formation shifts.",
      note: "Smoke gives GTP hydrolysis a visible cue. The comparison structure captures transfer RNAs partway through a shift. It cannot tell us the timing of the burst.", pdb: "4V7B", source: "https://pmc.ncbi.nlm.nih.gov/articles/PMC3312549/" },
  ],
  folding: [
    { title: "The ending comes first", direction: "Find the three helices in the opening bundle.",
      note: "The reference crystal gives us a destination. Keep its compact center in mind when the simulation begins.", pdb: "1YRF" },
    { title: "Follow a single stretch", direction: "Trace one color through the moving chain.",
      note: "A local coil can form before the helices pack together. The NMR comparison shows a related construct with an extra residue at the beginning.", pdb: "1VII" },
    { title: "Which way is it facing?", direction: "Compare the orientation of neighboring helices.",
      note: "Counting three helices tells only part of the story. Look at how they meet. This second crystal is an independent reference, separate from the simulated trajectory.", pdb: "1YRI" },
  ],
  recognition: [
    { title: "The outer grip", direction: "Find the upper end of the coral peptide.",
      note: "The first close-up crops out the cell interior. The isolated receptor domain in the crystal gives us a similarly limited view of recognition.", pdb: "3IOL", point: [435,85] },
    { title: "Below the surface", direction: "Follow the coral thread between the violet helices.",
      note: "The camera follows the peptide into a pocket. This is a change of viewpoint over an already bound complex. The speed of that move has no molecular meaning.", pdb: "6X18", point: [483,224] },
    { title: "A change of partners", direction: "Look at the green contact on the inner face.",
      note: "The cut across the membrane is the key to the scene. The hormone stays outside while a different protein, Gs, meets the receptor inside.", pdb: "6X18", point: [515,365] },
  ],
  defense: [
    { title: "The bend", direction: "Follow the turn in the crimson ribbon.",
      note: "We draw a single contour to make the bend legible. The NMR experiment permits a family of models, especially near the flexible tail.", pdb: "2K6O", point: [410,210] },
    { title: "An ivory shoreline", direction: "Compare the ribbon with the row of lipid heads.",
      note: "The flat edge lets us see two surfaces together. The NMR study used curved micelles. The crystal offers a different comparison between two copies of the peptide.", pdb: "5NNM", point: [462,326] },
    { title: "A cut between scales", direction: "Notice the increasing density of crimson dots.",
      note: "The dots now represent signal strength. The cell migration experiment addresses a different question from the structural study of the peptide.", pdb: "2K6O", point: [812,211], source: "https://pubmed.ncbi.nlm.nih.gov/16557028/" },
  ],
  clock: [
    { title: "Read the curve", direction: "Find the crest of the largest pulse.",
      note: "The silver line combines the effects of release and clearance. The receptor structure gives context for a signal that helps control release. It contains no timing data.", pdb: "7CZ5", point: [391,145], source: "https://pubmed.ncbi.nlm.nih.gov/1987784/" },
    { title: "Two nights, one axis", direction: "Compare the two blue markers for deep sleep.",
      note: "The lower marker moves later along the same time axis. The shift illustrates a finding in a small sleep study. The lines are invented for the comparison.", pdb: "7CZ5", point: [482,363], source: "https://www.jci.org/articles/view/105893" },
    { title: "Between samples", direction: "Find the valley between the peaks.",
      note: "One sample in this valley would miss both peaks. A concentration trace and a crystal of the hormone bound to its receptor answer different questions.", pdb: "3HHR", point: [536,381], source: "https://pubmed.ncbi.nlm.nih.gov/1987784/" },
  ],
  insulin: [
    { title: "Twelve days", direction: "Read the second date on the title card.",
      note: "The dates come from Toronto’s account of Leonard Thompson’s treatment. The modern insulin crystal is a comparison, distinct from the extracts used in 1922.", pdb: "1ZNJ", point: [654,238], source: "https://collections.library.utoronto.ca/explore/insulin/about/best" },
    { title: "The returning bridge", direction: "Trace the arch above the A chain.",
      note: "Two gold lines cross between chains. The third joins residues six and eleven within A. Flattening the chains makes the difference easy to see.", pdb: "1ZNJ", point: [338,118], source: "https://pubmed.ncbi.nlm.nih.gov/14744022/" },
    { title: "Count the messengers", direction: "Find the two-tone symbols around the T.",
      note: "The four symbols refer to four insulin molecules in this particular complex. Their positions do not establish which molecule arrived first.", pdb: "6PXV", point: [568,95] },
  ],
};

export function commentaryFor(film: ScientificFilm) {
  const relative = film.study === "folding";
  const moments = cues[film.study].map((cue, i) => {
    const model = film.structures.find(entry => entry.id === cue.pdb);
    const at = relative ? i / 3 : film.annotations[i]?.seconds;
    if (!model || at === undefined || (cue.source && !film.sources.some(s => s.url === cue.source))) {
      throw new Error("Missing commentary reference for " + film.slug + " / " + cue.title);
    }
    const evidence = film.study === "conversation" && i === 0
      ? "The receptor complex shows the destination of the peptide. It cannot show release from the pituitary."
      : model.evidence;
    return { ...cue, at, evidence };
  });
  return { relative, moments };
}

export type CommentaryTrack = ReturnType<typeof commentaryFor>;
