// Optional production browser check. See scripts/check-palette.mjs for setup.
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const { chromium } = createRequire(import.meta.url)("playwright");
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
try {
  const page = await browser.newPage();
  page.setDefaultTimeout(6000);
  const start = (process.env.BASE_URL ?? "http://127.0.0.1:3951") + "/topics?ref=test#guide-results";
  await page.goto(start, { waitUntil: "networkidle" });
  const search = page.getByRole("searchbox", { name: "Search guides" });
  const area = page.getByRole("combobox", { name: "Research area" });
  const links = page.locator("#guide-results a");
  const total = await links.count();
  const depth = await page.evaluate(() => history.length);
  await search.pressSequentially("DEVOTE");
  const selected = await page.locator("#guide-results h2").innerText();
  await area.selectOption({ label: selected });
  assert.equal(await page.evaluate(() => history.length), depth);
  await links.click();
  await page.waitForURL("**/topics/insulin-analogs");
  await page.goBack({ waitUntil: "networkidle" });
  assert.equal(await search.inputValue(), "DEVOTE");
  assert.equal(await area.inputValue(), selected);
  assert.equal(await links.count(), 1);

  await page.reload({ waitUntil: "networkidle" });
  assert.equal(await search.inputValue(), "DEVOTE");
  assert.equal(await area.inputValue(), selected);
  await page.getByRole("button", { name: "Clear filters" }).click();
  assert.equal(page.url(), start);
  assert.equal(await links.count(), total);
  assert(await search.evaluate(input => input === document.activeElement));
} finally {
  await browser.close();
}
