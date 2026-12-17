import { readFileSync } from "node:fs";
import { create, type Font } from "fontkit";
import sharp from "sharp";

export const socialCardSize = { width: 1200, height: 630 };
const ink = "#101d32", blue = "#194fb3", green = "#176354", muted = "#50647a";
const serif = create(readFileSync("src/app/fonts/source-serif-4-latin.woff2")) as Font;
// Static 600 instance of the local variable font (fonttools varLib.instancer, wght=600).
const sans = create(readFileSync("src/app/fonts/source-sans-3-card.woff2")) as Font;
const mark = readFileSync("src/app/brand/mark-32.svg", "utf8");

type Card =
  | { kind: "home" | "vertical" | "email" }
  | { kind: "compound"; name: string; data: string; descriptor: string; ticks: number; tier: string }
  | { kind: "comparison"; names: [string, string] }
  | { kind: "guide"; title: string; category: string; descriptor: string };

// Measure and outline the same shaped glyphs so server fonts never affect wrapping.
function line(value: string, size: number, font = serif, tracking = 0) {
  const run = font.layout(value);
  const scale = size / font.unitsPerEm;
  const width = run.advanceWidth * scale + (run.glyphs.length - 1) * tracking;
  const cap = font.capHeight * scale;
  function draw(x: number, y: number, color = ink) {
    let pen = 0;
    const paths = run.glyphs.map((glyph, i) => {
      const pos = run.positions[i];
      const dx = pen + pos.xOffset * scale;
      pen += pos.xAdvance * scale + tracking;
      if (!glyph.path.commands.length) return "";
      return `<path transform="translate(${dx} ${-pos.yOffset * scale}) scale(${scale} ${-scale})" d="${glyph.path.toSVG()}"/>`;
    });
    return `<g fill="${color}" transform="translate(${x} ${y + cap})">${paths.join("")}</g>`;
  }
  return { width, cap, draw };
}

function bracket(x: number, y: number, height: number, end = false) {
  const scale = height / 18;
  return `<path d="M5 3H2.5v18H5" transform="translate(${x} ${y}) scale(${end ? -scale : scale} ${scale}) translate(-2.5 -3)" fill="none" stroke="${green}" stroke-width="${5 / scale}" stroke-linecap="round"/>`;
}

function headline(words: string[], size: number, x: number, top: number, accent = false) {
  const lines = words.map(word => line(word, size, serif, -2));
  const height = lines[0].cap + (lines.length - 1) * size * 1.08;
  const inset = 24 + height * 0.14;
  const width = Math.max(...lines.map(l => l.width)) + 2 * inset;
  const body = lines.map((l, i) => l.draw(x + inset, top + i * size * 1.08,
    accent && i === lines.length - 1 ? blue : ink)).join("");
  return {
    width, height,
    svg: bracket(x, top, height) + body + bracket(x + width, top, height, true),
  };
}

function wrap(value: string, size: number, limit: number) {
  const rows: string[] = [];
  for (const word of value.split(" ")) {
    const next = rows.length ? rows[rows.length - 1] + " " + word : word;
    if (rows.length && line(next, size, serif, -2).width <= limit) rows[rows.length - 1] = next;
    else rows.push(word);
  }
  // Balance a two-line title without shrinking the type.
  if (rows.length === 2) {
    const words = value.split(" ");
    let best = Infinity;
    for (let i = 1; i < words.length; i++) {
      const pair = [words.slice(0, i).join(" "), words.slice(i).join(" ")];
      const [a, b] = pair.map(row => line(row, size, serif, -2).width);
      if (Math.max(a, b) <= limit && Math.abs(a - b) < best) {
        best = Math.abs(a - b);
        rows.splice(0, 2, ...pair);
      }
    }
  }
  return rows;
}

function comparison(names: [string, string], x: number, width: number) {
  const vs = line("vs", 44, serif);
  const first = headline([names[0]], 84, x, 266);
  const second = headline([names[1]], 84, x + first.width + vs.width + 56, 266);
  if (first.width + second.width + vs.width + 56 <= width) {
    return first.svg + vs.draw(x + first.width + 28, 281, blue) + second.svg;
  }
  // Keep both full names. Use separate rows before reducing a very long pair.
  let size = 84;
  while (size > 24 && names.some(name => line(name, size, serif, -2).width + 70 > width)) size--;
  return headline([names[0]], size, x, 170).svg + vs.draw(x + 32, 271, blue)
    + headline([names[1]], size, x, 350).svg;
}

export async function socialCard(card: Card) {
  const vertical = card.kind === "vertical";
  const email = card.kind === "email";
  const { width, height } = email ? { width: 600, height: 120 }
    : vertical ? { width: 1080, height: 1350 } : socialCardSize;
  const x = email ? 40 : 72;
  const markSize = email ? 28 : 28 * 1.4;
  const center = email ? 60 : 78;
  const wordmark = line("Protein Peptide", email ? 24 : 31, serif, -0.6);
  let art = `<g transform="translate(${x - markSize * .19} ${center - markSize / 2}) scale(${markSize / 32})">${mark}</g>`
    + wordmark.draw(x + markSize * 1.21, center - wordmark.cap / 2);
  const ruleY = email ? height - 1 : height - 116;
  const margin = email ? 0 : x;
  art += `<rect x="${margin}" y="${ruleY}" width="${width - margin * 2}" height="1" fill="#d4dfea"/>`;
  if (!email) {
    art += `<rect width="${width}" height="6" fill="${green}"/>`;
    const descriptor = "descriptor" in card ? card.descriptor : card.kind === "comparison"
      ? "Molecular comparison" : "An illustrated reference · 125 compounds";
    const domain = line("proteinpeptide.com", 26, sans);
    const label = line(descriptor, 26, sans);
    if (label.width + domain.width + 32 > width - x * 2) throw new Error("Card descriptor too wide");
    art += label.draw(x, ruleY + 42, muted) + domain.draw(width - x - domain.width, ruleY + 42, muted);
  }
  switch (card.kind) {
    case "home":
      art += headline(["Protein and peptide", "catalog"], 92, x, 220, true).svg;
      break;
    case "vertical":
      art += headline(["Protein and", "peptide", "catalog"], 134, x, 425, true).svg;
      break;
    case "compound":
    case "guide": {
      const guide = card.kind === "guide";
      const size = guide ? 72 : 84;
      const rows = wrap(guide ? card.title : card.name, size, width - x * 2 - 96);
      const top = (guide ? 326 : 255) - ((rows.length - 1) * 1.08 + .67) * size / 2;
      const title = headline(rows, size, x, top);
      if (title.width > width - 2 * x || top < 118 || top + title.height > 470) {
        throw new Error("Card headline exceeds the available area: " + rows.join(" "));
      }
      art += title.svg;
      if (guide) {
        art += line(card.category.toUpperCase(), 26, sans, 2).draw(x, top - 68, green);
      } else {
        const y = top + title.height + 56;
        art += line(card.data, 30, sans).draw(x, y, muted);
        const tier = line(card.tier, 24, sans, 1);
        art += tier.draw(width - x - tier.width, y + 2, green);
        for (let i = 0; i < card.ticks; i++) {
          art += `<rect x="${width - x - tier.width - 23 - 13.5 * i}" y="${y + 8}" width="9" height="4.5" rx="2.25" fill="${green}"/>`;
        }
      }
      break;
    }
    case "comparison":
      art += comparison(card.names, x, width - 2 * x);
      break;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}"><rect width="100%" height="100%" fill="#f5f8fc"/>${art}</svg>`;
  const image = await sharp(Buffer.from(svg)).png().toBuffer();
  return new Response(new Uint8Array(image), { headers: { "Content-Type": "image/png" } });
}
