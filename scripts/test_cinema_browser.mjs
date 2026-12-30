import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { mkdir } from "node:fs/promises";

const { chromium } = await import(pathToFileURL(process.env.ATLAS_PLAYWRIGHT_MODULE).href);
const browser = await chromium.launch();
const origin = process.env.ATLAS_TEST_ORIGIN || "http://127.0.0.1:3951";
try {
  await mkdir("cinema-screens", { recursive: true });
  for (const width of [375, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    const requests = [];
    await page.route(/https:\/\/[^/]*(youtube|ytimg)[^/]*\//, route => {
      requests.push(route.request().url());
      return route.abort();
    });
    for (const [name, path] of [["index", "/cinema"], ["film", "/cinema/protein-synthesis-1971"]]) {
      await page.goto(origin + path, { waitUntil: "networkidle" });
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await page.screenshot({ path: "cinema-screens/" + name + width + ".png", fullPage: true });
    }
    assert.deepEqual(requests, []);
    const load = page.getByRole("button", { name: /Load film/ });
    await load.press("Enter");
    const frame = page.locator("iframe");
    const url = new URL(await frame.getAttribute("src"));
    assert.equal(url.origin, "https://www.youtube-nocookie.com");
    assert.equal(url.searchParams.get("autoplay"), "0");
    assert.equal(url.searchParams.get("controls"), "1");
    assert.equal(await page.getByRole("link", { name: /Watch on YouTube/ }).getAttribute("href"),
      "https://www.youtube.com/watch?v=u9dhO0iCLww");
    await page.getByRole("button", { name: "Close player" }).press("Enter");
    await load.waitFor();
    await page.getByRole("button", { name: "5:00" }).press("Space");
    await page.waitForSelector('iframe[src*="start=300"]');
    assert.ok(requests.length);
    await page.close();
  }
} finally {
  await browser.close();
}
