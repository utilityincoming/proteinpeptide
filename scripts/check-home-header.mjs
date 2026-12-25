// Optional production browser check. See scripts/check-palette.mjs for setup.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  await Promise.all([320, 375, 768, 1024, 1280].map(async width => {
    const page = await browser.newPage({ viewport: { width, height: 740 } });
    page.setDefaultTimeout(7000);
    await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:3951/", { waitUntil: "networkidle" });
    const button = page.locator('#site-header button[aria-label="Search catalog"]');
    const field = page.locator("#home-search");
    const compare = page.locator('#site-header a[href="/compare"]');
    assert.equal(await button.isVisible(), false);
    await page.keyboard.press("/");
    assert.equal(await field.evaluate(el => el === document.activeElement), true);
    assert.equal(await field.inputValue(), "");
    await field.blur();

    // The header search returns without moving the links beside it.
    const before = await compare.boundingBox();
    await page.evaluate(() => document.getElementById("record").scrollIntoView());
    await button.waitFor();
    assert.deepEqual(await compare.boundingBox(), before);
    await page.keyboard.press("Control+k");
    await page.locator("dialog[open] #palette-search").waitFor();
    await page.keyboard.press("Escape");
    await page.evaluate(() => scrollTo(0, 0));
    await button.waitFor({ state: "hidden" });

    // Client navigation away from and back to the homepage updates the header.
    await page.getByRole("link", { name: "All classes →" }).click();
    await page.waitForURL("**/classes");
    await button.waitFor();
    await page.goBack();
    await page.waitForURL(url => url.pathname === "/");
    // Scroll restoration can land after the URL changes, so keep returning to the top.
    await page.waitForFunction(() => {
      scrollTo(0, 0);
      const search = document.querySelector('#site-header button[aria-label="Search catalog"]');
      return getComputedStyle(search).visibility === "hidden";
    }, null, { polling: 100 });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await page.close();
    console.log(`Passed at ${width}px`);
  }));
} finally {
  await browser.close();
}
