// Run against the production build with the same Playwright setup as check-palette.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const url = "http://127.0.0.1:3951/compounds/";
try {
  const page = await browser.newPage();
  const catalog = await (await page.request.get(new URL("/catalog-search", url).href)).json();
  const charts = catalog.filter(row => row.hasChart);
  assert.ok(charts.length);
  for (const { slug } of charts) {
    await page.goto(url + slug);
    await page.evaluate(() => document.fonts.ready);
    if (slug === "desmopressin") {
      const table = page.locator("#clinical-chart figure a[href*=PMC7004048]");
      assert.equal(await table.getAttribute("href"), "https://pmc.ncbi.nlm.nih.gov/articles/PMC7004048/#luts12276-tbl-0003");
    }
    for (const width of [320, 640, 1280]) {
      await page.setViewportSize({ width, height: 850 });
      const issues = await page.locator("#clinical-chart figure[data-trial]").evaluate(figure => {
        const errors = [];
        const ticks = [...figure.querySelectorAll(":scope > div[aria-hidden] span")];
        const number = node => parseFloat(node.textContent.replace("−", "-"));
        const [start, mid, end] = ticks.map(number);
        if (mid !== (start + end) / 2 || (start !== 0 && mid !== 0 && end !== 0)) errors.push("scale");
        if (figure.scrollWidth > figure.clientWidth) errors.push("overflow");
        for (const row of figure.querySelectorAll("dl > div")) {
          const bar = row.querySelector("dd[aria-hidden] > div");
          const track = bar.parentElement.getBoundingClientRect();
          const fill = bar.getBoundingClientRect();
          const bounds = row.querySelector("strong").textContent.split("–").map(s => parseFloat(s.replace("−", "-")));
          const value = bounds.at(-1);
          const low = bounds.length === 2 ? bounds[0] : 0;
          const zero = track.left + track.width * (low - start) / (end - start);
          const origin = value < 0 ? fill.right : fill.left;
          if (Math.abs(origin - zero) > 1 || Math.abs(fill.width - track.width * Math.abs(value - low) / (end - start)) > 1)
            errors.push("bar geometry");
          if (getComputedStyle(row.querySelector("dt > span")).backgroundColor !== getComputedStyle(bar).backgroundColor)
            errors.push("legend");
        }
        return errors;
      });
      assert.deepEqual(issues, [], slug + " at " + width);
    }
  }
  console.log("Passed", charts.length, "charts at 320, 640 and 1280px");
} finally {
  await browser.close();
}
