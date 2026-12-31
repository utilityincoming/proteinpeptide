export const layers = [
  {
    name: "Observed",
    note: "Two experiments place vasopressin at V2. One model includes Gs, the other β-arrestin 1. These are schematic portraits of the models.",
    question: "What is present in each preparation?",
    sources: [
      ["PDB 7KH0", "https://www.rcsb.org/structure/7KH0"],
      ["PDB 7R0C", "https://www.rcsb.org/structure/7R0C"],
    ],
  },
  {
    name: "Inferred",
    note: "The dotted line suggests that a receptor might engage these partners in succession. The models cannot establish that order. A 2023 study measured G protein activation at endosomes. A 2025 study found sustained signaling without arrestin-mediated uptake in its system.",
    question: "Would a long signal alone tell you where the receptor went?",
    sources: [
      ["Endosomal activity · 2023", "https://pubmed.ncbi.nlm.nih.gov/37855711/"],
      ["Sustained signaling · 2025", "https://pubmed.ncbi.nlm.nih.gov/40136046/"],
    ],
  },
  {
    name: "Illustrated",
    note: "The editor gives the proposed link a direction, a color and a tempo. Move the amber point. Both experimental models stay exactly the same.",
    question: "Which choices make the transition feel inevitable?",
    sources: [["Replay Film 011", "/cinema/after-the-fade#screen"]],
  },
] as const;

export const directorEssay = [
  "In our first shot of vasopressin, I gave the hormone a copper outline. I needed a viewer to recognize it after a cut from the pituitary to the kidney. By the time we reached the sixth film, I had carried that little loop farther than any one experiment could follow it.",
  "The most persuasive choice was the smallest. In After the Fade, I brought up an amber light just beneath an endosome. Move that light a second earlier and the receptor seems to be racing toward it. Move it later and the receptor seems to have switched it on.",
  "I wanted the last film to give that second back to the viewer. Run the scene backward. Leave the space between the structures empty for a moment. What would you need to measure before you could fill it?",
];
