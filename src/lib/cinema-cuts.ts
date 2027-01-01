import type { ScientificFilm } from "./cinema";
import { layers } from "./cinema-lens";

type Study = ScientificFilm["study"];
type Cut = {
  question: string;
  subject: string;
  models: string[];
  observed: string;
  inferred: string;
  illustrated: string;
  sources?: string[];
};

const cuts: Record<Exclude<Study, "frame">, Cut> = {
  photon: {
    question: "Which bond changes when light arrives?",
    subject: "Retinal attached to the side chain of lysine 296",
    models: ["1F88","3PXO"], sources: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC4050118/"],
    observed: "Two separately prepared structures show a bent 11-cis chromophore and an all-trans chromophore. Both show the lysine tether.",
    inferred: "Light changes the geometry around the C11=C12 double bond in retinal. The polypeptide backbone stays connected as the receptor responds.",
    illustrated: "Scrub between the shapes. The flat hinge and the time it takes to open are drawing choices. This is neither a measured path nor a simulation.",
  },
  wave: {
    question: "Did the microscope record a traveling wave?",
    subject: "Sliding tracks and a reconstructed bend",
    models: ["7KZM"], sources: ["https://pubmed.ncbi.nlm.nih.gov/5289252/", "https://pubmed.ncbi.nlm.nih.gov/29700238/"],
    observed: "In 1971 researchers watched groups of doublets slide in disrupted flagella. In 2018 a different team mapped motor conformations in frozen sea urchin flagella.",
    inferred: "Constraints can convert sliding into bending. Lin and Nicastro proposed that inhibiting a minority of motors on alternating sides creates the force imbalance.",
    illustrated: "Move the slider to carry a bend down the tracks. The smooth path, open circles and pace are editorial choices. No single tomogram records this sequence.",
  },
  force: {
    question: "Can a stationary filament be under tension?",
    subject: "Suspended actin in an isometric measurement",
    models: ["5H53"], sources: ["https://pubmed.ncbi.nlm.nih.gov/8139653/", "https://pubmed.ncbi.nlm.nih.gov/7787094/"],
    observed: "Finer and colleagues measured brief forces averaging 3–4 pN under isometric conditions. The beads here represent a filament held nearly fixed.",
    inferred: "The bound head helps explain where the pull originates. The rigor model shows a contact. The trap provided the force measurement.",
    illustrated: "Scrub to reveal the opposing arrows. Their length and timing are drawing choices. The filament stays in place throughout the edit.",
  },
  rotor: {
    question: "What did the camera actually follow?",
    subject: "An actin filament attached to the central shaft",
    models: ["6OQR"], sources: ["https://pubmed.ncbi.nlm.nih.gov/9069291/", "https://pubmed.ncbi.nlm.nih.gov/9657145/"],
    observed: "The camera followed a fluorescent filament on an isolated motor consuming ATP. A later experiment resolved steps of 120°. The dots mark three orientations schematically.",
    inferred: "The filament reports the rotation of the shaft to which it was attached. The surrounding crown and shaft here represent that mechanical link.",
    illustrated: "Scrub the sweep of the filament. The arc and its timing come from the animator. Reversing the edit cannot turn the isolated preparation into a proton-driven synthesis experiment.",
  },
  motor: {
    question: "Which point did the experiment follow?",
    subject: "A fluorescent label on one kinesin head",
    models: ["3J8Y"], sources: ["https://pubmed.ncbi.nlm.nih.gov/14684828/"],
    observed: "The study reports jumps of 17.3 ± 3.3 nm for one labeled head. The motor center advances about 8.3 nm per step. The structure shows where a motor domain meets tubulin.",
    inferred: "Waiting times support alternating turns. In the ideal geometry a head advances two repeats (16.6 nm), then stays put while its partner passes.",
    illustrated: "Move the spotlight between the head and the midpoint. The editor chooses where you look. The predicted distances stay the same.",
  },
  translation: {
    question: "Where do the dancers leave the evidence behind?",
    subject: "Three bases face three partners",
    models: ["1IBM"],
    observed: "The small ribosomal subunit in 1IBM holds a messenger RNA fragment opposite an anticodon stem-loop. Only part of the tRNA is present.",
    inferred: "The paired bases help explain how the ribosome reads a triplet. Their positions alone cannot tell us which contact formed first.",
    illustrated: "The amber cue picks out one pair at a time, like a director calling dancers onto a field. Reverse the cue. The pairing stays intact.",
  },
  folding: {
    question: "Can a fold tell us how it formed?",
    subject: "Phenylalanines 6, 10 and 17",
    models: ["1YRF"],
    observed: "The crystal model of the HP35 variant places three phenylalanines in its folded core. The labels count from the start of the 35-residue fragment.",
    inferred: "These contacts are candidates for stabilizing the fold. Their proximity cannot establish which pair met first.",
    illustrated: "The spotlight visits the three sites in a chosen order. Compare the reverse pass with the simulation in Film 002. A simulation is one modeled history.",
  },
  recognition: {
    question: "Does binding reveal the route of a signal?",
    subject: "GLP-1 and Gs on opposite faces",
    models: ["6X18"],
    observed: "The experimental complex places GLP-1 in its receptor and Gs against the intracellular face.",
    inferred: "The arrangement suggests how the receptor can couple events across the membrane. A single bound state leaves the sequence of changes open.",
    illustrated: "The amber sweep leads your eye across the receptor. The hormone stays outside. The sweep gives no travel time.",
  },
  defense: {
    question: "Are the members of an ensemble successive frames?",
    subject: "A family of bent helices",
    models: ["2K6O"],
    observed: "Solution NMR measurements constrain a family of LL-37 models in a micelle environment. The deposited models have no time order.",
    inferred: "A shared bend is compatible with the measurements. The spread between models alone cannot quantify flexibility.",
    illustrated: "Three simplified outlines stand in for the ensemble. Highlighting them in succession creates an impression of motion. Try the opposite order.",
  },
  clock: {
    question: "What happened between blood samples?",
    subject: "An imagined pulse between samples",
    models: [],
    sources: ["https://www.jci.org/articles/view/105893"],
    observed: "In the 1968 study, researchers sampled blood every half hour. In seven of eight participants a large growth hormone peak accompanied the onset of deep sleep.",
    inferred: "The shift in the peak with later sleep supports a link to sleep timing. Many curves could fit between consecutive samples.",
    illustrated: "The dots are invented examples. Move the peak between two dots while their heights stay fixed. Neither the curve nor its height reproduces a participant’s data.",
  },
  insulin: {
    question: "Who arrived first?",
    subject: "Four bound insulin molecules",
    models: ["6PXV"],
    observed: "The receptor preparation in 6PXV includes four bound insulin molecules. The reconstruction focuses on the extracellular region.",
    inferred: "The model supports simultaneous occupancy in this preparation. It cannot rank arrival times or establish how often all sites are occupied in cells.",
    illustrated: "The light visits four sites in order. Reverse the edit and the apparent first arrival changes. The four sites remain.",
  },
  conversation: {
    question: "How much fits inside a cut?",
    subject: "From V2 to a water channel",
    models: ["7KH0", "4NEF"],
    sources: ["https://www.ncbi.nlm.nih.gov/books/NBK526069/"],
    observed: "One experiment resolves vasopressin with V2 and Gs. A separate crystal structure resolves aquaporin-2.",
    inferred: "Physiology connects V2 signaling to changes in water permeability. The two structures leave out the machinery that brings channels to the cell surface.",
    illustrated: "The moving light links two views. It compresses intervening steps and the change of membrane face. No molecule travels along this line.",
  },
  letters: {
    question: "Can two letters explain preference?",
    subject: "Oxytocin and arginine vasopressin",
    models: ["7RYC", "7KH0"],
    sources: ["https://pmc.ncbi.nlm.nih.gov/articles/PMC9916674/"],
    observed: "The nine-residue sequences differ at positions 3 and 8. The two complexes also differ in receptor and G protein.",
    inferred: "Each substitution is a candidate for changing recognition. Assigning an effect to one position calls for a controlled comparison.",
    illustrated: "The editor can linger on either substitution. A longer look makes a change conspicuous without measuring its contribution to affinity.",
  },
  relay: {
    question: "How many messengers make a burst?",
    subject: "Cyclase and the regulatory fragment",
    models: ["1AZS", "1RGS"],
    sources: ["https://www.ncbi.nlm.nih.gov/books/NBK10794/"],
    observed: "1AZS captures Gαs with cyclase domains. 1RGS shows two cyclic AMP molecules bound to a regulatory fragment of protein kinase A.",
    inferred: "Repeated production by cyclase can amplify the signal. Occupancy of the two sites cannot establish total output.",
    illustrated: "The amber dots travel in a tidy wave. Change the tempo to see how easily a drawing can suggest a rate the structures never measured.",
  },
  silence: {
    question: "Can a product tell us how fast a signal fades?",
    subject: "AMP bound to PDE4D",
    models: ["1PTW"],
    sources: ["https://pubmed.ncbi.nlm.nih.gov/14609333/"],
    observed: "The catalytic domain in 1PTW holds AMP beside two metal ions. This structure captures the product.",
    inferred: "The arrangement supports a proposed mechanism for opening the cyclic phosphate linkage. It supplies no cellular clearance rate.",
    illustrated: "A ring opens beside the fixed product drawing. Reverse the edit to close the ring. This changes the illustration alone.",
  },
  fade: {
    question: "Does a persistent signal have an address?",
    subject: "Activity at an endosome",
    models: ["7R0C"],
    sources: ["https://pubmed.ncbi.nlm.nih.gov/37855711/", "https://pubmed.ncbi.nlm.nih.gov/40136046/"],
    observed: "The 2023 study measured G protein activation at endosomes. In a 2025 study, signaling could persist without arrestin-mediated receptor uptake.",
    inferred: "Endosomes can support signaling. The duration of a response alone cannot identify its location or establish that uptake was necessary.",
    illustrated: "The amber pulse is a cue for local activity. Moving the cue earlier or later changes the implied timing of activation.",
  },
};

export type LensCard = {
  number: string; title: string; slug: string; study: Study;
  question: string; subject: string;
  views: readonly { name: string; note: string; question?: string; sources: readonly (readonly [string, string])[] }[];
};

export function lensFor(f: ScientificFilm): LensCard {
  const { number, title, slug, study } = f;
  const film = { number, title, slug, study };
  if (study === "frame") return { ...film, question: "What fills the gap?", subject: "Two preparations of V2", views: layers };
  const cut = cuts[study];
  const refs: [string, string][] = cut.models.map(id => {
    if (!f.structures.some(model => model.id === id)) throw new Error("Missing lens model " + id);
    return ["PDB " + id, "https://www.rcsb.org/structure/" + id];
  });
  for (const url of cut.sources ?? []) {
    const source = f.sources.find(s => s.url === url);
    if (!source && url !== f.archive.url) throw new Error("Missing lens source " + url);
    refs.push([source?.title ?? f.archive.label, url]);
  }
  return { ...film, question: cut.question, subject: cut.subject, views: [
    { name: "Observed", note: cut.observed, sources: refs },
    { name: "Inferred", note: cut.inferred, sources: refs },
    { name: "Illustrated", note: cut.illustrated, sources: [["Screen Film " + number, "/cinema/" + slug + "#screen"]] },
  ] };
}
