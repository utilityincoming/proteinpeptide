// Run with npx tsx scripts/brand.tsx. All raster files are outputs.
import { writeFileSync as write } from "node:fs";
import { renderToStaticMarkup as render } from "react-dom/server";
import sharp from "sharp";
import { Mark } from "../src/components/Mark";

const brand = "public/brand/";
const ink = "#101d32";
for (const variant of [16, 24, 32, "mono"] as const) {
  const svg = render(variant === "mono" ? <Mark size={32} tone="mono" /> : <Mark size={variant} tone="ink" />);
  const name = `mark-${variant}.svg`;
  write("src/app/brand/" + name, svg);
  write(brand + name, svg);
  if (variant === 32) write(brand + "mark.svg", svg);
}
write(brand + "mark-on-ink.svg", render(<Mark size={32} tone="reverse" />));
write(brand + "wordmark.svg", render(
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 224 56">
    <g transform="translate(14 14)"><Mark tone="ink" /></g>
    <text x="53.2" y="35" fill={ink} fontFamily="Source Serif 4, serif" fontSize="22">Protein Peptide</text>
  </svg>
));

function tile(size: number, rx: number, scale = 1) {
  const inset = size * (1 - scale) / 2;
  return render(
    <svg xmlns="http://www.w3.org/2000/svg" viewBox={`0 0 ${size} ${size}`} width={size} height={size}>
      <rect width={size} height={size} rx={rx} fill={ink} />
      <g transform={`translate(${inset} ${inset}) scale(${scale})`}>
        <Mark size={size} tone="reverse" />
      </g>
    </svg>
  );
}

async function generate() {
  const frames = [];
  for (const size of [16, 32, 48, 72, 180, 192, 512]) {
    const svg = tile(size, size === 72 ? 36 : size === 180 ? 0 : size * 7 / 32, size === 180 ? 0.7 : 1);
    write(brand + `tile-${size}.svg`, svg);
    if (size === 32) {
      write("src/app/icon.svg", svg);
      write(brand + "app-icon.svg", svg);
    }
    if (size <= 48) frames.push(await sharp(Buffer.from(svg)).flatten({ background: ink }).ensureAlpha().png().toBuffer());
    if (size === 180 || size === 192 || size === 512) {
      const png = await sharp(Buffer.from(svg)).png().toBuffer();
      write(size === 180 ? "src/app/apple-icon.png" : `public/icon-${size}.png`, png);
      write(brand + (size === 180 ? "apple-icon.png" : `app-icon-${size}.png`), png);
    }
  }
  const maskable = tile(512, 0, 0.6);
  write(brand + "tile-maskable-512.svg", maskable);
  const png = await sharp(Buffer.from(maskable)).png().toBuffer();
  write("public/icon-maskable-512.png", png);
  write(brand + "app-icon-maskable-512.png", png);

  // ICO directory followed by three opaque PNG frames.
  const directory = Buffer.alloc(6 + 16 * frames.length);
  directory.writeUInt16LE(1, 2);
  directory.writeUInt16LE(frames.length, 4);
  let offset = directory.length;
  frames.forEach((frame, i) => {
    const entry = 6 + i * 16;
    directory[entry] = directory[entry + 1] = frame.readUInt32BE(16);
    directory.writeUInt16LE(1, entry + 4);
    directory.writeUInt16LE(32, entry + 6);
    directory.writeUInt32LE(frame.length, entry + 8);
    directory.writeUInt32LE(offset, entry + 12);
    offset += frame.length;
  });
  write("src/app/favicon.ico", Buffer.concat([directory, ...frames]));
}
generate();
