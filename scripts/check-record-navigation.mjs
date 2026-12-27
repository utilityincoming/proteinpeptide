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
    for (const [slug, first, second, layout] of [
      ["bpc-157", "clinical-chart", "architecture", "summary"],
      ["ghrp-6", "architecture", "clinical-chart"],
      ["nafarelin", "clinical-chart", "architecture"],
      ["triptorelin", "clinical-chart", "architecture", "lesson"],
      ["semaglutide", "clinical-chart", "architecture", "summary"],
    ]) {
      await page.goto(url + slug);
      const facts = page.locator("dl").filter({ has: page.getByText("Residue count", { exact: true }) });
      assert.equal(await facts.count(), first === "architecture" || slug === "bpc-157" ? 1 : 2);
      const values = await facts.evaluateAll(lists => lists.map(list =>
        [...list.querySelectorAll("dd")].slice(0, 3).map(item => item.textContent)));
      for (const row of values) assert.deepEqual(row, values[0]);
      assert.ok(await facts.evaluateAll(lists => lists.every(list => list.scrollWidth <= list.clientWidth)));
      const card = page.locator('section[aria-labelledby="summary-title"]');
      const claim = card.getByRole("link", { name: /^View claim/ });
      const target = await claim.getAttribute("href");
      assert.ok(target.startsWith("#claim-"));
      assert.equal(await page.locator(target).count(), 1);
      const source = card.getByRole("heading", { name: "Source", exact: true });
      const citation = source.locator("../p").first().getByRole("link");
      const href = await citation.getAttribute("href");
      assert.ok(href.startsWith("https://"));
      assert.ok((await page.locator(target).locator("a").evaluateAll(nodes =>
        nodes.map(node => node.getAttribute("href")))).includes(href));
      assert.ok(await card.evaluate(node => node.scrollWidth <= node.clientWidth));
      const nav = page.getByRole("navigation", { name: "On this record" });
      const menu = nav.locator("summary");
      if (width < 640) await menu.click();
      const ids = layout === "summary" ? ["compound-opening", first, second, "claims", "lesson", "sources", "related"]
        : [...(layout === "lesson" ? ["lesson"] : []), first, second, "claims", "sources", "related"];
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
      const checkCurrent = async id => {
        await page.waitForFunction(expected => {
          const current = document.querySelectorAll('nav[aria-label="On this record"] a[aria-current="location"]');
          return current.length === 2 && [...current].every(link => link.hash === "#" + expected);
        }, id);
        if (width < 640) {
          const label = await nav.locator("details a[aria-current]").textContent();
          assert.ok((await menu.innerText()).includes(label));
        } else {
          assert.equal(await nav.locator("a[aria-current]:visible").evaluate(link =>
            getComputedStyle(link).textDecorationLine), "underline");
        }
      };
      await checkCurrent(first === "architecture" ? second : first);
      const jumped = page.url();
      for (const id of [...ids, "claims", first]) {
        await page.locator("#" + id).evaluate(node =>
          window.scrollBy({ top: node.getBoundingClientRect().top - 125, behavior: "instant" }));
        await checkCurrent(id);
        assert.equal(page.url(), jumped);
      }
      // Start from a blank page. Reloading right after an in-page jump can restore the position before the jump.
      await page.goto("about:blank");
      await page.goto(url + slug + "#sources");
      await checkCurrent("sources");
      await page.reload();
      await checkCurrent("sources");
    }
    for (const [slug, expected] of [["igf-1-des", /^67 residues/], ["octreotide", /^Not yet recorded/]]) {
      await page.goto(url + slug);
      const count = page.locator("#architecture dt").filter({ hasText: "Residue count" });
      assert.match(await count.locator("../dd").innerText(), expected);
    }
    await page.close();
    console.log(`Passed at ${width}px`);
  }
} finally {
  await browser.close();
}
