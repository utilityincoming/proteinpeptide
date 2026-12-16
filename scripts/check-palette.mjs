// Optional browser regression check against a production build on port 3951.
// NODE_PATH=/path/to/node_modules CHROMIUM_PATH=/usr/bin/chromium node scripts/check-palette.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  for (const [width, shortcut] of [[320, null], [768, "/"], [1280, "Control+k"]]) {
    const page = await browser.newPage({ viewport: { width, height: 844 } });
    page.setDefaultTimeout(6000);
    await page.goto("http://127.0.0.1:3951/classes", { waitUntil: "networkidle" });

    // Hold both code and data. Waiting for the input before typing would hide the bug.
    const gate = Promise.withResolvers();
    await page.route("**/*", async route => {
      const request = route.request();
      if (request.resourceType() === "script" || new URL(request.url()).pathname === "/quick-jump") {
        await gate.promise;
      }
      await route.continue();
    });

    const button = page.getByRole("button", { name: "Search catalog" });
    await button.focus();
    if (shortcut) await page.keyboard.press(shortcut);
    else await button.click();
    await page.locator("dialog[open]").waitFor();
    try {
      await page.keyboard.type("insulin");
      assert.equal(await page.evaluate(() => document.activeElement.value), "insulin");
    } finally {
      gate.resolve();
    }

    const input = page.locator("#palette-search");
    await page.locator("#palette-option-0").waitFor();
    assert.equal(await input.inputValue(), "insulin");
    await page.keyboard.press("ArrowDown");
    assert.equal(await input.getAttribute("aria-activedescendant"), "palette-option-0");
    await page.keyboard.press("Escape");
    await page.waitForFunction(() => document.activeElement?.getAttribute("aria-label") === "Search catalog");
    // A near match must never navigate on Enter until explicitly selected.
    for (const prefix of ["palette", "home"]) {
      if (prefix === "palette") await button.click();
      else await page.goto("http://127.0.0.1:3951/", { waitUntil: "networkidle" });
      const field = prefix === "palette" ? input : page.getByRole("combobox", { name: "Search by name, brand, or trial" });
      await field.fill("ozempci");
      const option = page.locator(`#${prefix}-option-0`);
      await option.waitFor();
      assert.match(await option.innerText(), /Semaglutide/);
      assert.match(await option.innerText(), /Ozempic/);
      await field.press("Enter");
      assert.equal(await field.evaluate(element => element === document.activeElement), true);
      await field.press("ArrowDown");
      await field.press("Enter");
      await page.waitForURL("**/compounds/semaglutide");
    }
    for (const prefix of ["palette", "home"]) {
      if (prefix === "palette") await button.click();
      else await page.goto("http://127.0.0.1:3951/", { waitUntil: "networkidle" });
      const field = prefix === "palette" ? input : page.getByRole("combobox", { name: "Search by name, brand, or trial" });
      await field.fill(prefix === "palette" ? "34170647" : "SURPASS 2");
      const option = page.locator(`#${prefix}-option-0`);
      await option.filter({ hasText: "SURPASS-2" }).waitFor();
      assert.match(await option.innerText(), /Tirzepatide/);
      assert.match(await option.innerText(), /HbA1c change at 40 weeks/);
      await field.press("Enter");
      await page.waitForURL("**/compounds/tirzepatide#clinical-chart");
      await page.locator('#clinical-chart [data-trial="SURPASS-2"]').waitFor();
    }
    await page.close();
    console.log(`Passed at ${width}px via ${shortcut ?? "click"}`);
  }
} finally {
  await browser.close();
}
