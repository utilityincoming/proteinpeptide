// Run against the production build with the same Playwright setup as check-palette.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const origin = "http://127.0.0.1:3951";
try {
  const page = await browser.newPage();
  await page.goto(origin + "/compare");
  const urls = await page.locator('#clinical-comparisons a[href$="#clinical-studies"]').evaluateAll(
    links => links.map(link => link.href));
  assert.equal(urls.length, 5);
  const directTrials = new Map([
    ["semaglutide-vs-tirzepatide", "SURPASS-2"],
    ["octreotide-vs-pasireotide", "Acromegaly trial"],
  ]);
  const separateTrials = new Map([
    ["dulaglutide-vs-liraglutide", ["AWARD-6", "25018121", "1.42", "1.36"]],
    ["exenatide-vs-lixisenatide", ["GetGoal-X", "23698396", "0.79", "0.96"]],
  ]);
  const directory = await page.locator("#clinical-comparisons [data-study-context]").evaluateAll(
    labels => labels.map(label => [label.closest("a").href, label.textContent]));
  const contexts = new Map(directory);
  for (const url of urls) {
    const trial = directTrials.get(new URL(url).pathname.split("/").pop());
    const expected = trial ? "Direct comparison in this table · " + trial : "No direct comparison in this table";
    assert.equal(contexts.get(url), expected);
    await page.goto(url);
    await page.evaluate(() => document.fonts.ready);
    assert.equal(await page.locator("#clinical-studies [data-study-context]").textContent(), expected);
    const separate = separateTrials.get(new URL(url).pathname.split("/").pop());
    const panel = page.locator('#clinical-studies aside[aria-labelledby="direct-hba1c"]');
    assert.equal(await panel.count(), separate ? 1 : 0);
    if (separate) {
      const [name, pmid, ...values] = separate;
      const figure = panel.locator("figure");
      assert.equal(await figure.getAttribute("data-trial"), name);
      assert.ok((await figure.locator("figcaption").innerText()).includes(name === "AWARD-6" ? "week 26" : "week 24"));
      assert.deepEqual(await figure.locator("dt > span:last-child > span:first-child").allTextContents(),
        name === "AWARD-6" ? ["Dulaglutide", "Liraglutide"] : ["Lixisenatide", "Exenatide"]);
      assert.deepEqual(await figure.locator("strong").allTextContents(), values.map(value => "−" + value + " pp"));
      assert.deepEqual(await figure.locator(":scope > div[aria-hidden] span").allTextContents(), ["−2 pp", "−1 pp", "0 pp"]);
      const text = await panel.innerText();
      for (const term of [name, ...values, "HbA1c", "cardiovascular events"]) assert.ok(text.includes(term));
      assert.equal(text.includes("Journal correction"), name === "AWARD-6");
      assert.equal(await panel.locator("a").first().getAttribute("href"),
        `https://pubmed.ncbi.nlm.nih.gov/${pmid}/#abstract`);
    }
    const table = page.locator("#clinical-studies table");
    assert.equal(await table.locator('th[scope="rowgroup"]').count(), 5);
    const names = await table.locator("thead th span:first-child").allTextContents();
    const slugs = new URL(url).pathname.split("/").pop().split("-vs-");
    assert.deepEqual(names.map(name => name.toLowerCase().replaceAll(" ", "-")), slugs);
    for (const width of [320, 390, 768, 1280]) {
      await page.setViewportSize({ width, height: 800 });
      if (separate) assert.ok(await panel.evaluate(node => {
        const rows = [...node.querySelectorAll("figure dl > div")];
        return node.scrollWidth <= node.clientWidth && rows.every(row => {
          const track = row.querySelector("dd[aria-hidden]");
          const bar = track.firstElementChild.getBoundingClientRect();
          const change = parseFloat(row.querySelector("strong").textContent.slice(1));
          return Math.abs(bar.right - track.getBoundingClientRect().right) < 1 &&
            Math.abs(bar.width - track.clientWidth * change / 2) < 1;
        });
      }));
      const issues = await table.evaluate(node => {
        const errors = [];
        const head = node.tHead;
        const offset = parseFloat(getComputedStyle(head).top);
        window.scrollBy({ top: node.getBoundingClientRect().top + 120, behavior: "instant" });
        if (Math.abs(head.getBoundingClientRect().top - offset) > 1) errors.push("sticky heading");
        if (node.getBoundingClientRect().right > innerWidth || node.getBoundingClientRect().left < 0)
          errors.push("table outside viewport");
        for (const cell of node.querySelectorAll("td, th")) {
          if (cell.scrollWidth > cell.clientWidth) errors.push(cell.innerText);
        }
        return errors;
      });
      assert.deepEqual(issues, [], url + " at " + width);
    }
    console.log("Passed", url);
  }
} finally {
  await browser.close();
}
