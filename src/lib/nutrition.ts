/**
 * Label math and published protein-quality figures used by the
 * complete-proteins article. Values are educational, not a labeling engine.
 */

export const ATWATER = {
  protein: 4,
  carbohydrate: 4,
  fat: 9,
  alcohol: 7,
} as const;

export type MacroId =
  | "protein"
  | "carbohydrate"
  | "fat"
  | "alcohol"
  | "fiber"
  | "polyols";

export type MacroGrams = Record<MacroId, number>;

export type EnergyFactors = {
  fiberKcalPerG: number;
  polyolKcalPerG: number;
};

export type MacroEnergy = {
  id: MacroId;
  label: string;
  grams: number;
  kcalPerG: number;
  kcal: number;
  share: number;
};

export type EnergyBreakdown = {
  totalKcal: number;
  macros: MacroEnergy[];
};

export const MACRO_META: Record<
  MacroId,
  { label: string; short: string; defaultGrams: number; maxGrams: number }
> = {
  protein: { label: "Protein", short: "Protein", defaultGrams: 25, maxGrams: 80 },
  carbohydrate: {
    label: "Available carbohydrate",
    short: "Carbohydrate",
    defaultGrams: 45,
    maxGrams: 120,
  },
  fat: { label: "Fat", short: "Fat", defaultGrams: 18, maxGrams: 80 },
  alcohol: { label: "Alcohol", short: "Alcohol", defaultGrams: 0, maxGrams: 40 },
  fiber: { label: "Dietary fiber", short: "Fiber", defaultGrams: 6, maxGrams: 40 },
  polyols: { label: "Polyols", short: "Polyols", defaultGrams: 0, maxGrams: 30 },
};

export const DEFAULT_GRAMS: MacroGrams = {
  protein: MACRO_META.protein.defaultGrams,
  carbohydrate: MACRO_META.carbohydrate.defaultGrams,
  fat: MACRO_META.fat.defaultGrams,
  alcohol: MACRO_META.alcohol.defaultGrams,
  fiber: MACRO_META.fiber.defaultGrams,
  polyols: MACRO_META.polyols.defaultGrams,
};

export const DEFAULT_FACTORS: EnergyFactors = {
  fiberKcalPerG: 2,
  polyolKcalPerG: 2.4,
};

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function kcalPerGram(id: MacroId, factors: EnergyFactors): number {
  if (id === "fiber") return factors.fiberKcalPerG;
  if (id === "polyols") return factors.polyolKcalPerG;
  return ATWATER[id];
}

export function energyBreakdown(
  grams: MacroGrams,
  factors: EnergyFactors,
): EnergyBreakdown {
  const ids: MacroId[] = [
    "protein",
    "carbohydrate",
    "fat",
    "alcohol",
    "fiber",
    "polyols",
  ];
  const macros = ids.map((id) => {
    const kcalPerG = kcalPerGram(id, factors);
    const amount = Math.max(0, grams[id]);
    return {
      id,
      label: MACRO_META[id].short,
      grams: amount,
      kcalPerG,
      kcal: amount * kcalPerG,
      share: 0,
    };
  });
  const totalKcal = macros.reduce((sum, macro) => sum + macro.kcal, 0);
  return {
    totalKcal,
    macros: macros.map((macro) => ({
      ...macro,
      share: totalKcal > 0 ? macro.kcal / totalKcal : 0,
    })),
  };
}

export function formatKcal(value: number): string {
  if (!Number.isFinite(value)) return "0";
  const rounded = Math.round(value * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

export function formatShare(share: number): string {
  return `${(Math.round(share * 1000) / 10).toFixed(1)}%`;
}

export const INDISPENSABLE_AMINO_ACIDS = [
  {
    name: "Histidine",
    abbr: "His",
    letter: "H",
    note: "Imidazole side chain. Some whey-isolate datasets name histidine as limiting. Others name valine.",
  },
  {
    name: "Isoleucine",
    abbr: "Ile",
    letter: "I",
    note: "Branched-chain amino acid. It shares transport and oxidation pathways with leucine and valine.",
  },
  {
    name: "Leucine",
    abbr: "Leu",
    letter: "L",
    note: "Branched-chain amino acid studied as a meal-level signal for muscle protein synthesis.",
  },
  {
    name: "Lysine",
    abbr: "Lys",
    letter: "K",
    note: "Commonly limiting in wheat, rice, and other cereals. Heat can reduce reactive lysine.",
  },
  {
    name: "Methionine",
    abbr: "Met",
    letter: "M",
    note: "Sulfur amino acid. Scores often pair it with cysteine, which can spare part of the requirement.",
  },
  {
    name: "Phenylalanine",
    abbr: "Phe",
    letter: "F",
    note: "Aromatic amino acid. Requirement figures often consider phenylalanine together with tyrosine.",
  },
  {
    name: "Threonine",
    abbr: "Thr",
    letter: "T",
    note: "Hydroxyl amino acid used in mucin and other secreted proteins of the gut lining.",
  },
  {
    name: "Tryptophan",
    abbr: "Trp",
    letter: "W",
    note: "Usually the least abundant indispensable amino acid in food proteins.",
  },
  {
    name: "Valine",
    abbr: "Val",
    letter: "V",
    note: "Branched-chain amino acid. Reported as limiting in some whey protein isolate datasets.",
  },
] as const;

export type ScoreMethod = "pdcaas" | "diaas";

export type ProteinScoreRow = {
  id: string;
  name: string;
  pdcaas: number;
  diaas: number;
  limiting: string;
};

/** Published comparison values from Phillips 2017 (corrigendum) / Rutherfurd et al. */
export const PROTEIN_SCORES: ProteinScoreRow[] = [
  {
    id: "mpc",
    name: "Milk protein concentrate",
    pdcaas: 1.0,
    diaas: 1.18,
    limiting: "Met + Cys",
  },
  {
    id: "wpi",
    name: "Whey protein isolate",
    pdcaas: 1.0,
    diaas: 1.09,
    limiting: "Val",
  },
  {
    id: "spi",
    name: "Soy protein isolate",
    pdcaas: 0.98,
    diaas: 0.9,
    limiting: "Met + Cys",
  },
  {
    id: "ppc",
    name: "Pea protein concentrate",
    pdcaas: 0.89,
    diaas: 0.82,
    limiting: "Met + Cys",
  },
  {
    id: "rpc",
    name: "Rice protein concentrate",
    pdcaas: 0.42,
    diaas: 0.37,
    limiting: "Lys",
  },
];

export function scoreFor(row: ProteinScoreRow, method: ScoreMethod): number {
  return method === "pdcaas" ? row.pdcaas : row.diaas;
}

export const SCORE_CHART_MAX = 1.3;
