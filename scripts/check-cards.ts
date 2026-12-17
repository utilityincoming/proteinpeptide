import assert from "node:assert/strict";
import sharp from "sharp";
import { compounds } from "../src/lib/catalog";
import { guides } from "../src/lib/guides";
import { hubs } from "../src/lib/class-hubs";
import { recordCard } from "../src/components/RecordCard";
import { socialCard } from "../src/components/SocialCard";

async function check(response: Response, width = 1200, height = 630) {
  const image = sharp(await response.arrayBuffer());
  const meta = await image.metadata();
  assert.deepEqual([meta.width, meta.height], [width, height]);
  // Both outer margins should be uninterrupted paper below the top rule.
  for (const left of [0, width - 24]) {
    const strip = await image.clone().extract({ left, top: 6, width: 24, height: height - 7 }).raw().toBuffer();
    assert(strip.every((channel, i) => channel === [245, 248, 252, 255][i % meta.channels]));
  }
}

async function run() {
  await check(await socialCard({ kind: "home" }));
  await check(await socialCard({ kind: "vertical" }), 1080, 1350);
  await check(await socialCard({ kind: "email" }), 600, 120);
  for (const compound of compounds) await check(await recordCard([compound]));
  for (const guide of guides) {
    await check(await socialCard({ kind: "guide", title: guide.title, category: guide.area, descriptor: "Evidence guides" }));
  }
  for (const hub of hubs) {
    await check(await socialCard({ kind: "guide", title: hub.meta.label, category: "Molecular class", descriptor: `${hub.compounds.length} records` }));
  }
  const names: [string, string] = ["Human growth hormone", "Leuprolide acetate"];
  for (const name of names) {
    await check(await socialCard({ kind: "compound", name, descriptor: "Protein Peptide", data: "", ticks: 0, tier: "" }));
  }
  await check(await socialCard({ kind: "comparison", names }));
  await check(await socialCard({ kind: "comparison", names: ["Vascular endothelial growth factor B", "Brain-derived neurotrophic factor"] }));
  console.log(`Passed ${compounds.length} records, ${guides.length} guides, ${hubs.length} classes, long names and share formats`);
}
run();
