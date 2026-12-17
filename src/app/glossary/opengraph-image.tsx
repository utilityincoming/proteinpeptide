import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Illustrated glossary";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({
    kind: "guide", title: alt, category: "Protein and peptide basics", descriptor: "An illustrated reference",
  });
}
