// Optional lab audit. Use the Playwright setup from check-palette.mjs.
import { createRequire } from "node:module";
import assert from "node:assert/strict";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const width of [375, 768, 1280, 1440]) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({
        viewport: { width, height: 850 }, deviceScaleFactor: width < 1024 ? 2 : 1, colorScheme,
      });
      await page.addInitScript(() => {
        window.shifts = 0;
        window.longestEvent = 0;
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) {
            if (entry.interactionId) window.longestEvent = Math.max(window.longestEvent, entry.duration);
          }
        }).observe({ type: "event", durationThreshold: 16 });
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) if (!entry.hadRecentInput) window.shifts += entry.value;
        }).observe({ type: "layout-shift", buffered: true });
        new PerformanceObserver(list => {
          window.lcp = list.getEntries().at(-1).startTime;
        }).observe({ type: "largest-contentful-paint", buffered: true });
      });
      await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:3951/", { waitUntil: "networkidle" });
      const sample = await page.evaluate(() => {
        const resources = performance.getEntriesByType("resource");
        const entries = [...performance.getEntriesByType("navigation"), ...resources];
        const fonts = resources.filter(e => e.name.includes(".woff2"));
        return {
          lcp: window.lcp, shifts: window.shifts,
          bytes: entries.reduce((sum, e) => sum + e.encodedBodySize, 0),
          fontBytes: fonts.reduce((sum, e) => sum + e.encodedBodySize, 0),
          fonts: fonts.length,
          images: resources.filter(e => e.name.includes("/figures/insulin")).length,
          search: resources.filter(e => /\/(catalog-search|quick-jump)(\?|$)/.test(e.name)).length,
        };
      });
      // A single scripted search gives a lab interaction sample, not field INP.
      const input = page.locator("#home-search");
      await input.click();
      await input.pressSequentially("insulin", { delay: 60 });
      await page.locator("#home-options [role=option]").first().waitFor();
      await input.press("Escape");
      await page.waitForTimeout(250);
      const longestEvent = await page.evaluate(() => window.longestEvent || null);
      console.log(JSON.stringify({ width, colorScheme, ...sample, longestEvent }));
      assert.ok(sample.lcp > 0);
      assert.equal(sample.fonts, 2);
      assert.equal(sample.images, 1);
      assert.equal(sample.search, 0);
      // Exercise both extended faces after recording the cold load.
      await page.evaluate(async () => {
        for (const className of ["font-sans", "font-serif"]) {
          const probe = document.createElement("span");
          probe.className = className;
          probe.textContent = "Łódź";
          document.body.prepend(probe);
          probe.getBoundingClientRect();
        }
        await document.fonts.ready;
      });
      const extended = await page.evaluate(() => performance.getEntriesByType("resource")
        .filter(e => e.name.includes("latin_ext") && e.encodedBodySize > 0).length);
      assert.equal(extended, 2);
      await page.close();
    }
  }
} finally {
  await browser.close();
}
