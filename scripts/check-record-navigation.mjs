// Run against the production build with the same Playwright setup as check-palette.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const url = "http://127.0.0.1:3951/compounds/";
try {
  for (const width of [320, 640, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 800 } });
    page.setDefaultTimeout(5000);
    for (const [slug, first, second] of [
      ["dsip", "architecture", "evidence-summary"],
      ["goserelin", "evidence-summary", "architecture"],
      ["semaglutide", "clinical-chart", "architecture"],
    ]) {
      await page.goto(url + slug);
      const nav = page.getByRole("navigation", { name: "On this record" });
      const menu = nav.locator("summary");
      if (width < 640) await menu.click();
      const ids = [first, second, "claims", "sources", "related"];
      assert.deepEqual(await nav.getByRole("link").evaluateAll(items => items.map(a => a.hash.slice(1))), ids);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await nav.locator('a[href="#' + (first === "architecture" ? second : first) + '"]:visible').click();
      await page.waitForFunction(() => {
        const target = document.querySelector(":target");
        const nav = document.querySelector('nav[aria-label="On this record"]');
        if (!target || nav.querySelector("details").open) return false;
        const top = target.getBoundingClientRect().top;
        return top >= nav.getBoundingClientRect().bottom && top < innerHeight / 2;
      });
      assert.equal(await page.locator("#overview").count(), 1);
    }
    await page.close();
    console.log(`Passed at ${width}px`);
  }
} finally {
  await browser.close();
}
