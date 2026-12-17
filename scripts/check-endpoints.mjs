// Run against the production build with the same Playwright setup as check-palette.mjs.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const url = "http://127.0.0.1:3951/clinical-research";
try {
  for (const width of [320, 768, 1280]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } });
    page.setDefaultTimeout(7000);
    const endpoint = page.getByRole("combobox", { name: "Chart endpoint" });
    const links = page.locator('#clinical-results a[href^="/trials/"]');
    await page.goto(new URL("/compare#clinical-comparisons", url).href);
    await page.getByRole("link", { name: /Search these studies by endpoint/ }).click();
    await page.waitForURL(url + "?comparison=1");
    await page.getByText("5 matching comparisons", { exact: true }).waitFor();
    assert.equal(await links.count(), 20);
    await endpoint.selectOption("weight");
    await page.getByText("1 matching comparison", { exact: true }).waitFor();
    await endpoint.selectOption("oral-mucositis");
    await page.getByText("0 matching comparisons", { exact: true }).waitFor();
    await page.getByRole("link", { name: /Browse all clinical comparisons/ }).click();
    await page.waitForURL("**/compare#clinical-comparisons");
    await page.locator("#clinical-comparisons").waitFor();
    await page.goto(url + "?chart=1");
    await endpoint.waitFor();
    assert.equal(await endpoint.inputValue(), "all");
    assert.equal(await links.count(), 82);
    const directory = page.locator("#clinical-charts");
    await directory.locator("summary").press("Enter");
    const destinations = locator => locator.evaluateAll(nodes => nodes.map(a => a.href).sort());
    const profiles = page.locator('#clinical-results a[href$="#clinical-chart"]');
    assert.equal(await profiles.count(), 53);
    assert.deepEqual(await destinations(directory.locator("a")), [...new Set(await destinations(links.or(profiles)))]);
    assert.equal(await directory.locator("a").count(), 123);
    await directory.locator("summary").press("Enter");
    const studies = page.locator('main a[href$="#clinical-studies"]');
    const pairs = {
      "semaglutide-vs-tirzepatide": ["step-1", "surpass-2", "surmount-5"],
      "dulaglutide-vs-liraglutide": ["rewind", "leader", "award-6"],
      "exenatide-vs-lixisenatide": ["exscel", "elixa", "getgoal-x"],
      "insulin-degludec-vs-insulin-detemir": ["devote", "detemir-glargine"],
      "octreotide-vs-pasireotide": ["promid", "acromegaly"],
    };
    const actual = await studies.evaluateAll(nodes => nodes.map(node => [
      node.closest("li").querySelector('a[href^="/trials/"]').pathname,
      node.getAttribute("href"),
    ]));
    const expected = Object.entries(pairs).flatMap(([pair, paths]) => paths.map(path =>
      ["/trials/" + path, "/compare/" + pair + "#clinical-studies"]));
    assert.deepEqual([...new Set(actual.map(row => JSON.stringify(row)))].sort(), expected.map(row => JSON.stringify(row)).sort());
    const comparison = page.getByRole("checkbox", { name: "Only studies with comparisons" });
    async function checkCounts() {
      const initial = await endpoint.inputValue();
      const options = await endpoint.locator("option").evaluateAll(nodes =>
        nodes.map(node => [node.value, node.textContent]));
      for (const [value, label] of options) {
        await endpoint.selectOption({ value });
        const total = await page.locator('main a[href*="#claim-"]').filter({ hasText: "View claim in" }).count();
        assert.ok(label.endsWith("(" + total + ")"), label + " returned " + total);
      }
      await endpoint.selectOption({ value: initial });
    }
    await checkCounts();
    await comparison.check();
    await page.waitForURL("**/*comparison=1*");
    assert.equal(await links.count(), 20);
    await checkCounts();
    await endpoint.selectOption("hba1c");
    await page.waitForURL("**/*endpoint=hba1c*");
    await page.reload();
    await comparison.waitFor();
    assert.ok(await comparison.isChecked());
    assert.equal(await links.count(), 8);
    assert.equal(await studies.count(), 8);
    await endpoint.selectOption("oral-mucositis");
    await page.getByRole("button", { name: "Include studies without comparisons" }).click();
    assert.equal(await endpoint.inputValue(), "oral-mucositis");
    assert.equal(await links.count(), 1);
    await comparison.check();
    await page.getByRole("button", { name: "Reset filters" }).click();
    await page.waitForURL(url);
    assert.ok(!await comparison.isChecked());
    await comparison.check();
    await page.waitForURL(url + "?comparison=1");
    assert.equal(await studies.count(), 20);
    await comparison.uncheck();
    for (const [id, count] of [["cardiovascular", 6], ["weight", 8], ["wound-closure", 3], ["mortality", 1], ["death-cardiovascular", 1], ["vertebral-fractures", 3], ["hba1c", 14], ["pth", 1], ["visceral-fat", 1], ["nocturia", 1], ["solid-meal", 1], ["bowel-response", 2], ["postpartum-bleeding", 1], ["glucose-recovery", 1], ["sunlight", 1], ["desire", 1], ["relapses", 1]]) {
      await endpoint.selectOption(id);
      await page.waitForURL(url + "?endpoint=" + id);
      assert.equal(await links.count(), count);
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    const search = page.getByRole("searchbox");
    await search.fill("SURMOUNT 5");
    await endpoint.selectOption("weight");
    await page.getByLabel("Population", { exact: false }).first().selectOption("Overweight or obesity without diabetes");
    await page.getByLabel("Comparator").selectOption("Head-to-head");
    await page.getByLabel("Duration or follow-up").selectOption("72 weeks");
    await page.reload();
    await endpoint.waitFor();
    assert.equal(await links.count(), 2);
    assert.equal(await links.first().getAttribute("href"), "/trials/surmount-5");
    await page.getByRole("button", { name: "Reset filters" }).click();
    await endpoint.selectOption("hba1c");
    await search.fill("34170647");
    await page.waitForURL("**/*q=34170647*");
    await page.reload();
    await endpoint.waitFor();
    assert.equal(await endpoint.inputValue(), "hba1c");
    assert.equal(await links.first().getAttribute("href"), "/trials/surpass-2");
    await checkCounts();
    await endpoint.selectOption("weight");
    await page.getByRole("button", { name: "Try all chart endpoints" }).click();
    assert.equal(await search.inputValue(), "34170647");
    assert.equal(await links.count(), 2);
    await page.getByRole("button", { name: "Reset filters" }).click();
    await page.waitForURL(url);
    assert.equal(await endpoint.inputValue(), "");
    assert.equal(await search.inputValue(), "");
    await search.fill("34170647");
    await page.waitForURL("**/*q=34170647*");
    assert.equal(await studies.count(), 2);
    await studies.first().click();
    await page.locator("#clinical-studies").waitFor();
    assert.ok(page.url().endsWith("/compare/semaglutide-vs-tirzepatide#clinical-studies"));
    const share = page.getByRole("button", { name: "Copy search link" });
    await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.goto(url + "?endpoint=hba1c&comparison=1&q=34170647&compound=tirzepatide&source=PubMed&year=2021&utm_source=test#extra");
    await share.click();
    await page.getByText("Link copied", { exact: true }).waitFor();
    const copied = await page.evaluate(() => navigator.clipboard.readText());
    assert.equal(copied, url + "?endpoint=hba1c&comparison=1&q=34170647&compound=tirzepatide&source=PubMed&year=2021");
    await page.goto(copied);
    await share.waitFor();
    assert.equal(await links.count(), 1);
    await page.evaluate(() => Object.defineProperty(navigator, "clipboard", { value: undefined }));
    await search.fill("A & B+");
    await share.click();
    const manual = page.getByRole("textbox", { name: "Search link" });
    assert.equal(await manual.inputValue(), page.url());
    await comparison.uncheck();
    assert.equal(await manual.count(), 0);
    await page.getByRole("button", { name: "Reset filters" }).click();
    assert.equal(await share.count(), 0);
    await page.goto(url + "?endpoint=unknown&chart=1");
    await endpoint.waitFor();
    assert.equal(await endpoint.inputValue(), "all");
    const chips = page.getByRole("group", { name: "Active filters" }).getByRole("button");
    await chips.first().click();
    assert.equal(await endpoint.inputValue(), "");
    const query = new URLSearchParams({
      q: "34170647", compound: "tirzepatide", source: "PubMed", year: "2021",
      endpoint: "hba1c", comparison: "1",
    });
    await page.goto(url + "?" + query);
    await chips.first().waitFor();
    assert.equal(await chips.count(), 6);
    assert.equal(await links.count(), 1);
    for (const key of [...query.keys()]) {
      await chips.first().press("Enter");
      query.delete(key);
      assert.deepEqual(Object.fromEntries(new URL(page.url()).searchParams), Object.fromEntries(query));
      const focused = query.size ? chips.first() : page.getByRole("button", { name: "Reset filters" });
      assert.ok(await focused.evaluate(node => node === document.activeElement));
    }
    assert.equal(await chips.count(), 0);
    await search.fill("a".repeat(200));
    await chips.first().waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.close();
    console.log(`Passed at ${width}px`);
  }
} finally {
  await browser.close();
}
