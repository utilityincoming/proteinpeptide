import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Protein Peptide wordmark with evidence bracket. Protein and peptide catalog, 125 compounds.";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({ kind: "home" });
}
