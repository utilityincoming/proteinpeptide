// Run with the same local Chromium and production server as check-trial-charts.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(5000);
  const errors = [];
  page.on("pageerror", error => errors.push(error.message));
  await page.goto("http://127.0.0.1:3951/trials");
  await page.evaluate(() => document.fonts.ready);
  const links = page.locator("main h2 a");
  const index = await (await page.request.get("http://127.0.0.1:3951/quick-jump")).json();
  const studies = index.filter(entry => entry.study);
  assert.ok(studies.length);
  assert.deepEqual(await links.evaluateAll(nodes => nodes.map(a => a.getAttribute("href")).sort()),
    studies.map(entry => entry.href).sort());
  const search = page.getByRole("searchbox", { name: "Search studies" });
  for (const width of [375, 390, 430, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await search.fill("GLP-1");
    assert.ok(await page.locator('h2 a[href="/trials/step-1"]').count());
    await page.getByRole("combobox", { name: "Phase", exact: true }).selectOption({ label: "Phase 3" });
    await page.getByRole("combobox", { name: "Registry status", exact: true }).selectOption({ label: "Completed" });
    await page.getByRole("combobox", { name: "Endpoint", exact: true }).selectOption({ label: "Weight change" });
    await page.getByRole("combobox", { name: "Year", exact: true }).selectOption({ label: "2021" });
    assert.equal(await links.count(), 1);
    assert.equal(await links.first().getAttribute("href"), "/trials/step-1");
    await search.fill("zzzzzzz");
    await page.getByRole("button", { name: "Show all studies" }).click();
    assert.ok(await search.evaluate(el => el === document.activeElement));
    assert.equal(await links.count(), studies.length);
  }
  for (const entry of studies) {
    await search.fill(entry.study.pmid);
    assert.equal(await links.count(), 1);
    assert.equal(await links.first().getAttribute("href"), entry.href);
  }
  await search.fill("");
  for (const label of ["Newest", "Phase", "Alphabetical", "Relevance"]) {
    await page.getByRole("combobox", { name: "Sort by" }).selectOption({ label });
    assert.equal(await links.count(), studies.length);
  }
  await search.fill("NCT03548935");
  await links.first().focus();
  await page.keyboard.press("Enter");
  await page.waitForURL("**/trials/step-1");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
