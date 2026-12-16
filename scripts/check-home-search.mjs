// Optional production browser check. See scripts/check-palette.mjs for setup.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const delay of ["script", "index", "failure"]) {
    const page = await browser.newPage({ viewport: { width: 375, height: 850 } });
    page.setDefaultTimeout(7000);
    await page.goto(process.env.BASE_URL ?? "http://127.0.0.1:3951/", { waitUntil: "networkidle" });
    const gate = Promise.withResolvers();
    const pending = Promise.withResolvers();
    await page.route("**/*", async route => {
      const request = route.request();
      const path = new URL(request.url()).pathname;
      if (delay === "index" ? path === "/quick-jump"
        : request.resourceType() === "script" && path.startsWith("/_next/static/")) {
        pending.resolve();
        if (delay === "failure") return route.abort();
        await gate.promise;
      }
      await route.continue();
    });
    const input = page.locator("#home-search");
    try {
      await input.focus();
      await Promise.race([pending.promise, page.waitForTimeout(3000).then(() => assert.fail("No deferred request"))]);
      await page.keyboard.type("Wegovy");
      assert.equal(await input.inputValue(), "Wegovy");
      assert.equal(await page.locator("#home-options").count(), 1);
    } finally {
      gate.resolve();
    }
    if (delay === "failure") {
      await page.getByText(/Suggestions unavailable/).waitFor();
      await input.press("Enter");
      await page.waitForURL("**/?q=Wegovy#record");
    } else {
      await page.locator("#home-option-0").waitFor();
      assert.equal(await input.evaluate(el => el === document.activeElement), true);
      await input.press("ArrowDown");
      assert.equal(await input.getAttribute("aria-activedescendant"), "home-option-0");
      await input.press("Enter");
      await page.waitForURL("**/compounds/semaglutide");
    }
    console.log(delay, "passed");
    await page.close();
  }
} finally {
  await browser.close();
}
