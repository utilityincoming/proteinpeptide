import { readFile } from "node:fs/promises";
import sharp from "sharp";
import { socialCard, socialCardSize } from "@/components/SocialCard";

export const alt = "From insulin discovery to peptide synthesis, with a Smithsonian photograph of Iletin insulin packaging from about 1930.";
export const size = socialCardSize;
export const contentType = "image/jpeg";

export default async function OpenGraphImage() {
  const photograph = await readFile("public/story/iletin-packaging.jpg");
  const card = socialCard(
    "From insulin discovery to peptide synthesis",
    "Four milestones in the science of amino acid chains.",
    <div style={{ display: "flex", flexDirection: "column", gap: 9 }}>
      {/* ImageResponse renders native image elements. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`data:image/jpeg;base64,${photograph.toString("base64")}`}
        width={410}
        height={338}
        style={{ borderRadius: 18 }}
        alt=""
      />
      <span style={{ fontSize: 17, color: "#354963" }}>Smithsonian NMAH · CC0</span>
    </div>,
  );
  const jpeg = await sharp(Buffer.from(await card.arrayBuffer()))
    .jpeg({ quality: 85, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpeg), { headers: { "Content-Type": contentType } });
}
