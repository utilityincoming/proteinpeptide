// Optional production browser check. See check-atlas-filters.mjs for setup.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const base = process.env.BASE_URL ?? "http://127.0.0.1:3951";
  for (const width of [320, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    await page.goto(base + "/compare/semaglutide-vs-tirzepatide#comparative-architecture", { waitUntil: "networkidle" });
    const section = page.locator("#comparative-architecture");
    assert.equal(await section.locator("[data-comparison-architecture-record]").count(), 2);
    assert.equal(await section.locator("[data-token-comparison]").getAttribute("data-token-comparison"), "global");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/bremelanotide-vs-melanotan-ii");
    assert.match(await page.locator("#comparative-architecture").innerText(), /All aligned residue tokens match/);
    await page.goto(base + "/compare/insulin-vs-insulin-glargine#comparative-architecture");
    assert.equal(await page.locator("[data-token-comparison]").getAttribute("data-token-comparison"), "insulin_chains");
    assert.match(await page.locator("[data-token-comparison]").innerText(), /Chain B · 31–32/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/octreotide-vs-pasireotide");
    assert.equal(await page.locator("[data-backbone-topology='head-to-tail']").count(), 1);
    assert.equal(await page.locator("[data-backbone-closure]").count(), 1);
    assert.equal(await page.locator("[data-token-comparison]").count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/selank-vs-semax");
    assert.equal(await page.locator("[data-comparison-architecture-record]").count(), 2);
    assert.equal(await page.locator("[data-token-comparison]").count(), 0);
    await page.goto(base + "/compare/bdnf-vs-nt-4#comparative-architecture");
    assert.equal(await page.locator("[data-token-comparison]").getAttribute("data-token-comparison"), "neurotrophin_cystines");
    assert.match(await page.locator("[data-token-comparison]").innerText(), /Corresponding filed disulfide cysteines/);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/fgf1-vs-fgf2#comparative-architecture");
    assert.equal(await page.locator("[data-token-comparison]").getAttribute("data-token-comparison"), "global");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/igfbp-1-vs-igfbp-3#comparative-architecture");
    assert.equal(await page.locator("[data-token-comparison]").getAttribute("data-token-comparison"), "global");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/hemoglobin-alpha-vs-hemoglobin-beta#comparative-architecture");
    assert.equal(await page.locator("[data-token-comparison]").getAttribute("data-token-comparison"), "global");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/lactoferrin-vs-transferrin#comparative-architecture");
    assert.equal(await page.locator("[data-token-comparison]").getAttribute("data-token-comparison"), "global");
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compounds/albumin#architecture");
    assert.equal(await page.locator("[data-architecture-carrier] [data-backbone-link='bond']").count(), 17);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/compare/cardiac-troponin-i-vs-cardiac-troponin-t#comparative-architecture");
    assert.equal(await page.locator("[data-comparison-architecture-record]").count(), 2);
    assert.equal(await page.locator("[data-token-comparison]").count(), 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.goto(base + "/molecular-atlas");
    await page.getByText("Compare illustrated structures (121)", { exact: true }).click();
    const links = page.locator("[data-atlas-comparison]:visible");
    assert.equal(await links.count(), 121);
    await links.filter({ hasText: /semaglutide vs tirzepatide/i }).click();
    await page.waitForURL("**/compare/semaglutide-vs-tirzepatide#comparative-architecture");
    assert.equal(await page.locator("#comparative-architecture").count(), 1);
    await page.close();
  }
} finally {
  await browser.close();
}
