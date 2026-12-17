import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "From insulin discovery to peptide synthesis";
export const size = socialCardSize;
export const contentType = "image/png";

export default function OpenGraphImage() {
  return socialCard({
    kind: "guide", title: alt, category: "Research history", descriptor: "An illustrated reference",
  });
}
