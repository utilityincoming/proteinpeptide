// Optional production browser check. See scripts/check-palette.mjs for setup.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
const base = process.env.BASE_URL ?? "http://127.0.0.1:3951";
try {
  for (const width of [375, 768, 1280, 1440]) {
    for (const colorScheme of ["light", "dark"]) {
      const page = await browser.newPage({ viewport: { width, height: 850 }, colorScheme });
      page.setDefaultTimeout(8000);
      for (const keepSearch of [true, false]) {
        await page.goto(base + "/?q=Hexarelin&chart=1");
        const action = page.getByRole("button", { name: keepSearch ? /^Keep search/ : /^Clear search and keep/ });
        const count = Number((await action.textContent()).match(/\((\d+)\)/)[1]);
        assert(count > 0);
        await action.press("Enter");
        assert.equal(await page.locator("#compound-search").inputValue(), keepSearch ? "Hexarelin" : "");
        assert.equal(new URL(page.url()).searchParams.has("chart"), !keepSearch);
        await page.locator("#catalog-results a[href^='/compounds/']").first().waitFor();
        assert.equal(await page.locator("#catalog-results a[href^='/compounds/']").count(), count);
        assert(await page.locator("#compound-search").evaluate(el => document.activeElement === el));
      }
      await page.goto(base + "/topics?q=DEVOTE&area=Blood+and+immunity");
      const expand = page.getByRole("button", { name: "Search all research areas (1)" });
      await expand.press("Enter");
      assert.equal(await page.locator("#guide-results a").count(), 1);
      assert.equal(new URL(page.url()).search, "?q=DEVOTE");
      await page.getByRole("combobox", { name: "Research area" }).selectOption("Blood and immunity");
      await page.getByRole("searchbox", { name: "Search guides" }).fill("no-such-trial-999");
      assert.equal(await expand.count(), 0);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      console.log(width, colorScheme, "passed");
      await page.close();
    }
  }
} finally {
  await browser.close();
}
