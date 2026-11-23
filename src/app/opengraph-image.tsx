import { readFile } from "node:fs/promises";
import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Proteins and peptides, explained. The human insulin backbone is shown in blue and green.";
export const size = socialCardSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const structure = await readFile("public/figures/insulin-3i40.png");
  return socialCard(
    "Proteins and peptides, explained",
    "An illustrated guide and a catalog of cited claims.",
    // ImageResponse renders native image elements.
    <img
      src={`data:image/png;base64,${structure.toString("base64")}`}
      width={410}
      height={300}
      style={{ objectFit: "contain", transform: "scale(1.16)" }}
      alt=""
    />,
  );
}
