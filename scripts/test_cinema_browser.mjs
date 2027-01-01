import assert from "node:assert/strict";
import { pathToFileURL } from "node:url";
import { mkdir, writeFile } from "node:fs/promises";

const { chromium } = await import(pathToFileURL(process.env.ATLAS_PLAYWRIGHT_MODULE).href);
const browser = await chromium.launch();
const origin = process.env.ATLAS_TEST_ORIGIN || "http://127.0.0.1:3951";
try {
  await mkdir("cinema-screens", { recursive: true });
  for (const width of [375, 1440]) {
    const page = await browser.newPage({ viewport: { width, height: 900 }, reducedMotion: "reduce" });
    async function checkRoom(name) {
      const enter = page.getByRole("button", { name: "Full screen", exact: true });
      await enter.press("Enter");
      const exit = page.getByRole("button", { name: "Exit full screen" });
      await exit.waitFor({ timeout: 5000 });
      const room = page.locator("#screen [data-mode]");
      if (width === 375) assert.equal(await room.getAttribute("data-mode"), "window");
      assert.equal(await room.evaluate(el => el.scrollWidth <= el.clientWidth), true);
      if (name === "the-messenger") {
        await page.screenshot({ path: "cinema-screens/fullscreen-" + width + ".png" });
      }
      if (width === 375) await page.keyboard.press("Escape");
      else await exit.press("Enter");
      await enter.waitFor({ timeout: 5000 });
      assert.ok(await enter.evaluate(el => el === document.activeElement));
    }
    if (width === 375) await page.addInitScript(() => {
      Object.defineProperty(document, "fullscreenEnabled", { value: false });
    });
    const requests = [];
    const cards = [];
    async function checkCard(path) {
      for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
        const url = new URL(await page.locator(selector).getAttribute("content"));
        assert.equal(url.pathname, path + "/opengraph-image");
      }
      if (width !== 1440) return;
      const response = await page.request.get(origin + path + "/opengraph-image");
      assert.equal(response.status(), 200);
      assert.match(response.headers()["content-type"], /^image\/png/);
      const png = await response.body();
      assert.equal(png.readUInt32BE(16), 1200);
      assert.equal(png.readUInt32BE(20), 630);
      assert.ok(cards.every(other => !other.equals(png)));
      cards.push(png);
      await writeFile("cinema-screens/" + path.split("/").pop() + "-card.png", png);
    }
    await page.route(/https:\/\/[^/]*(youtube|ytimg)[^/]*\//, route => {
      requests.push(route.request().url());
      return route.abort();
    });
    for (const [name, path] of [["index", "/cinema"], ["film", "/cinema/protein-synthesis-1971"]]) {
      await page.goto(origin + path, { waitUntil: "networkidle" });
      await checkCard(path);
      if (name === "index") {
        assert.equal(await page.locator("#program article").count(), 6);
        const years = page.locator('#timeline input[type="radio"]');
        await years.first().focus();
        for (const [i, number] of ["006","005","001","015","009","002","014","017","010","013","004","003","016","007","008","011","012"].entries()) {
          if (i) await page.keyboard.press("ArrowRight");
          assert.ok(await years.nth(i).isChecked());
          assert.ok(await page.locator("#timeline").getByRole("link", { name: new RegExp("Film " + number) }).isVisible());
        }
        await page.locator("#timeline").screenshot({ path: "cinema-screens/timeline-" + width + ".png" });
        await years.first().check();
        await page.evaluate(() => window.scrollTo(0, 0));
        for (const target of ["protein-synthesis-1971#theater", "protein-folding#fold", "peptide-recognition#coordinates", "molecular-defense#coordinates", "molecular-clock#coordinates", "the-messenger#coordinates"]) {
          assert.ok(await page.locator('a[href="/cinema/' + target + '"]').isVisible());
        }
      }
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await page.screenshot({ path: "cinema-screens/" + name + width + ".png", fullPage: true });
    }
    assert.deepEqual(requests, []);
    const theater = page.locator("#theater");
    const current = theater.locator('[aria-current="step"]');
    const next = theater.getByRole("button", { name: "Next", exact: true });
    for (const [index, pdb] of ["4V51", "1IBM", "1VY4", "4V7B", "4V7P", "4V7P"].entries()) {
      if (index) await next.press("Enter");
      assert.equal(await current.textContent(), "0" + (index + 1));
      assert.equal(await theater.locator('a[href*="/3d-view/"]').getAttribute("href"),
        "https://www.rcsb.org/3d-view/" + pdb);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      if (index === 2) await theater.screenshot({ path: "cinema-screens/transfer-" + width + ".png" });
    }
    assert.ok(await next.isDisabled());
    await theater.getByRole("button", { name: "Replay" }).press("Space");
    await theater.getByRole("button", { name: "Pause" }).press("Enter");
    assert.equal(await current.textContent(), "01");
    assert.equal(await theater.locator("svg g[style]").first().evaluate(el => getComputedStyle(el).transitionDuration), "0s");
    await theater.getByRole("button", { name: "Play", exact: true }).press("Enter");
    await theater.locator('[aria-current="step"][aria-label^="Frame 2"]').waitFor({ timeout: 12000 });
    await theater.getByRole("button", { name: /Frame 4/ }).press("Space");
    await theater.getByRole("button", { name: "Previous" }).press("Enter");
    assert.equal(await current.textContent(), "03");
    assert.deepEqual(requests, []);
    await checkRoom("synthesis");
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
    const film = "/cinema/protein-synthesis-1971";
    const theaterPath = film + "#theater";
    for (const [path, target, label] of [
      ["/compounds/insulin", "#architecture #cinema-note", "insulin"],
      ["/compounds/hgh", "#architecture #cinema-note", "growth-hormone"],
      ["/compounds/oxytocin", "#architecture #cinema-note", "oxytocin"],
      ["/glossary", "#peptide-bond #cinema-note", "glossary"],
      ["/molecular-atlas", "#cinema-strip", "atlas"],
    ]) {
      const response = await page.goto(origin + path);
      assert.equal(response.status(), 200);
      const discovery = page.locator(target);
      assert.equal(await discovery.count(), 1);
      const link = discovery.locator('a[href$="#theater"]');
      assert.equal(await link.getAttribute("href"), theaterPath);
      if (label === "atlas") {
        assert.equal(await discovery.locator('a[href$="#screen"]').first().getAttribute("href"), film + "#screen");
      }
      await page.evaluate(() => document.fonts.ready);
      await discovery.evaluate(el => el.scrollIntoView({ block: "center", behavior: "instant" }));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      assert.equal(await page.locator("iframe").count(), 0);
      await page.screenshot({ path: "cinema-screens/discovery-" + label + "-" + width + ".png" });
      if (label === "atlas") {
        await discovery.locator("summary").press("Enter");
        const models = discovery.locator('details a[href*="#model-"]');
        assert.equal(await models.count(), 35);
        for (const id of ["1F88","3PXO"]) assert.equal(await models.filter({ hasText: id }).getAttribute("href"), "/cinema/the-audience#model-" + id);
        assert.equal(await models.filter({ hasText: "7KZM" }).getAttribute("href"), "/cinema/the-wave-within#model-7KZM");
        assert.equal(await models.filter({ hasText: "5H53" }).getAttribute("href"), "/cinema/the-tension-between-us#model-5H53");
        assert.equal(await models.filter({ hasText: "6OQR" }).getAttribute("href"), "/cinema/the-turning-point#model-6OQR");
        assert.equal(await models.filter({ hasText: "3J8Y" }).getAttribute("href"), "/cinema/eight-nanometers#model-3J8Y");
        assert.deepEqual(await models.filter({ hasText: "7R0C" }).evaluateAll(nodes => nodes.map(a => a.getAttribute("href"))),
          ["/cinema/after-the-fade#model-7R0C", "/cinema/the-missing-frame#model-7R0C"]);
        assert.equal(await models.filter({ hasText: "1PTW" }).getAttribute("href"), "/cinema/the-art-of-silence#model-1PTW");
        for (const id of ["1AZS", "1RGS"]) {
          assert.equal(await models.filter({ hasText: id }).getAttribute("href"), "/cinema/the-second-messenger#model-" + id);
        }
        assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
        await discovery.screenshot({ path: "cinema-screens/structures-" + width + ".png" });
        await discovery.getByRole("link", { name: /PDB 6X18/ }).press("Enter");
        await page.waitForURL(origin + "/cinema/peptide-recognition#model-6X18");
        await page.locator("#model-6X18").waitFor();
        await page.locator('#coordinates a[href="/molecular-atlas#cinema-strip"]').press("Enter");
        await page.waitForURL(origin + "/molecular-atlas#cinema-strip");
        await discovery.waitFor();
      }
      if (label === "glossary") {
        await link.press("Enter");
        await page.waitForURL(origin + theaterPath);
        await theater.waitFor();
        assert.equal(await current.textContent(), "01");
      }
    }
    requests.length = 0;
    await page.goto(origin + "/cinema/protein-folding", { waitUntil: "networkidle" });
    await checkCard("/cinema/protein-folding");
    await checkRoom("folding");
    const fold = page.locator("#fold");
    await fold.waitFor();
    assert.equal(await page.locator("#theater, iframe").count(), 0);
    assert.equal(await page.locator("h1").innerText(), "The Shape of a Chain");
    const summary = fold.locator("summary");
    await summary.press("Enter");
    await fold.locator("code").waitFor({ state: "visible" });
    assert.equal(await fold.locator("code").innerText(), "LSDEDFKAVFGMTRSAFANLPLWKQQHLKKEKGLF");
    await summary.press("Enter");
    for (const [name, contacts] of [
      ["F10", "F6 · V9 · F17 · K29 · K32 · L34"],
      ["F17", "F6 · F10 · M12 · L20 · Q25 · L28 · K29"],
      ["F6", "F10 · R14 · F17"],
    ]) {
      const choice = fold.getByRole("button", { name, exact: true });
      await choice.press("Space");
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
      assert.ok((await fold.locator("[aria-live]").innerText()).includes(contacts));
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    }
    assert.deepEqual(requests, []);
    await page.screenshot({ path: "cinema-screens/folding-" + width + ".png", fullPage: true });
    await load.press("Enter");
    const foldingURL = new URL(await frame.getAttribute("src"));
    assert.equal(foldingURL.origin + foldingURL.pathname, "https://www.youtube-nocookie.com/embed/sD6vyfTtE4U");
    assert.equal(foldingURL.searchParams.get("autoplay"), "0");
    assert.ok(await page.locator('a[href*="ks.uiuc.edu"]').count());
    await page.goto(origin + "/compounds/semaglutide");
    assert.equal(await page.locator("#cinema-note").count(), 0);
    for (const [path, anchor] of [["/glossary", "screen"], ["/basics", "fold"]]) {
      const response = await page.goto(origin + path);
      assert.equal(response.status(), 200);
      const link = page.locator('a[href="/cinema/protein-folding#' + anchor + '"]').first();
      assert.ok(await link.isVisible());
      await link.focus();
      await page.keyboard.press("Enter");
      await page.waitForURL(origin + "/cinema/protein-folding#" + anchor);
      await page.locator("#" + anchor).waitFor();
    }
    for (const slug of ["peptide-recognition", "molecular-defense", "molecular-clock", "the-messenger"]) {
      requests.length = 0;
      await page.goto(origin + "/cinema/" + slug, { waitUntil: "networkidle" });
      await checkCard("/cinema/" + slug);
      const short = page.locator("#screen");
      assert.equal(await short.locator("iframe").count(), 0);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await short.getByRole("button", { name: "Play", exact: true }).press("Enter");
      const position = short.getByRole("slider");
      await page.waitForFunction(() => document.querySelector("#screen input").valueAsNumber > 0);
      await short.getByRole("button", { name: "Pause" }).click();
      await short.locator("summary").click();
      await short.getByRole("button", { name: "Seek to 8 seconds" }).press("Enter");
      assert.equal(await position.inputValue(), "8");
      const comments = short.locator("[data-commentary]");
      const toggle = comments.getByRole("button", { name: /Director’s commentary/ });
      assert.equal(await toggle.getAttribute("aria-expanded"), "false");
      await toggle.press("Enter");
      const markers = short.locator("[data-frame-marker]");
      assert.equal(await markers.count(), 1);
      const codes = {
        "peptide-recognition": ["3IOL", "6X18", "6X18"],
        "molecular-defense": ["2K6O", "5NNM", "2K6O"],
        "molecular-clock": ["7CZ5", "7CZ5", "3HHR"],
        "the-messenger": ["1ZNJ", "1ZNJ", "6PXV"],
      }[slug];
      for (const i of [0, 2, 1]) {
        await comments.getByRole("button", { name: ["0:00", "0:08", "0:16"][i], exact: true }).press("Enter");
        assert.equal(await position.inputValue(), String(i * 8));
        assert.ok(await comments.locator('a[href="https://www.rcsb.org/structure/' + codes[i] + '"]').isVisible());
      }
      await comments.getByRole("button", { name: "Resume film" }).click();
      await comments.getByRole("button", { name: "Freeze frame" }).click();
      assert.equal(await markers.count(), 1);
      await comments.getByRole("button", { name: "0:08" }).click();
      await short.screenshot({ path: "cinema-screens/commentary-" + slug + width + ".png" });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
      await checkRoom(slug);
      await toggle.click();
      assert.equal(await position.inputValue(), "8");
      if (slug === "molecular-clock") {
        assert.ok(await short.getByText("Later sleep", { exact: true }).isVisible());
        assert.equal(await short.locator("[data-sweep]").isVisible(), false);
        await short.screenshot({ path: "cinema-screens/sleep-" + width + ".png" });
        await page.emulateMedia({ reducedMotion: "no-preference" });
        assert.ok(await short.locator("[data-sweep]").isVisible());
        await short.getByRole("button", { name: "Seek to 16 seconds" }).press("Enter");
        assert.equal(await short.locator("circle[data-pending]").count(), 18);
        await page.emulateMedia({ reducedMotion: "reduce" });
        assert.ok(await short.locator("circle[data-pending]").first().isVisible());
      }
      if (slug === "the-messenger") {
        assert.equal(await short.locator('[data-chain="A"]').count(), 21);
        assert.equal(await short.locator('[data-chain="B"]').count(), 30);
        assert.equal(await short.locator("[data-bridge]").count(), 3);
        await short.screenshot({ path: "cinema-screens/insulin-chains-" + width + ".png" });
      }
      await position.press("End");
      if (slug === "the-messenger") {
        assert.equal(await short.locator("[data-insulin]").count(), 4);
        for (const id of ["1ZNJ", "6PXV"]) assert.ok(await page.locator("#model-" + id).isVisible());
      }
      if (slug === "molecular-clock") {
        assert.equal(await short.locator("circle[data-pending]").count(), 0);
        for (const id of ["7CZ5", "3HHR"]) assert.ok(await page.locator("#model-" + id).isVisible());
      }
      if (slug === "molecular-defense") {
        assert.ok(await short.getByText(/chemotaxis/).first().isVisible());
        for (const id of ["2K6O", "5NNM"]) {
          assert.ok(await page.locator("#model-" + id + " a[href$='/" + id + "']").first().isVisible());
        }
      }
      assert.ok(await short.getByText("Shot 3.", { exact: true }).isVisible());
      await short.getByRole("button", { name: "Replay" }).press("Space");
      await short.getByRole("button", { name: "Pause" }).click();
      assert.ok(Number(await position.inputValue()) < 8);
      assert.deepEqual(requests, []);
      await page.screenshot({ path: "cinema-screens/" + slug + "-" + width + ".png", fullPage: true });
    }
    const order = page.getByRole("navigation", { name: "Screening order" });
    const credits = page.getByRole("navigation", { name: "Continue screening" });
    assert.equal(await order.locator('[aria-current="page"]').innerText(), "006");
    await credits.screenshot({ path: "cinema-screens/credits-" + width + ".png" });
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-chemical-conversation#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "007" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/two-letters-apart#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "008" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-second-messenger#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "009" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-art-of-silence#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "010" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/after-the-fade#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "011" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-missing-frame#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "012" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/eight-nanometers#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "013" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-turning-point#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "014" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-tension-between-us#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "015" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-wave-within#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "016" }).waitFor();
    await credits.getByRole("link", { name: /Next/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-audience#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "017" }).waitFor();
    assert.equal(await page.locator("#credits li").count(), 17);
    await page.locator("#credits").getByRole("link", { name: /Return to where it began/ }).press("Enter");
    await page.waitForURL(origin + "/cinema/protein-synthesis-1971#screen");
    await order.locator('[aria-current="page"]').filter({ hasText: "001" }).waitFor();
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-audience#screen");
    await order.getByRole("link", { name: /Film 016/ }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-wave-within#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-tension-between-us#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-turning-point#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/eight-nanometers#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-missing-frame#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/after-the-fade#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-art-of-silence#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-second-messenger#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/two-letters-apart#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-chemical-conversation#screen");
    await credits.getByRole("link", { name: /Previous/i }).press("Enter");
    await page.waitForURL(origin + "/cinema/the-messenger#screen");
    await order.getByRole("link", { name: /Film 003/ }).press("Enter");
    await page.waitForURL(origin + "/cinema/peptide-recognition#screen");
    await page.locator("#screen").getByRole("button", { name: "Play", exact: true }).waitFor();
    assert.equal(await page.locator("#screen input").inputValue(), "0");
    assert.equal(await page.locator("iframe").count(), 0);
    assert.deepEqual(requests, []);
    await page.goto(origin + "/cinema#projection", { waitUntil: "networkidle" });
    const room = page.locator("#projection");
    await room.screenshot({ path: "cinema-screens/projection-" + width + ".png" });
    await room.getByLabel("Projector sound", { exact: true }).check();
    await room.getByRole("button", { name: /Originals only/ }).click();
    await room.locator("[data-caption]").waitFor();
    await room.getByRole("button", { name: "Pause" }).click();
    await room.locator("summary").click();
    await room.getByRole("button", { name: "Seek to 8 seconds" }).click();
    assert.match(await room.locator("[data-caption]").innerText(), /pocket/);
    await room.getByLabel("Captions", { exact: true }).uncheck();
    assert.equal(await room.locator("[data-caption]").count(), 0);
    await room.getByLabel("Captions", { exact: true }).check();
    await room.screenshot({ path: "cinema-screens/projection-player-" + width + ".png" });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), width);
    const seek = room.getByRole("slider");
    await seek.press("End");
    await seek.press("ArrowLeft");
    await room.getByRole("button", { name: "Play", exact: true }).click();
    await room.getByText(/Film 004 · The Molecular Defense/).waitFor({ timeout: 5000 });
    for (const number of ["005", "006", "007"]) {
      await room.getByRole("button", { name: "Next →" }).click();
      await room.getByText(new RegExp("Film " + number + " ·")).waitFor();
    }
    await room.getByRole("button", { name: "Pause" }).click();
    await room.locator("summary").click();
    await room.getByRole("button", { name: "Seek to 10 seconds" }).click();
    assert.match(await room.locator("[data-caption]").innerText(), /vasopressin/);
    await room.screenshot({ path: "cinema-screens/volume-ii-room-" + width + ".png" });
    await room.getByRole("button", { name: "Next →" }).click();
    await room.getByText(/Film 008 · Two Letters Apart/).waitFor();
    await room.locator("[data-caption]").filter({ hasText: "nine residues" }).waitFor();
    await room.getByRole("button", { name: "Next →" }).click();
    await room.getByText(/Film 009 · The Second Messenger/).waitFor();
    await room.locator("[data-caption]").filter({ hasText: "Vasopressin stays outside" }).waitFor();
    await room.getByRole("button", { name: "← Previous" }).click();
    await room.getByText(/Film 008 · Two Letters Apart/).waitFor();
    await room.getByRole("button", { name: "← Previous" }).click();
    await room.getByText(/Film 007 · The Chemical Conversation/).waitFor();
    await room.getByRole("button", { name: "← Previous" }).click();
    await room.getByText(/Film 006 · The Messenger/).waitFor();
    await room.getByRole("button", { name: "Stop", exact: true }).click();
    assert.deepEqual(requests, []);

    // Exercise both archive handoffs without contacting the video provider in CI.
    await page.route("https://www.youtube.com/iframe_api", route => route.fulfill({
      contentType: "application/javascript",
      body: `window.YT = {Player: class {
        constructor(frame, {events}) {
          this.events = events;
          this.time = 0;
          window.endArchive = () => events.onStateChange({data: 0});
          events.onReady({target: this});
        }
        playVideo() { this.events.onStateChange({data: 1}); }
        pauseVideo() { this.events.onStateChange({data: 2}); }
        getCurrentTime() { return this.time; }
        getDuration() { return 900; }
        seekTo(seconds) { this.time = seconds; }
        destroy() {}
      }};
      window.onYouTubeIframeAPIReady();`,
    }));
    await room.getByRole("button", { name: /Signal & Silence/ }).click();
    await room.getByText(/Film 009 · The Second Messenger/).waitFor();
    await room.getByRole("img", { name: /Relative cyclic AMP/ }).waitFor();
    await seek.press("End");
    await seek.press("ArrowLeft");
    await room.getByRole("button", { name: "Play", exact: true }).click();
    await room.getByText(/Film 010 · The Art of Silence/).waitFor({ timeout: 5000 });
    await room.getByRole("button", { name: "Pause" }).click();
    await room.screenshot({ path: "cinema-screens/double-feature-" + width + ".png" });
    await room.getByRole("button", { name: "Finish" }).click();
    await room.getByText(/End of Signal & Silence/).waitFor();
    await room.getByRole("button", { name: /The Signal Trilogy/ }).click();
    await room.getByText(/Film 009 · The Second Messenger/).waitFor();
    await room.getByRole("button", { name: "Next →" }).click();
    await room.getByText(/Film 010 · The Art of Silence/).waitFor();
    await seek.press("End");
    await seek.press("ArrowLeft");
    await room.getByRole("button", { name: "Play", exact: true }).click();
    await room.getByText(/Film 011 · After the Fade/).waitFor({ timeout: 5000 });
    await room.locator("[data-caption]").filter({ hasText: "Look again" }).waitFor();
    await room.getByRole("button", { name: "Finish" }).click();
    await room.getByText(/End of The Signal Trilogy/).waitFor();
    await room.getByRole("button", { name: /Play Volume II/ }).click();
    for (const number of ["007","008","009","010","011","012"]) {
      await room.getByText(new RegExp("Film " + number + " ·")).waitFor();
      if (number !== "012") await room.getByRole("button", { name: "Next →" }).click();
    }
    await room.getByRole("button", { name: "Finish" }).click();
    await room.getByText(/End of Volume II/).waitFor();
    await room.getByRole("button", { name: /A Step and a Turn/ }).click();
    await room.getByText(/Film 013 · Eight Nanometers/).waitFor();
    await room.getByRole("button", { name: "Next →" }).click();
    await room.getByText(/Film 014 · The Turning Point/).waitFor();
    await room.getByRole("button", { name: "Finish" }).click();
    await room.getByText(/End of A Step and a Turn/).waitFor();
    await room.getByRole("button", { name: /The Motor Trilogy/ }).click();
    for (const number of ["013","014","015"]) {
      await room.getByText(new RegExp("Film " + number + " ·")).waitFor();
      if (number !== "015") await room.getByRole("button", { name: "Next →" }).click();
    }
    await room.getByRole("button", { name: "Finish" }).click();
    await room.getByText(/End of the Motor Trilogy/).waitFor();
    await room.getByRole("button", { name: "Play all 17" }).click();
    for (const movie of ["u9dhO0iCLww", "sD6vyfTtE4U"]) {
      await room.locator('iframe[src*="' + movie + '"]').waitFor();
      const notes = room.locator("[data-commentary]");
      if (movie === "u9dhO0iCLww") await notes.getByRole("button", { name: /Director’s commentary/ }).click();
      await notes.getByRole("button", { name: "Freeze frame" }).click();
      const cue = movie === "u9dhO0iCLww" ? "5:00" : "Middle";
      await notes.getByRole("button", { name: cue, exact: true }).click();
      const code = movie === "u9dhO0iCLww" ? "1IBM" : "1VII";
      await notes.getByRole("link", { name: "PDB " + code }).waitFor();
      await notes.getByRole("button", { name: "Resume film" }).click();
      await page.evaluate(() => window.endArchive());
    }
    await room.getByText(/Film 003 · The Art of Recognition/).waitFor();
    await room.locator("[data-commentary]").getByRole("link", { name: "PDB 3IOL" }).waitFor();
    await room.getByRole("button", { name: "Stop", exact: true }).click();
    await page.goto(origin + "/cinema/archives", { waitUntil: "networkidle" });
    const entries = page.locator('section[id^="film-"]');
    assert.equal(await entries.count(), 17);
    assert.equal(await page.locator("iframe").count(), 0);
    assert.equal(await entries.getByText("Viewing guide", { exact: true }).count(), 2);
    assert.equal(await entries.getByText("Descriptive transcript", { exact: true }).count(), 15);
    await page.screenshot({ path: "cinema-screens/archives-" + width + ".png", fullPage: true });
    await page.locator('a[href="#film-003"]').click();
    const record = page.locator("#film-003");
    await record.locator("summary").first().click();
    await record.getByText("00:16", { exact: true }).waitFor();
    await record.locator("summary").last().click();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await record.screenshot({ path: "cinema-screens/archives-entry-" + width + ".png" });
    if (width === 1440) {
      const files = await page.locator('a[download][href^="/cinema-archives/"]').evaluateAll(nodes => nodes.map(a => a.href));
      assert.equal(new Set(files).size, 121);
      assert.equal(files.filter(url => url.endsWith(".svg")).length, 39);
      assert.equal(files.filter(url => url.endsWith(".vtt")).length, 15);
      for (const url of files) {
        const response = await page.request.get(url);
        assert.equal(response.status(), 200, url);
        const content = await response.text();
        assert.doesNotMatch(content, /<script|NaN|undefined/);
        if (url.endsWith(".svg")) assert.match(content, /^<svg .*<title>.+<\/title><desc>.+<\/desc>/s);
        if (url.endsWith("-evidence.txt") && !url.endsWith("volume-ii-evidence.txt")) {
          for (const label of ["OBSERVED","INFERRED","ILLUSTRATED"]) assert.ok(content.includes(label));
        }
        if (url.endsWith("evidence-collection.txt")) assert.equal(content.match(/#lens/g)?.length, 17);
        if (url.endsWith(".vtt")) {
          assert.ok(content.startsWith("WEBVTT"));
          assert.ok(content.includes(url.includes("chemical-conversation")
            ? "00:00:20.000 --> 00:00:30.000" : url.includes("the-audience") ? "00:01:04.000 --> 00:01:12.000" : "00:00:16.000 --> 00:00:24.000"));
        }
        if (url.endsWith(".txt")) assert.match(content, /ProteinPeptide \(2026\)/);
        if (url.endsWith(".ris")) {
          const links = content.match(/^UR  - https:\/\/.+$/gm) ?? [];
          assert.ok(links.length >= 2);
          assert.equal(new Set(links).size, links.length);
          assert.equal(content.match(/^ER  -/gm)?.length, links.length);
        }
      }
    }
    await page.goto(origin + "/cinema/classroom", { waitUntil: "networkidle" });
    const classroom = page.locator("main section");
    assert.equal(await classroom.count(), 15);
    assert.equal(await classroom.locator("article").count(), 32);
    await page.screenshot({ path: "cinema-screens/classroom-" + width + ".png" });
    for (const lesson of await classroom.locator("article").all()) {
      await lesson.locator("fieldset button").first().click();
      await lesson.locator('[role="status"] strong').waitFor();
      const first = await lesson.locator("strong").first().textContent();
      await lesson.locator("fieldset button").last().press("Enter");
      await lesson.locator('[role="status"] strong').filter({ hasText: first === "Correct." ? "Look again." : "Correct." }).waitFor();
      assert.equal(await lesson.locator('button[aria-pressed="true"]').count(), 1);
    }
    const trilogy = page.locator("#trilogy");
    await trilogy.locator("#trilogy-009").getByRole("link", { name: /Next screening/ }).click();
    await page.waitForURL(origin + "/cinema/classroom#trilogy-010");
    const editing = page.locator("#sight");
    await editing.getByText("Read answer key ↓").click();
    await page.locator("#key-sight").waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator("#film-017").screenshot({ path: "cinema-screens/lesson-" + width + ".png" });
    if (width === 1440) {
      await page.evaluate(() => { window.print = () => {}; });
      for (const key of [false, true]) {
        await editing.locator("header").getByRole("button", { name: key ? "Print answer key" : "Print handouts" }).click();
        await page.emulateMedia({ media: "print" });
        assert.equal(await classroom.locator("article:visible").count(), key ? 0 : 2);
        assert.equal(await classroom.locator("aside:visible").count(), key ? 1 : 0);
        assert.equal(await classroom.locator('[role="status"]:visible').count(), 0);
        await page.pdf({ path: "cinema-screens/" + (key ? "key" : "handouts") + ".pdf", format: "Letter",
          margin: { top: "15mm", bottom: "15mm", left: "15mm", right: "15mm" } });
        await page.emulateMedia({ media: "screen" });
        await page.evaluate(() => window.dispatchEvent(new Event("afterprint")));
      }
    }
    assert.equal(await page.locator("#film-003").count(), 1);
    assert.equal(await page.locator("#signals #film-007").count(), 1);
    for (const ref of ["/compounds/desmopressin", "/compounds/oxytocin", "/glossary"]) {
      await page.goto(origin + ref);
      assert.equal(await page.locator('aside a[href="/cinema/the-chemical-conversation#screen"]').count(), 1);
    }
    const premiere = "/cinema/the-chemical-conversation";
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    assert.equal(await page.locator("#volume-one").count(), 1);
    await page.locator("#volume-two").getByRole("link", { name: "Open Film 007" }).click();
    await page.waitForURL(origin + premiere);
    await checkCard(premiere);
    const screen = page.locator("#screen");
    await screen.getByRole("button", { name: "Play film" }).click();
    await screen.getByRole("button", { name: "Pause" }).click();
    await screen.getByRole("button", { name: "Director’s commentary" }).click();
    for (const [i, name] of ["Release", "Recognition", "Response"].entries()) {
      const still = screen.getByRole("button", { name: new RegExp(name) });
      await still.press("Enter");
      assert.equal(await still.getAttribute("aria-pressed"), "true");
      assert.equal(await screen.locator("svg title").textContent(), name);
      assert.equal(await screen.getByRole("link").getAttribute("href"), "#plate-" + (i+1));
      const plate = page.locator("#plate-" + (i+1));
      const file = await plate.locator("a[download]").getAttribute("href");
      const response = await page.request.get(origin + file);
      assert.equal(response.status(), 200);
      const svg = await response.text();
      assert.ok(svg.includes("<title>" + name + "</title>") && svg.endsWith("</svg>"));
      assert.doesNotMatch(svg, /NaN|undefined|<script/);
      await screen.screenshot({ path: "cinema-screens/007-" + name + "-" + width + ".png" });
    }
    await screen.getByRole("slider").press("End");
    await screen.getByRole("button", { name: "Replay" }).click();
    await screen.getByRole("button", { name: "Pause" }).click();
    assert.equal(await screen.locator("svg title").textContent(), "Release");
    await page.locator("#study fieldset button").last().click();
    await page.locator("#study").getByText("Correct.", { exact: true }).waitFor();
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const eighth = "/cinema/two-letters-apart";
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Open Film 008" }).click();
    await page.waitForURL(origin + eighth);
    await checkCard(eighth);
    await screen.getByRole("button", { name: "Play", exact: true }).click();
    await page.waitForFunction(() => document.querySelector("#screen input[type=range]").valueAsNumber > 0);
    await screen.getByRole("button", { name: "Pause" }).click();
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    const track = screen.locator("[data-commentary]");
    for (const [cue, code] of [["0:00", "7RYC"], ["0:08", "7KH0"], ["0:16", "7RYC"]]) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB " + code }).waitFor();
    }
    await screen.getByRole("slider").press("End");
    await screen.screenshot({ path: "cinema-screens/008-" + width + ".png" });
    const comparison = page.locator("#compare");
    const columns = comparison.getByRole("button");
    assert.equal(await columns.count(), 9);
    for (const [row, sequence] of ["CYIQNCPLG", "CYFQNCPRG"].entries()) {
      assert.equal((await comparison.locator("button b:nth-of-type(" + (row+1) + ")").allTextContents()).join(""), sequence);
    }
    assert.deepEqual(await comparison.locator('button[data-change="true"] span').allTextContents(), ["3","8"]);
    for (const [n, term] of [[1,"Cysteine"],[3,"Phenylalanine"],[8,"Arginine"]]) {
      await columns.nth(n-1).press("Enter");
      assert.equal(await columns.nth(n-1).getAttribute("aria-pressed"), "true");
      assert.ok((await comparison.getByRole("status").innerText()).includes(term));
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await comparison.screenshot({ path: "cinema-screens/008-alignment-" + width + ".png" });
    const ninth = "/cinema/the-second-messenger";
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Open Film 009" }).click();
    await page.waitForURL(origin + ninth);
    await checkCard(ninth);
    const pathway = screen.locator("#pathway");
    const buttons = pathway.getByRole("button");
    assert.equal(await buttons.count(), 6);
    await screen.getByRole("button", { name: "Play", exact: true }).click();
    await page.waitForFunction(() => document.querySelector("#screen input[type=range]").valueAsNumber > 0);
    for (const [i, id] of ["7KH0","7KH0","1AZS","1AZS","1RGS","1RGS"].entries()) {
      await buttons.nth(i).press("Enter");
      assert.equal(await screen.getByRole("slider").inputValue(), String(i*4));
      assert.equal(await buttons.nth(i).getAttribute("aria-pressed"), "true");
      await pathway.getByRole("link", { name: new RegExp(id) }).waitFor();
      if (i % 2) await screen.screenshot({ path: "cinema-screens/009-" + i + "-" + width + ".png" });
    }
    await screen.getByRole("slider").press("Home");
    assert.equal(await buttons.first().getAttribute("aria-pressed"), "true");
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [cue, code] of [["0:00", "1AZS"], ["0:08", "1AZS"], ["0:16", "1RGS"]]) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB " + code }).waitFor();
    }
    assert.equal(await buttons.nth(4).getAttribute("aria-pressed"), "true");
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    const tenth = "/cinema/the-art-of-silence";
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Open Film 010" }).click();
    await page.waitForURL(origin + tenth);
    await checkCard(tenth);
    const decay = screen.locator("#decay");
    const values = decay.locator("b");
    const filmTime = screen.getByRole("slider", { name: "Film position" });
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [i,cue] of ["0:00","0:08","0:16"].entries()) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB 1PTW" }).waitFor();
      assert.equal(await filmTime.inputValue(), String(i*8));
    }
    await filmTime.press("End");
    assert.deepEqual(await values.allTextContents(), ["1.30","0.18","0.18"]);
    await decay.getByRole("slider", { name: "Clearance throughout" }).press("Home");
    assert.deepEqual(await values.allTextContents(), ["3.00","3.00","3.00"]);
    await decay.getByRole("slider", { name: "Production during 009" }).press("Home");
    assert.deepEqual(await values.allTextContents(), ["0.00","0.00","0.00"]);
    await decay.getByRole("button", { name: "Reset model" }).click();
    await filmTime.press("Home");
    assert.deepEqual(await values.allTextContents(), ["1.30","1.30","0.18"]);
    await screen.screenshot({ path: "cinema-screens/010-" + width + ".png" });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await filmTime.press("End");
    const lastFrame = await screen.locator("svg[viewBox='0 0 960 540']").first().innerHTML();
    const eleventh = "/cinema/after-the-fade";
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Open Film 011" }).click();
    await page.waitForURL(origin + eleventh);
    await checkCard(eleventh);
    assert.equal(await screen.locator("svg[viewBox='0 0 960 540']").first().innerHTML(), lastFrame);
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [cue, code] of [["0:00","7KH0"],["0:08","7R0C"],["0:16","7KH0"]]) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB " + code }).waitFor();
    }
    await filmTime.press("End");
    await screen.screenshot({ path: "cinema-screens/011-" + width + ".png" });
    const partners = page.locator("#partners");
    for (const [name, id] of [["Gs","7KH0"],["β-arrestin 1","7R0C"]]) {
      const choice = partners.getByRole("button", { name, exact: true });
      await choice.press("Enter");
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
      assert.equal(await partners.getByRole("link", { name: /Evidence/ }).getAttribute("href"), "#model-" + id);
      assert.equal(await partners.getByRole("link", { name: /Rotate/ }).getAttribute("href"), "https://www.rcsb.org/3d-view/" + id);
    }
    await partners.getByRole("button", { name: "Side by side" }).click();
    await partners.locator("summary").click();
    await partners.screenshot({ path: "cinema-screens/partners-" + width + ".png" });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator("#lens").getByRole("button", { name: "Observed" }).waitFor();
    const finale = "/cinema/the-missing-frame";
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.locator("#edition").screenshot({ path: "cinema-screens/edition-" + width + ".png" });
    await page.getByRole("link", { name: "Open Film 012" }).click();
    await page.waitForURL(origin + finale);
    await checkCard(finale);
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [cue, code] of [["0:00","7KH0"],["0:08","7R0C"],["0:16","7KH0"]]) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB " + code }).waitFor();
    }
    await screen.screenshot({ path: "cinema-screens/012-" + width + ".png" });
    const lens = page.locator("#lens");
    for (const [name, label] of [["Observed","PDB 7KH0"],["Inferred","Sustained signaling · 2025"],["Illustrated","Replay Film 011"]]) {
      const choice = lens.getByRole("button", { name, exact: true });
      await choice.press("Enter");
      assert.equal(await choice.getAttribute("aria-pressed"), "true");
      await lens.getByRole("link", { name: label }).waitFor();
    }
    const timing = lens.getByRole("slider");
    await timing.press("End");
    assert.equal(await timing.inputValue(), "100");
    await timing.press("Home");
    assert.equal(await timing.inputValue(), "0");
    await lens.screenshot({ path: "cinema-screens/lens-" + width + ".png" });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await lens.getByRole("link", { name: /The Cutting Room/ }).click();
    await page.waitForURL(origin + "/cinema/cutting-room#film-012");
    const picker = page.getByRole("navigation", { name: "Choose a film" });
    await picker.locator('#film-012[aria-current="location"]').waitFor();
    assert.equal(await picker.getByRole("link").count(), 17);
    const questions = new Set();
    for (let i = 1; i <= 17; i++) {
      const number = String(i).padStart(3, "0");
      await picker.locator("#film-" + number).press("Enter");
      await lens.getByText("Evidence Lens / Film " + number).waitFor();
      questions.add(await lens.locator("h2").innerText());
      const cardPath = await lens.getByRole("link", { name: /Evidence card/ }).getAttribute("href");
      const filmPath = await lens.getByRole("link", { name: /Screen film/ }).getAttribute("href");
      assert.equal(cardPath, filmPath.replace("/cinema/", "/cinema-archives/").replace("#screen", "-evidence.txt"));
      if (width === 1440) {
        const html = await (await page.request.get(origin + filmPath)).text();
        assert.ok(html.includes('id="lens"') && html.includes(cardPath), filmPath);
      }
      for (const name of ["Inferred", "Illustrated"]) {
        const button = lens.getByRole("button", { name, exact: true });
        await button.press("Enter");
        assert.equal(await button.getAttribute("aria-pressed"), "true");
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      if (i === 5) {
        await lens.getByRole("combobox", { name: "Speed" }).selectOption("2");
        await lens.getByRole("button", { name: "Reverse" }).click();
        await lens.getByRole("button", { name: "Play edit" }).click();
        await page.waitForFunction(() => document.querySelector("#lens input").valueAsNumber < 50);
        await lens.getByRole("button", { name: "Pause edit" }).click();
        await lens.screenshot({ path: "cinema-screens/cutting-room-" + width + ".png" });
      }
      await lens.getByRole("button", { name: "Show only what we know" }).click();
      assert.equal(await lens.getByRole("img").count(), 0);
      assert.equal(await lens.getByRole("slider").count(), 0);
      await lens.getByText("Source record", { exact: true }).waitFor();
      await lens.getByRole("button", { name: "Restore diagram" }).click();
      await lens.getByRole("img").waitFor();
    }
    assert.equal(questions.size, 17);
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.locator("#volume-three").screenshot({ path: "cinema-screens/volume-three-" + width + ".png" });
    await page.getByRole("link", { name: "Open Film 013" }).click();
    await page.waitForURL(origin + "/cinema/eight-nanometers");
    await checkCard("/cinema/eight-nanometers");
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [i,cue] of ["0:00","0:08","0:16"].entries()) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB 3J8Y" }).waitFor();
      assert.equal(await filmTime.inputValue(), String(i*8));
    }
    await filmTime.press("End");
    await screen.screenshot({ path: "cinema-screens/013-" + width + ".png" });
    const explorer = page.locator("#motor");
    const control = name => explorer.getByRole("button", { name });
    const reading = () => explorer.locator("output").innerText();
    assert.ok(await control(/Back/).isDisabled());
    await control(/Step forward/).press("Enter");
    assert.match(await reading(), /16\.6 nm this step/);
    await control("Motor center").click();
    assert.match(await reading(), /8\.3 nm this step/);
    await control("Head A").click();
    await control("Inchworm").click();
    assert.match(await reading(), /8\.3 nm this step/);
    await control("Hand-over-hand").click();
    await control(/Step forward/).click();
    assert.match(await reading(), /0\.0 nm this step · 16\.6 nm total/);
    await control(/Back/).click();
    assert.match(await reading(), /Step 1 of 6/);
    await explorer.screenshot({ path: "cinema-screens/motor-" + width + ".png" });
    for (let i = 1; i < 6; i++) await control(/Step forward/).click();
    assert.ok(await control(/Step forward/).isDisabled());
    await control("Reset").click();
    assert.ok(await control(/Back/).isDisabled());
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await explorer.getByRole("link", { name: /Explore Film 014/ }).click();
    await page.waitForURL(origin + "/cinema/the-turning-point#rotor");
    await checkCard("/cinema/the-turning-point");
    const dial = page.locator("#rotor");
    const turn = dial.getByRole("button", { name: /Turn 120/ });
    const dialReading = () => dial.locator("output").innerText();
    await turn.press("Enter");
    assert.match(await dialReading(), /120° clockwise · 1 of 3 · ATP made/);
    await dial.getByRole("button", { name: "1997 experiment" }).click();
    assert.match(await dialReading(), /120° counterclockwise · 1 of 3 · ATP spent/);
    await dial.screenshot({ path: "cinema-screens/rotor-" + width + ".png" });
    await turn.click();
    await turn.click();
    assert.ok(await turn.isDisabled());
    assert.match(await dialReading(), /360° counterclockwise/);
    await dial.getByRole("button", { name: /Back/ }).click();
    assert.match(await dialReading(), /240° counterclockwise/);
    await dial.getByRole("button", { name: "Reset" }).click();
    assert.ok(await dial.getByRole("button", { name: /Back/ }).isDisabled());
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [i,cue] of ["0:00","0:08","0:16"].entries()) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB 6OQR" }).waitFor();
      assert.equal(await filmTime.inputValue(), String(i*8));
    }
    await screen.screenshot({ path: "cinema-screens/014-" + width + ".png" });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Open Film 015" }).click();
    await page.waitForURL(origin + "/cinema/the-tension-between-us");
    await checkCard("/cinema/the-tension-between-us");
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [i,cue] of ["0:00","0:08","0:16"].entries()) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB 5H53" }).waitFor();
      assert.equal(await filmTime.inputValue(), String(i*8));
    }
    await filmTime.press("End");
    await screen.screenshot({ path: "cinema-screens/015-" + width + ".png" });
    const trap = page.locator("#force");
    const chooseTrap = name => trap.getByRole("button", { name, exact: true }).press("Enter");
    const measurement = () => trap.locator("output").innerText();
    await chooseTrap("Bind");
    assert.match(await measurement(), /grips actin/);
    await chooseTrap("Pull");
    assert.match(await measurement(), /11 nm/);
    await trap.getByRole("img", { name: /move right/ }).waitFor();
    await chooseTrap("Isometric");
    assert.match(await measurement(), /3–4 pN/);
    await trap.getByRole("img", { name: /nearly still/ }).waitFor();
    await trap.screenshot({ path: "cinema-screens/force-" + width + ".png" });
    await chooseTrap("Approach");
    assert.doesNotMatch(await measurement(), /pN|nm/);
    await chooseTrap("Low load");
    await chooseTrap("Pull");
    assert.match(await measurement(), /11 nm/);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Open Film 016" }).click();
    await page.waitForURL(origin + "/cinema/the-wave-within");
    await checkCard("/cinema/the-wave-within");
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [i,cue] of ["0:00","0:08","0:16"].entries()) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB 7KZM" }).waitFor();
      assert.equal(await filmTime.inputValue(), String(i*8));
    }
    await filmTime.press("End");
    await screen.screenshot({ path: "cinema-screens/016-" + width + ".png" });
    const wave = page.locator("#wave");
    const cycle = wave.getByRole("slider", { name: "Cycle phase" });
    const halfCycle = wave.getByRole("button", { name: /Half cycle/ });
    await wave.getByRole("button", { name: "Free sliding" }).press("Enter");
    assert.match(await wave.locator("output").innerText(), /Lower mark leads/);
    await halfCycle.click();
    assert.match(await wave.locator("output").innerText(), /Upper mark leads/);
    await wave.getByRole("button", { name: "Linked bundle" }).click();
    assert.equal(await cycle.inputValue(), "75");
    await wave.getByRole("checkbox").uncheck();
    await wave.getByRole("img", { name: /Motor symbols hidden/ }).waitFor();
    await wave.getByRole("checkbox").check();
    await cycle.press("Home");
    await cycle.press("ArrowRight");
    assert.equal(await cycle.inputValue(), "1");
    await wave.getByRole("button", { name: "Reset phase" }).click();
    assert.equal(await cycle.inputValue(), "25");
    await wave.screenshot({ path: "cinema-screens/wave-" + width + ".png" });
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto(origin + "/cinema", { waitUntil: "networkidle" });
    await page.getByRole("link", { name: "Open Film 017" }).click();
    await page.waitForURL(origin + "/cinema/the-audience");
    await checkCard("/cinema/the-audience");
    const score = screen.getByRole("checkbox", { name: /Original score/ });
    assert.equal(await screen.locator("audio").count(), 0);
    await score.check();
    assert.equal(await screen.locator("audio").getAttribute("src"), "/cinema/afterimage.m4a");
    const recording = await page.request.get(origin + "/cinema/afterimage.m4a");
    assert.equal(recording.status(), 200);
    assert.equal((await recording.body()).toString("ascii",4,8),"ftyp");
    const audio = screen.locator("audio");
    if (await audio.evaluate(el => Boolean(el.canPlayType('audio/mp4; codecs="mp4a.40.2"')))) {
      await screen.getByRole("button", { name: "Play", exact: true }).click();
      await page.waitForFunction(() => document.querySelector("#screen audio")?.played.length > 0);
      await screen.getByRole("button", { name: "Pause", exact: true }).click();
      await page.waitForFunction(() => document.querySelector("#screen audio")?.paused);
      assert.ok(await audio.evaluate(el => Math.abs(el.duration - 72) < .2));
    }
    await score.uncheck();
    await screen.getByRole("button", { name: /Director’s commentary/ }).click();
    for (const [i,cue] of ["0:00","0:08","0:16","0:24","0:32","0:40","0:48","0:56","1:04"].entries()) {
      await track.getByRole("button", { name: cue, exact: true }).click();
      await track.getByRole("link", { name: "PDB " + (i<4 ? "1F88" : "3PXO") }).waitFor();
      assert.equal(await filmTime.inputValue(), String(i*8));
    }
    await filmTime.press("End");
    await screen.getByRole("link", { name: /Closing credits/ }).waitFor();
    await screen.screenshot({ path: "cinema-screens/017-" + width + ".png" });
    const studyLight = page.locator("#photon");
    for (const name of ["Chain","Tether","Photon","Signal","Vision"]) {
      const button = studyLight.getByRole("button", { name, exact: true });
      await button.press("Enter");
      assert.equal(await button.getAttribute("aria-pressed"), "true");
      if (name === "Photon") await studyLight.screenshot({ path: "cinema-screens/photon-" + width + ".png" });
    }
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.close();
  }
} finally {
  await browser.close();
}
