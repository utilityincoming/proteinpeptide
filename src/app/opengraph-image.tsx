import { readFile } from "node:fs/promises";
import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "Protein and peptide reference catalog. The human insulin backbone is shown in blue and green.";
export const size = socialCardSize;
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const structure = await readFile("public/figures/insulin-3i40.png");
  return socialCard(
    "Protein and peptide reference catalog",
    "Compound identities and cited evidence. Research-use-only entries are listed separately.",
    // ImageResponse renders native image elements.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`data:image/png;base64,${structure.toString("base64")}`}
      width={410}
      height={300}
      style={{ objectFit: "contain", transform: "scale(1.16)" }}
      alt=""
    />,
  );
}
