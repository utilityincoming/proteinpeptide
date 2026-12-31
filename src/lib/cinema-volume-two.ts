export const volumeTwo = {
  title: "The Invisible Conversation",
  film: {
    path: "/cinema/the-chemical-conversation",
    number: "007",
    title: "The Chemical Conversation",
    subtitle: "How a molecule becomes a message.",
    date: "2026-12-30",
  },
};

export const movements = [
  {
    title: "Release",
    caption: "A nerve ending in the posterior pituitary releases vasopressin. The bloodstream carries the peptide to distant organs.",
    commentary: "Follow the copper ring. I gave it a short tail to recall the shape of the peptide. The cut to the kidney compresses a journey through the circulation.",
    question: "Which part of the journey disappears at the cut?",
    drawing: "Copper peptide symbols leave a nerve ending and drift into the blood.",
    credit: "Endotext · The neurohypophysis",
    source: "https://www.ncbi.nlm.nih.gov/books/NBK279157/",
    evidence: "Neurons in the hypothalamus make vasopressin. Their axons carry it to nerve endings in the posterior pituitary for release into blood.",
  },
  {
    title: "Recognition",
    caption: "In the kidney, vasopressin binds the V2 receptor on the blood-facing side of a collecting duct cell. The receptor couples to Gs inside.",
    commentary: "The seven teal strokes stand for the receptor’s membrane-spanning helices. I held the viewpoint still so you can see which side of the membrane each partner occupies.",
    question: "Which component touches partners on both sides of the membrane?",
    drawing: "A copper peptide meets a teal receptor above the membrane. A G protein approaches from below.",
    credit: "PDB 7KH0 · Cryo-electron microscopy",
    source: "https://www.rcsb.org/structure/7KH0",
    evidence: "The structure shows human V2 receptor bound to vasopressin and a G protein complex. It captures one arrangement. The order and speed of the movements are editorial choices.",
  },
  {
    title: "Response",
    caption: "A rise in cyclic AMP helps move aquaporin-2 channels to the opposite surface. Water can now enter more readily from the tubule.",
    commentary: "The camera cuts to the other face of the cell. The tubule is now at the top. I kept the water pale blue so it stays distinct from the copper messenger.",
    question: "What crosses the membrane here, and what makes that passage possible?",
    drawing: "A channel reaches the tubule-facing membrane. Blue water symbols pass through its pore.",
    credit: "PDB 4NEF · X-ray crystallography",
    source: "https://www.rcsb.org/structure/4NEF",
    evidence: "This crystal model shows human aquaporin-2. It helps explain the water pathway. The film omits the vesicles that deliver channels and the rest of the route back to blood.",
  },
];

export const shotSeconds = 10;
export const duration = movements.length * shotSeconds;
export const plateUrl = (index: number) => "/cinema-archives/007-" + movements[index].title.toLowerCase() + ".svg";
