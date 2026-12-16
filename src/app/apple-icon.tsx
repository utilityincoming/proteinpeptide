import { readFile } from "node:fs/promises";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  return new Response(new Uint8Array(await readFile("public/brand/apple-icon.png")), {
    headers: { "Content-Type": contentType },
  });
}
