import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { renderToStaticMarkup as render } from "react-dom/server";
import sharp from "sharp";
import { Mark } from "../src/components/Mark";

test("optical variants switch at 20 and 32 CSS pixels", () => {
  for (const [size, box] of [[16,16], [19,16], [20,24], [28,24], [31,24], [32,32], [40,32]]) {
    const svg = render(<Mark size={size} tone="ink" />);
    assert.ok(svg.includes(`viewBox="0 0 ${box} ${box}"`));
    assert.ok(svg.includes('stroke-linecap="round"'));
    assert.ok(!svg.includes("var("));
    assert.equal(svg.match(/<path/g)?.length, box === 16 ? 2 : 4);
    if (size === box) assert.equal(svg, readFileSync(`src/app/brand/mark-${box}.svg`, "utf8"));
  }
});

test("favicon frames are opaque and the single tick survives at 1x", async () => {
  const ico = readFileSync("src/app/favicon.ico");
  assert.equal(ico.readUInt16LE(4), 3);
  for (const [index, size] of [16, 32, 48].entries()) {
    const entry = 6 + index * 16;
    const offset = ico.readUInt32LE(entry + 12);
    const frame = sharp(ico.subarray(offset, offset + ico.readUInt32LE(entry + 8)));
    const { data, info } = await frame.ensureAlpha().raw().toBuffer({ resolveWithObject: true });
    assert.equal(info.width, size);
    assert.equal(info.height, size);
    assert.ok(data.every((v, i) => i % 4 !== 3 || v === 255));
    if (size === 16) {
      // Sample the bracket stem and tick away from the antialiased edges.
      const pixel = (x: number) => data.subarray(4 * (8 * size + x), 4 * (8 * size + x) + 3).toString("hex");
      assert.equal(pixel(3), "f5f8fc");
      assert.equal(pixel(10), "82cab8");
    }
  }
});
