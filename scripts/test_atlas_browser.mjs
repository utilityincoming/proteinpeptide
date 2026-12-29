import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";

// CI installs a pinned browser harness in a separate temporary directory.
// No browser runner or browser binaries become production dependencies.
const { chromium } = process.env.ATLAS_PLAYWRIGHT_MODULE
  ? await import(pathToFileURL(process.env.ATLAS_PLAYWRIGHT_MODULE).href)
  : await import("playwright");
const origin = process.env.ATLAS_TEST_ORIGIN || "http://127.0.0.1:3951";
const root = origin + "/molecular-atlas";
const datasets = ["/molecular-graph.json", "/molecular-chemistry.json", "/molecular-forms.json"];
const browser = await chromium.launch();
const openPanels = "[data-workspace-panel][open]";

async function focusIs(page, id) {
  await page.waitForFunction(target => document.activeElement?.id === target, id);
}
async function opened(page, id) {
  await page.waitForFunction(({ selector, id }) => {
    const open = [...document.querySelectorAll(selector)];
    return id ? open.length === 1 && open[0].id === id : open.length === 0;
  }, { selector: openPanels, id });
}
async function noOverflow(page) {
  const widths = await page.evaluate(() => ({
    page: document.documentElement.scrollWidth, viewport: window.innerWidth,
  }));
  assert.ok(widths.page <= widths.viewport + 2, "Horizontal overflow: " + JSON.stringify(widths));
}

try {
  for (const [name, viewport] of [["mobile", { width: 390, height: 844 }], ["desktop", { width: 1280, height: 900 }]]) {
    const context = await browser.newContext({ viewport, hasTouch: name === "mobile", reducedMotion: "reduce" });
    const page = await context.newPage();
    const requests = [];
    const errors = [];
    page.on("request", request => {
      const path = new URL(request.url()).pathname;
      if (datasets.includes(path)) requests.push(path);
    });
    page.on("pageerror", error => errors.push(error.message));
    try {
      await page.goto(root);
      await page.waitForFunction(() => document.querySelector("#atlas-search [role=status]")?.textContent?.includes("125 of 125"));
      assert.equal(await page.locator("[data-atlas-record]").count(), 125);
      assert.equal(await page.locator(openPanels).count(), 0);
      await noOverflow(page);
      assert.deepEqual(requests, [], "Initial catalog must not fetch tool datasets");

      // Load a bookmarked view as a fresh document, rather than racing initial
      // hydration with a same-document navigation from the preceding SSR check.
      await page.goto("about:blank");
      await page.goto(root + "#atlas-search?query=P01241");
      const search = page.locator("#atlas-search input[type=search]").first();
      await page.waitForFunction(() => document.querySelector("#atlas-search input[type=search]")?.value === "P01241");
      await page.waitForFunction(() => document.querySelector("#atlas-search [role=status]")?.textContent?.includes("2 of 125"));
      // A shared checked registry reference identifies the source, not product equivalence.
      assert.deepEqual(await page.locator("[data-atlas-record]").evaluateAll(cards =>
        cards.map(card => card.getAttribute("data-atlas-record")).sort()), ["hgh", "hgh-fragment-176-191"]);
      console.log(name + ": exact registry lookup returned both separately filed records.");

      await page.locator("#atlas-search").getByRole("link", { name: "Workspace" }).click();
      await focusIs(page, "atlas-workspace");
      assert.equal(new URL(page.url()).hash, "#atlas-workspace?query=P01241");
      const summary = page.locator("#knowledge-graph-summary");
      await summary.focus();
      await summary.press("Enter");
      await opened(page, "knowledge-graph");
      await focusIs(page, "knowledge-graph-summary");
      assert.equal(new URL(page.url()).hash, "#knowledge-graph?query=P01241");
      assert.deepEqual(requests, [], "Opening a disclosure must not fetch an explorer dataset");
      await page.locator("[data-graph-load]").click();
      await page.locator("[data-graph-loaded]").waitFor();
      assert.deepEqual(requests, ["/molecular-graph.json"]);
      const graphSearch = page.locator("#graph-search");
      await graphSearch.fill("insulin");
      await noOverflow(page);
      await graphSearch.press("Escape");
      await opened(page, null);
      await focusIs(page, "knowledge-graph-summary");
      await summary.press("Space");
      await opened(page, "knowledge-graph");
      await page.waitForFunction(() => document.querySelector("#graph-search")?.value === "insulin");
      assert.deepEqual(requests, ["/molecular-graph.json"], "Reopening must preserve loaded state without refetching");

      await page.locator("#molecular-forms-summary").click();
      await opened(page, "molecular-forms");
      assert.deepEqual(requests, ["/molecular-graph.json"]);
      await page.goBack();
      await opened(page, "knowledge-graph");
      assert.equal(new URL(page.url()).hash, "#knowledge-graph?query=P01241");
      await page.goForward();
      await opened(page, "molecular-forms");

      await page.locator("#atlas-workspace").getByRole("link", { name: "Search backbones" }).click();
      await focusIs(page, "atlas-search");
      assert.equal(await search.inputValue(), "P01241");
      await page.locator("#atlas-search").getByRole("link", { name: "Jump to results" }).click();
      await focusIs(page, "atlas-results");
      assert.equal(new URL(page.url()).hash, "#atlas-results?query=P01241");
      await page.getByRole("button", { name: "Clear filters", exact: true }).click();
      await page.waitForFunction(() => document.querySelector("#atlas-search [role=status]")?.textContent?.includes("125 of 125"));
      assert.equal(await page.locator("[data-atlas-record]").count(), 125);
      assert.deepEqual(errors, [], "Uncaught browser errors");
      await noOverflow(page);
      console.log(name + ": disclosure, keyboard focus, exact search, history, retained state, layout and request budget passed.");
    } catch (error) {
      console.error(name + " failure at " + page.url(), await page.evaluate(() => ({
        focus: document.activeElement?.id,
        open: [...document.querySelectorAll("[data-workspace-panel][open]")].map(panel => panel.id),
        result: document.querySelector("#atlas-search [role=status]")?.textContent,
      })), { requests, errors });
      throw error;
    } finally {
      await context.close();
    }
  }
  const staticContext = await browser.newContext({ javaScriptEnabled: false });
  try {
    const page = await staticContext.newPage();
    await page.goto(root);
    assert.equal(await page.locator("[data-atlas-record]").count(), 125);
    await page.locator("#molecular-relationships-summary").click();
    assert.equal(await page.locator("#molecular-relationships").getAttribute("open"), "");
    console.log("No JavaScript: catalog and native disclosure passed.");
  } finally {
    await staticContext.close();
  }
} finally {
  await browser.close();
}
