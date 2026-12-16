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
  for (const [id, slug] of [["NCT02896192", "setmelanotide-pomc-lepr"], ["NCT03287960", "setmelanotide-pomc-lepr"], ["NCT00311636", "promise-gim6"]]) {
    await search.fill(id);
    assert.equal(await links.count(), 1);
    assert.equal(await links.first().getAttribute("href"), `/trials/${slug}`);
  }
  for (const width of [375, 390, 430, 1280]) {
    await page.setViewportSize({ width, height: 800 });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await search.fill("2018-000536-10");
    assert.equal(await links.count(), 1);
    assert.equal(await links.first().getAttribute("href"), "/trials/heal-ll-37");
    assert.equal(await page.getByRole("link", { name: "2018-000536-10" }).getAttribute("href"),
      "https://www.clinicaltrialsregister.eu/ctr-search/trial/2018-000536-10/results");
    await search.fill("GLP-1");
    assert.ok(await page.locator('h2 a[href="/trials/step-1"]').count());
    await page.getByRole("combobox", { name: "Phase", exact: true }).selectOption({ label: "Phase 3" });
    await page.getByRole("combobox", { name: "Registry status", exact: true }).selectOption({ label: "Completed" });
    await page.getByRole("combobox", { name: "Endpoint", exact: true }).selectOption({ label: "Weight change" });
    await page.getByRole("combobox", { name: "Year", exact: true }).selectOption({ label: "2021" });
    assert.equal(await links.count(), 1);
    assert.equal(await links.first().getAttribute("href"), "/trials/step-1");
    if (width === 375) {
      const sort = page.getByRole("combobox", { name: "Sort by" });
      await sort.selectOption("Newest");
      const shared = page.url();
      assert.equal(new URL(shared).search, "");
      assert.ok(shared.includes("#search=q=GLP-1&"));
      await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
      await page.getByRole("button", { name: "Copy search link" }).click();
      await page.getByText("Link copied").waitFor();
      assert.equal(await page.evaluate(() => navigator.clipboard.readText()), shared);
      await page.reload();
      await page.waitForFunction(() => document.querySelector("#trial-query")?.value === "GLP-1");
      assert.equal(await links.count(), 1);
      assert.equal(await sort.inputValue(), "Newest");
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await sort.selectOption("Relevance");
    }
    await search.fill("zzzzzzz");
    await page.getByRole("button", { name: "Show all studies" }).click();
    assert.equal(new URL(page.url()).hash, "");
    assert.ok(await search.evaluate(el => el === document.activeElement));
    assert.equal(await links.count(), studies.length);
  }
  for (const entry of studies) {
    await search.fill(entry.study.publicationId);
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
  await page.goBack();
  await page.waitForFunction(() => document.querySelector("#trial-query")?.value === "NCT03548935");
  assert.equal(await links.count(), 1);
  await page.goto("http://127.0.0.1:3951/trials#search=phase=invalid&sort=invalid");
  await page.waitForFunction(total => document.querySelectorAll("main h2 a").length === total, studies.length);
  assert.equal(await page.getByRole("combobox", { name: "Sort by" }).inputValue(), "Relevance");
  await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
  await search.fill("A & B + C");
  await page.getByRole("button", { name: "Copy search link" }).click();
  assert.equal(await page.getByLabel("Search link", { exact: true }).inputValue(), page.url());
  await page.reload();
  await page.waitForFunction(() => document.querySelector("#trial-query")?.value === "A & B + C");
  assert.deepEqual(errors, []);
} finally {
  await browser.close();
}
