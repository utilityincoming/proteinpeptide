import { volumeOf, type ScientificFilm } from "./cinema";
import { commentaryFor } from "./cinema-commentary";
import { absoluteUrl } from "./site";

export const plates = {
  photon: ["The bond that holds the light", "Lysine 296 belongs to the opsin polypeptide.", "A Schiff base joins its side chain to retinal.", "Bovine rhodopsin · Compare PDB 1F88 and 3PXO"],
  wave: ["A bend in the bundle", "The two tracks represent a constrained bundle.", "Open circles mark an illustrative minority of inactive motors.", "Compare sea urchin studies (1971, 2018) with algal PDB 7KZM"],
  force: ["A pull without travel", "Two traps hold a suspended actin filament nearly fixed.", "The arrows represent opposing forces. Their length is illustrative.", "Isometric view · Finer et al. (1994) · Compare PDB 5H53"],
  rotor: ["A third of a turn", "Gold marks the shaft inside the catalytic head.", "Three sites change shape in sequence as the shaft turns.", "Schematic view from the membrane · Compare PDB 6OQR"],
  motor: ["One walk, two rulers", "One head advances two repeats, then waits a turn.", "The midpoint travels one repeat on each turn.", "Idealized positions · Compare Yildiz et al. (2004) and PDB 3J8Y"],
  frame: ["The space between experiments", "The two portraits represent separate experimental models of V2.", "The dotted connection is a hypothesis. Amber marks the editor’s timing.", "Compare PDB 7KH0 and 7R0C · No elapsed time is implied"],
  fade: ["Which side faces the hormone?", "The copper loop faces the vesicle interior. The receptor spans the rim.", "The violet partner faces the cytoplasm. The drawing omits transport steps.", "Compare the V2 receptor interfaces in PDB 7KH0 and 7R0C"],
  silence: ["Opening the ring", "PDE4D hydrolyzes cyclic AMP to 5′-AMP. A gap marks the opened ring.", "The silver arc represents the product. The outlines are schematic.", "Compare the product in the active site of PDB 1PTW"],
  relay: ["One enzyme, many messengers", "Adenylyl cyclase converts ATP to cyclic AMP and pyrophosphate.", "Amber marks repeated production. The drawing assigns no rate or yield.", "Compare Gαs and the catalytic domains in PDB 1AZS"],
  letters: ["Two letters apart", "The filled circles mark positions 3 and 8. Gold connects cysteines 1 and 6.", "Both chains end in amidated glycine. The arcs show bonds, not distances.", "Oxytocin and arginine vasopressin · Compare PDB 7RYC and 7KH0"],
  conversation: ["Two faces of a receptor", "Vasopressin binds the V2 receptor on the blood side of a kidney cell.", "The receptor couples to Gs inside. The copper loop represents the peptide.", "Compare PDB 7KH0 · Human vasopressin receptor complex"],
  translation: ["Reading a triplet", "Three bases of a messenger RNA codon face three bases of a tRNA anticodon.", "The strands run in opposite directions. The letters show an illustrative pairing.", "Compare the decoding center in PDB 1IBM"],
  folding: ["Contacts in the villin headpiece", "Each dot marks one position in HP35. The arcs connect phenylalanines", "that touch in the folded core. Arc height carries no distance information.", "PDB 1YRF · HP35 numbering"],
  recognition: ["Across the membrane", "The coral GLP-1 peptide reaches into the violet receptor bundle.", "The receptor couples to a G protein on the inner side of the membrane.", "Compare PDB 3IOL and 6X18"],
  defense: ["LL-37 at a lipid surface", "The red helix represents LL-37. Ivory beads mark the lipid head groups.", "The drawing leaves open how the peptide affects the membrane.", "Compare LL-37 in a micelle · PDB 2K6O"],
  clock: ["Sleep and growth hormone", "Blue marks the onset of deep sleep. Silver traces growth hormone over time.", "On the second night both shift later. These curves illustrate the pattern.", "After Takahashi, Kipnis and Daughaday (1968) · doi.org/10.1172/JCI105893"],
  insulin: ["Insulin’s three disulfide bonds", "Count the residues in chain A (green, 21) and chain B (ivory, 30).", "Two gold bridges connect the chains. The third joins two sites on chain A.", "Compare a single insulin molecule in PDB 1ZNJ"],
} satisfies Record<ScientificFilm["study"], [string, string, string, string]>;

export function timestamp(seconds: number) {
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, "0")).join(":");
}

export function archiveEntry(f: ScientificFilm) {
  const video = f.video;
  const base = "/cinema-archives/" + f.slug + "-";
  const url = absoluteUrl("/cinema/" + f.slug);
  const citation = "ProteinPeptide (" + f.published.slice(0, 4) + "). " + f.title +
    ". Molecular Cinema, Volume " + volumeOf(f) + ", Film " + f.number + " [screening notes]. " + url;
  const cues = video.provider === "original"
    ? f.annotations.map(({ seconds, text }, i) => ({
        label: timestamp(seconds), text, narration: video.narration[i],
      }))
    : commentaryFor(f).moments.map(({ at, direction, note }, i) => ({
        label: f.study === "folding" ? ["Opening", "Middle", "Final third"][i] : timestamp(at),
        text: direction + " " + note, narration: "",
      }));
  const references = [
    ...f.sources,
    ...f.structures.filter(({ id }) => !f.sources.some(source => source.url.endsWith("/" + id))).map(({ id, topic }) => ({ title: "RCSB PDB " + id + " · " + topic, url: "https://www.rcsb.org/structure/" + id })),
  ];
  return {
    url, citation, references, cues, base,
    label: video.provider === "original" ? "Descriptive transcript" : "Viewing guide",
    plate: plates[f.study],
  };
}
