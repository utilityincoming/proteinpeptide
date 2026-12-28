// Optional production browser check; see check-guide-filters.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const base = process.env.BASE_URL ?? "http://127.0.0.1:3951";
  const page = await browser.newPage({ viewport: { width: 320, height: 740 } });
  await page.goto(base + "/molecular-atlas", { waitUntil: "networkidle" });
  const cards = page.locator("[data-atlas-record]");
  const input = page.getByRole("searchbox", { name: "Search architecture" });
  const family = page.getByRole("combobox", { name: "Molecular family" });
  const backbone = page.getByRole("combobox", { name: "Backbone" });
  const feature = page.getByRole("combobox", { name: "Structural feature" });
  assert.equal(await cards.count(), 32);
  await backbone.selectOption("multiple");
  assert.equal(await cards.count(), 4);
  await backbone.selectOption("");
  await feature.selectOption("ring");
  assert.equal(await cards.count(), 2);
  await family.selectOption("Melanocortin");
  await input.fill("bremelanotide");
  assert.equal(await cards.count(), 1);
  assert.equal(await cards.getAttribute("data-atlas-record"), "bremelanotide");
  await backbone.selectOption("multiple");
  assert.equal(await cards.count(), 0);
  await page.getByRole("button", { name: "Clear filters" }).click();
  assert.equal(await cards.count(), 32);
  assert.equal(await input.evaluate(node => node === document.activeElement), true);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  assert.equal(new URL(page.url()).search, "");
  const plain = await browser.newPage({ javaScriptEnabled: false });
  await plain.goto(base + "/molecular-atlas");
  assert.equal(await plain.locator("[data-atlas-record]").count(), 32);
} finally {
  await browser.close();
}
