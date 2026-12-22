// Run against a local static export only. See REVIEW.md for setup.
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test, before, after } from "node:test";
import { readFileSync } from "node:fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const base = "http://127.0.0.1:8080";
const practice = base + "/practice/";
const noon = new Date("2026-12-21T12:00:00Z");
const errors = [];
let browser;
before(async () => {
  browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
});
after(async () => {
  await browser.close();
  assert.deepEqual(errors, [], "browser or hydration errors");
});

async function session(t, { time = noon, init, path = practice } = {}) {
  const ctx = await browser.newContext({ serviceWorkers: "block", viewport: { width: 390, height: 844 } });
  t.after(() => ctx.close());
  await ctx.route("**/*", (r) =>
    r
      .request()
      .url()
      .startsWith(base + "/")
      ? r.continue()
      : r.abort(),
  );
  ctx.on("page", (p) => {
    p.setDefaultTimeout(7000);
    p.on("pageerror", (e) => errors.push(e.stack || e.message));
    p.on("console", (m) => {
      if (/hydrati|Minified React error/i.test(m.text())) errors.push(m.text());
    });
  });
  if (init) await ctx.addInitScript(`if(location.origin === "${base}") (${init.toString()})();`);
  const p = await ctx.newPage();
  await p.clock.setFixedTime(time);
  await p.goto(path);
  return p;
}

const click = (p, name) => p.getByRole("button", { name, exact: true }).click();
const see = (p, text) => p.getByText(text, { exact: false }).first().waitFor();
const stats = (p) => p.locator("dl dd").allTextContents();
async function finish(p) {
  await click(p, "Show solution");
  await click(p, "Next word");
  await click(p, "Show solution");
  await click(p, "Next word");
  await click(p, "Show solution");
}

test("server markup, rapid submit, reload at each stage, cross-tab, denied clipboard, confirmed clear", async (t) => {
  const html = readFileSync("out/practice/index.html", "utf8");
  assert.match(html, /Five free printable anagrams/);
  assert.doesNotMatch(html, /name="guess"/);
  const p = await session(t, {
    init: () => Object.defineProperty(navigator, "clipboard", { value: undefined }),
  });
  const input = p.getByLabel("Your answer");
  await input.waitFor();
  assert.deepEqual(await stats(p), ["0", "0", "0"]);
  assert.equal(await p.locator("ol time").count(), 7);
  await input.fill("wrong");
  await click(p, "Check");
  await see(p, "Try again");
  await input.fill("kite");
  await p.locator("form").evaluate((f) => {
    f.requestSubmit();
    f.requestSubmit();
  });
  await see(p, "Correct!");
  await click(p, "Next word");
  await p.reload();
  await see(p, "Word 2 of 3");
  await click(p, "Show solution");
  await p.reload();
  await see(p, "Answer revealed · LIGHT");
  const q = await p.context().newPage();
  await q.clock.setFixedTime(noon);
  await q.goto(practice);
  await see(q, "Answer revealed · LIGHT");
  await click(q, "Next word");
  await see(p, "Word 3 of 3");
  await click(p, "Show solution");
  await see(q, "See score");
  assert.deepEqual(await stats(q), ["1", "1", "1"]);
  await click(q, "See score");
  await see(p, "Round complete");
  await p.reload();
  await see(p, "You solved 1 of 3");
  await click(p, "Copy score and challenge link");
  const shared = await p.getByText(/Copy manually/).innerText();
  assert.match(shared, /1\/3.*#day-20808/);
  assert.doesNotMatch(shared, /KITE|LIGHT|FOREST/i);
  await q.evaluate(() =>
    localStorage.setItem(
      "wf-daily:v1:20808:1",
      JSON.stringify({ index: 0, results: [false], credited: false }),
    ),
  );
  await p.reload();
  await see(p, "You solved 1 of 3");
  await p.getByText(/Score history & saved/).click();
  p.once("dialog", (d) => d.dismiss());
  await click(p, "Clear game history");
  await see(p, "Round complete");
  await p.evaluate(() => localStorage.setItem("wf-theme", "dark"));
  p.once("dialog", (d) => d.accept());
  await click(p, "Clear game history");
  await see(q, "Word 1 of 3");
  assert.equal(await p.evaluate(() => localStorage.getItem("wf-theme")), "dark");
  assert.deepEqual(await stats(p), ["0", "0", "0"]);
});

test("suspended tab rejects stale move, historical round stays pinned, return restores today", async (t) => {
  const p = await session(t);
  await see(p, "Word 1 of 3");
  await p.clock.setFixedTime(new Date("2026-12-22T01:00Z"));
  await p.getByText("Show solution").evaluate((b) => b.click());
  await see(p, "2026-12-22");
  assert.equal(
    await p.evaluate(() => Object.keys(localStorage).filter((k) => k.startsWith("wf-daily")).length),
    0,
  );
  await p.evaluate(() => (location.hash = "day-20808"));
  await see(p, "Past challenge");
  await finish(p);
  assert.deepEqual(await stats(p), ["0", "0", "0"]);
  await p.clock.setFixedTime(new Date("2026-12-23T01:00Z"));
  await p.evaluate(() => window.dispatchEvent(new Event("pageshow")));
  await see(p, "2026-12-21");
  await p.getByText(/Return to today/).click();
  await see(p, "2026-12-23");
  await see(p, "Word 1 of 3");
  for (const event of ["focus", "visibilitychange", "pageshow"]) {
    const next = new Date((await p.evaluate(() => Date.now())) + 86400000);
    await p.clock.setFixedTime(next);
    await p.evaluate(
      (e) => (e === "visibilitychange" ? document : window).dispatchEvent(new Event(e)),
      event,
    );
    await see(p, next.toISOString().slice(0, 10));
  }
});

test("midnight timer rolls unpinned page and keeps yesterday active", async (t) => {
  const p = await session(t);
  await finish(p);
  await p.clock.install({ time: new Date("2026-12-21T23:59:30Z") });
  await p.reload();
  await see(p, "See score");
  await p.clock.fastForward(32000);
  await see(p, "2026-12-22");
  await see(p, "Word 1 of 3");
  assert.deepEqual(await stats(p), ["1", "1", "1"]);
  await finish(p);
  assert.deepEqual(await stats(p), ["2", "2", "2"]);
});

for (const [name, init] of [
  [
    "disabled",
    () =>
      Object.defineProperty(window, "localStorage", {
        get() {
          throw new DOMException("denied", "SecurityError");
        },
      }),
  ],
  [
    "quota",
    () => {
      Storage.prototype.setItem = () => {
        throw new DOMException("full", "QuotaExceededError");
      };
    },
  ],
  [
    "corrupt",
    () => {
      localStorage.setItem("wf-daily:v1:20808:6", "{");
      localStorage.setItem("wf-daily:v1:20808:5", "[]");
    },
  ],
])
  test("playable with storage " + name, async (t) => {
    const p = await session(t, { init });
    await finish(p);
    await click(p, "See score");
    await see(p, "You solved 0 of 3");
    if (name !== "corrupt")
      await p
        .getByRole("alert")
        .filter({ hasText: /Storage unavailable|Unable to save/ })
        .waitFor();
  });

test("mobile and desktop widths, accessible controls, themes, rack search and shop links", async (t) => {
  const p = await session(t);
  for (const route of ["/practice/", "/", "/unscramble/"]) {
    await p.goto(base + route);
    if (route === "/practice/") await see(p, "Word 1 of 3");
    else {
      await p.getByRole("button", { name: "Sort by score" }).first().waitFor();
      await p.getByText("Loading dictionary…", { exact: true }).first().waitFor({ state: "hidden" });
      assert.equal(await p.locator('aside a[href="/store/anagrams/"]').count(), 1);
    }
    for (const width of [320, 360, 390, 768, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
        route + " overflow at " + width,
      );
      if (route === "/practice/") {
        const targets = p
          .locator("main > section:first-of-type")
          .locator("button:visible,input:visible,summary:visible");
        assert.ok((await targets.count()) >= 5);
        assert.ok(
          await targets.evaluateAll((els) => els.every((e) => e.offsetWidth >= 44 && e.offsetHeight >= 44)),
        );
      }
    }
    await p.setViewportSize({ width: 320, height: 844 });
    await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    for (const theme of ["light", "dark"]) {
      await p.evaluate((t) => document.documentElement.classList.toggle("dark", t === "dark"), theme);
      await p.evaluate(() =>
        Promise.all(
          document
            .getAnimations()
            .filter((a) => a instanceof CSSTransition)
            .map((a) => a.finished.catch(() => {})),
        ),
      );
      const issues = await p.evaluate(async () =>
        (
          await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
          })
        ).violations.map((v) => [v.id, v.nodes[0].html, v.nodes[0].failureSummary]),
      );
      assert.deepEqual(issues, [], route + " " + theme);
    }
    if (route === "/unscramble/") {
      await p.getByLabel("Letters to unscramble").fill("listen");
      await see(p, "90 words found");
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
    }
  }
});

test("five shop prices, samples, confirmation and manual UPI details", async (t) => {
  const p = await session(t);
  for (const [slug, amount] of Object.entries({
    practice: 299,
    search: 149,
    cross: 199,
    vocabulary: 99,
    anagrams: 299,
    collection: 599,
  })) {
    const path = slug === "practice" ? "/practice/" : "/store/" + slug + "/";
    await p.goto(base + path);
    const pay = p.locator('a[href^="upi:"]');
    assert.equal(await pay.isVisible(), false);
    await p.locator("summary").filter({ hasText: "I have confirmation" }).click();
    assert.ok(await pay.isVisible());
    const url = new URL(await pay.getAttribute("href"));
    assert.equal(url.searchParams.get("am"), amount + ".00");
    assert.equal(url.searchParams.get("pa"), "anamay2005@okicici");
    assert.equal(url.searchParams.get("cu"), "INR");
    assert.ok((await p.locator('a[href^="mailto:tripathy.anamay23@gmail.com"]').count()) >= 2);
    if (slug !== "collection") {
      const sample = await p.locator("a[download]").first().getAttribute("href");
      assert.equal(sample, "/samples/" + (slug === "practice" ? "anagrams" : slug) + ".pdf");
      assert.equal(
        readFileSync("out" + sample)
          .subarray(0, 4)
          .toString(),
        "%PDF",
      );
    }
  }
});

test("hash selection, widest rack and clipboard success without spoilers", async (t) => {
  const p = await session(t, {
    path: practice + "#day-99999",
    init: () => {
      Object.defineProperty(navigator, "clipboard", {
        value: {
          async writeText(text) {
            window.copied = text;
          },
        },
      });
    },
  });
  await see(p, "Today’s round");
  await p.setViewportSize({ width: 320, height: 640 });
  await p.evaluate(() => (location.hash = "day-00023"));
  await see(p, "Past challenge");
  for (let i = 0; i < 2; i++) {
    await click(p, "Show solution");
    await click(p, "Next word");
  }
  assert.equal(await p.getByRole("group", { name: /^[A-Z]( [A-Z]){6}$/ }).count(), 1);
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
  await click(p, "Show solution");
  await click(p, "Copy score and challenge link");
  await see(p, "Copied!");
  assert.match(await p.evaluate(() => window.copied), /0\/3.*#day-00023$/);
  assert.deepEqual(await stats(p), ["0", "0", "0"]);
  await p.evaluate(() => (location.hash = "invalid"));
  await see(p, "Today’s round");
});

test("keyboard focus, repeated reveal, spoiler-free stored progress and contact", async (t) => {
  const p = await session(t);
  const input = p.getByLabel("Your answer");
  await input.fill("kite");
  await input.press("Enter");
  await see(p, "Correct!");
  await p.waitForFunction(() => document.activeElement?.textContent === "Next word");
  await p.keyboard.press("Enter");
  await see(p, "Word 2 of 3");
  await p.waitForFunction(() => document.activeElement?.getAttribute("name") === "guess");
  await p.getByText("Show solution").evaluate((button) => {
    button.click();
    button.click();
  });
  await see(p, "Answer revealed");
  const saved = await p.evaluate(() =>
    Object.entries(localStorage).filter(([k]) => k.startsWith("wf-daily:")),
  );
  assert.equal(saved.length, 1);
  assert.deepEqual(JSON.parse(saved[0][1]), { index: 1, results: [true, false], credited: false });
  await p.goto(base + "/contact/");
  assert.ok(await p.locator('a[href="mailto:tripathy.anamay23@gmail.com"]').first().isVisible());
});

test("printables and instructional content are available without JavaScript", async (t) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false, serviceWorkers: "block" });
  t.after(() => ctx.close());
  await ctx.route("**/*", (r) =>
    r
      .request()
      .url()
      .startsWith(base + "/")
      ? r.continue()
      : r.abort(),
  );
  const p = await ctx.newPage();
  await p.goto(practice);
  assert.equal(await p.getByText("Reveal answer", { exact: true }).count(), 5);
  assert.match(await p.locator("main").innerText(), /Enable JavaScript to play/);
  await p.goto(base + "/unscramble/");
  assert.ok(await p.getByText("How to solve a rack with a blank").isVisible());
  await p.goto(base + "/");
  assert.ok(await p.getByText("Which word tool fits your puzzle?").isVisible());
});

for (const route of ["/", "/unscramble/", "/practice/"]) {
  test("first visit supports an offline reload on " + route, async (t) => {
    // Keep service workers enabled and use a clean profile for each URL.
    const ctx = await browser.newContext({ viewport: { width: 360, height: 800 } });
    t.after(() => ctx.close());
    await ctx.route("**/*", (r) =>
      r
        .request()
        .url()
        .startsWith(base + "/")
        ? r.continue()
        : r.abort(),
    );
    const p = await ctx.newPage();
    p.setDefaultTimeout(20000);
    await p.goto(base + route);
    // Wait for the actual Cache Storage writes, not just worker activation.
    await p.evaluate(async () => {
      const paths = [location.pathname];
      if (location.pathname !== "/practice/") paths.push("/data/enable.json?v=1");
      const deadline = Date.now() + 20000;
      for (const path of paths) {
        while (!navigator.serviceWorker.controller || !(await caches.match(path))) {
          if (Date.now() > deadline) throw new Error("Offline cache missing " + path);
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
      }
    });
    if (route === "/practice/") {
      await click(p, "Show solution");
      await see(p, "Answer revealed");
    } else {
      await p.getByText("Loading dictionary…", { exact: true }).first().waitFor({ state: "hidden" });
    }
    await ctx.setOffline(true);
    const response = await p.reload();
    assert.equal(response.fromServiceWorker(), true);
    assert.equal(
      await p.locator('link[rel="canonical"]').getAttribute("href"),
      "https://wordforge.in" + route,
    );
    if (route === "/practice/") {
      await see(p, "Answer revealed");
      await click(p, "Next word");
      await see(p, "Word 2 of 3");
    } else {
      await p.getByText("Loading dictionary…", { exact: true }).first().waitFor({ state: "hidden" });
      await p.getByLabel("Letters to unscramble").fill("listen");
      await see(p, "90 words found");
    }
    const cached = await p.evaluate(async () => {
      const cachesByName = await Promise.all((await caches.keys()).map((name) => caches.open(name)));
      return (await Promise.all(cachesByName.map((cache) => cache.keys()))).flat().map((req) => req.url);
    });
    assert.ok(cached.every((url) => url.startsWith(base + "/")));
    assert.ok(!cached.some((url) => url.includes("listen") || url.includes("day-")));
  });
}

test("homepage markup, tool navigation, free sample sizes, custom enquiries and buying guide", async (t) => {
  const p = await session(t, { path: base + "/" });
  const footer = p.locator('nav[aria-label="Footer"] a');
  const links = () => footer.evaluateAll((nodes) => nodes.map((node) => node.getAttribute("href")));
  const home = await links();
  assert.ok(home.includes("/crossword-solver/") && home.includes("/store/"));
  assert.equal(new Set(home).size, home.length);
  const questions = await p.locator("#faq summary").allTextContents();
  assert.equal(questions.length, 10);
  const faq = JSON.parse(await p.locator('#faq script[type="application/ld+json"]').textContent());
  assert.deepEqual(
    faq.mainEntity.map((item) => item.name),
    questions,
  );
  assert.match(faq.mainEntity.find((item) => item.name.includes("crossword")).acceptedAnswer.text, /_A_I_/);
  assert.ok(
    await p.evaluate(
      () =>
        document
          .querySelector("aside #printable-title")
          .compareDocumentPosition(document.querySelector('img[src="/support-upi.png"]')) &
        Node.DOCUMENT_POSITION_FOLLOWING,
    ),
  );
  for (const route of [
    "/store/",
    "/practice/",
    "/contact/",
    "/best-scrabble-sets/",
    "/word-finder/",
    "/jumble-solver/",
    "/crossword-solver/",
  ]) {
    await p.goto(base + route);
    assert.deepEqual(await links(), home);
    for (const width of [320, 360, 390, 768, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      assert.equal(
        await p.evaluate(() => document.documentElement.scrollWidth),
        width,
        route + " overflow at " + width,
      );
    }
    if (route === "/store/") {
      const urls = await p
        .locator("a[download]")
        .evaluateAll((nodes) => nodes.map((a) => a.getAttribute("href")));
      for (const slug of ["search", "cross", "vocabulary", "anagrams"]) {
        for (const suffix of ["", "-letter"]) {
          const path = "/samples/" + slug + suffix + ".pdf";
          assert.ok(urls.includes(path));
          assert.equal(
            readFileSync("out" + path)
              .subarray(0, 4)
              .toString(),
            "%PDF",
          );
        }
      }
      const mail = new URL(await p.locator("#custom a").getAttribute("href"));
      assert.equal(mail.protocol, "mailto:");
      assert.equal(mail.pathname, "tripathy.anamay23@gmail.com");
      assert.match(mail.searchParams.get("body"), /Paper size/);
      assert.equal(await p.locator('#custom a[href^="upi:"]').count(), 0);
    }
    if (route === "/best-scrabble-sets/") {
      assert.match(await p.title(), /Buying Guide/);
      assert.doesNotMatch(await p.locator("main").innerText(), /Required for tournament play/i);
      assert.equal(await p.locator('a[rel~="sponsored"][href^="https://www.amazon.in/s?"]').count(), 6);
    }
  }
});

test("worked examples match the actual word finder, jumble and crossword results", async (t) => {
  const p = await session(t, { path: base + "/word-finder/" });
  await see(p, "Set at least one filter");
  const tile = (word) => p.locator('[title="Click to copy ' + word + '"]');
  for (const [field, value] of [
    ["Starts with", "re"],
    ["Ends with", "ing"],
    ["Minimum length", "7"],
    ["Maximum length", "7"],
  ]) {
    await p.getByLabel(field, { exact: true }).fill(value);
  }
  await tile("READING").waitFor();
  await tile("REARING").waitFor();
  await p.getByLabel("Contains", { exact: true }).fill("ad");
  await tile("REARING").waitFor({ state: "hidden" });
  await tile("READING").waitFor();
  await p.goto(base + "/jumble-solver/");
  await p.getByText("ecriamce", { exact: true }).click();
  await p.getByRole("tab", { name: /^5-Letter/ }).click();
  await tile("CREAM").waitFor();
  await p.goto(base + "/crossword-solver/");
  await p.getByText("_a_i_", { exact: true }).click();
  for (const word of ["RADIO", "BASIN", "CABIN"]) await tile(word).waitFor();
  assert.equal(await tile("TRAIN").count(), 0);
  await p.getByLabel("Crossword pattern").fill("_____");
  await see(p, "First 300 matches");
  assert.equal(await p.locator('button[title^="Click to copy "]').count(), 300);
});

test("ladder validates letters, restores a completed day, shares without answers and pins a past round", async (t) => {
  const { ladder } = await import("../src/lib/wordforge/ladder.ts");
  const p = await session(t, {
    path: base + "/word-ladder/",
    init: () =>
      Object.defineProperty(navigator, "share", {
        value: (data) => {
          window.shareData = data;
        },
      }),
  });
  const path = ladder(20808);
  const enter = async (word) => {
    await p.getByLabel("Next four-letter word").fill(word);
    await click(p, "Add word");
  };
  await enter("zzzz");
  await see(p, "Change exactly one");
  await click(p, "Get a hint");
  await see(p, "Try " + path[1].toUpperCase() + " next");
  await enter(path[1]);
  await click(p, "Undo");
  for (const word of path.slice(1)) await enter(word);
  await see(p, "Ladder complete!");
  await p.reload();
  await see(p, "Ladder complete!");
  await click(p, "Share");
  const shared = await p.evaluate(() => window.shareData);
  assert.match(shared.url, /word-ladder\/#day-20808$/);
  assert.ok(!shared.text.includes(path[1].toUpperCase()));
  const whatsApp = new URL(await p.getByRole("link", { name: "WhatsApp" }).getAttribute("href"));
  assert.equal(whatsApp.hostname, "wa.me");
  assert.equal(whatsApp.searchParams.get("text"), shared.text + " " + shared.url);
  const download = p.waitForEvent("download");
  await click(p, "Save scorecard");
  const png = readFileSync(await (await download).path());
  assert.equal(png.readUInt32BE(16), 1080);
  await p.clock.setFixedTime(new Date("2026-12-22T00:05:00Z"));
  await p.evaluate(() => window.dispatchEvent(new Event("pageshow")));
  await see(p, "2026-12-22");
  await p.goto(base + "/word-ladder/#day-20808");
  await see(p, "Past ladder");
  await p.getByRole("link", { name: "Return to today’s ladder" }).click();
  await see(p, "2026-12-22");
  p.once("dialog", (d) => d.accept());
  await click(p, "Clear saved ladder");
  await p.waitForFunction(() => !localStorage.getItem("wf-ladder:v1"));
});

test("custom rack, two players, duplicate protection, delayed timeout and quiz", async (t) => {
  const p = await session(t, { path: base + "/word-games/" });
  await see(p, "Start 60 seconds");
  await p.getByText("Create a custom rack").click();
  await p.getByLabel("Custom word").fill("listen");
  await click(p, "Use rack");
  await p.waitForURL("**/#rack-eilnst");
  await p.getByRole("checkbox").check();
  await click(p, "Start player 1");
  const enter = async (w) => {
    await p.getByLabel("Sprint word").fill(w);
    await click(p, "Add");
  };
  await enter("silent");
  await see(p, "SILENT counted");
  await enter("silent");
  await see(p, "Already counted");
  await click(p, "Finish turn");
  await see(p, "Hand the device");
  assert.equal(await p.getByText("silent", { exact: true }).count(), 0);
  await click(p, "Start player 2");
  await p.clock.setFixedTime(new Date(+noon + 61000));
  await see(p, "Player 1 wins · 1 vs 0");
  await p.goto(base + "/word-games/#day-20807");
  await see(p, "2026-12-20");
  for (let i = 0; i < 3; i++) {
    await p.locator("#quiz button").first().click();
    if (i < 2) await click(p, "Next clue");
  }
  await see(p, "Quiz complete");
  assert.match(
    decodeURIComponent(await p.locator("#quiz a[href^='https://wa.me']").getAttribute("href")),
    /#day-20807/,
  );
});

test("sprint keeps the same letters across UTC midnight", async (t) => {
  const p = await session(t, { path: base + "/word-games/", time: new Date("2026-12-21T23:59:50Z") });
  const rack = p.locator('[aria-label^="Rack "]');
  await rack.waitFor();
  const first = await rack.innerText();
  await click(p, "Start 60 seconds");
  await p.clock.setFixedTime(new Date("2026-12-22T00:00:10Z"));
  await p.evaluate(() => window.dispatchEvent(new Event("focus")));
  await see(p, "40s");
  assert.equal(await rack.innerText(), first);
  await click(p, "Finish turn");
  await click(p, "Play again");
  assert.notEqual(await rack.innerText(), first);
});

test("interactive cross score, presets and twelve teaching PDFs", async (t) => {
  const p = await session(t, { path: base + "/blog/highest-scoring-scrabble-words/" });
  await see(p, "Turn total · 34");
  await p.getByLabel("Use a blank for X").check();
  await see(p, "Turn total · 2");
  await p.getByLabel("New square").selectOption("Triple word");
  await see(p, "Turn total · 6");
  await p.goto(base + "/word-finder/");
  await see(p, "Set at least one filter");
  await click(p, "RE…ING · 7");
  await p.locator('[title="Click to copy READING"]').waitFor();
  await p.goto(base + "/worksheets/");
  const urls = await p.locator("main a[download]").evaluateAll((links) => links.map((a) => a.href));
  assert.equal(new Set(urls).size, 12);
  for (const url of urls) {
    assert.ok(url.startsWith(base + "/worksheets/"));
    const pdf = await p.request.get(url);
    assert.equal(pdf.status(), 200);
    assert.equal((await pdf.body()).subarray(0, 4).toString(), "%PDF");
  }
});

test("growth pages pass mobile width and automated accessibility checks", async (t) => {
  const p = await session(t);
  for (const [route, ready] of [
    ["word-games", "Start 60 seconds"],
    ["word-ladder", "Get a hint"],
    ["worksheets", "Plan a ten-minute"],
    ["blog/highest-scoring-scrabble-words", "Turn total"],
  ]) {
    await p.goto(base + "/" + route + "/");
    await see(p, ready);
    for (const width of [320, 360, 390, 768, 1440]) {
      await p.setViewportSize({ width, height: 844 });
      assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), width, route + " " + width);
      if (width === 390 && process.env.WF_SHOTS)
        await p.screenshot({ path: process.env.WF_SHOTS + "/" + route.split("/").pop() + ".png" });
    }
    await p.setViewportSize({ width: 320, height: 844 });
    await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    for (const dark of [false, true]) {
      await p.evaluate((d) => document.documentElement.classList.toggle("dark", d), dark);
      await p.waitForTimeout(400);
      const issues = await p.evaluate(async () =>
        (
          await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
          })
        ).violations.map((v) => [v.id, v.nodes[0].html, v.nodes[0].failureSummary]),
      );
      assert.deepEqual(issues, [], route + " dark=" + dark);
    }
  }
});

test("other solvers, calculator, helper and word counter still work", async (t) => {
  const p = await session(t, { path: base + "/anagram-solver/" });
  p.setDefaultTimeout(18000);
  await p.getByLabel("Word to find anagrams for").fill("listen");
  await p.locator('[title="Click to copy SILENT"]').waitFor();
  await p.goto(base + "/word-counter/");
  await p.getByLabel("Text to analyze").fill("Rain falls. Rain stops.");
  await see(p, "2.0 words");
  await p.goto(base + "/scrabble-score/");
  await p.getByLabel("Word to score").fill("quiz");
  const score = p.getByText("Total Score", { exact: true }).first().locator("..");
  await score.getByText("22", { exact: true }).waitFor();
  await click(p, "Words With Friends scoring");
  await score.getByText("23", { exact: true }).waitFor();
  await p.goto(base + "/wordle-helper/");
  await see(p, "Best Next Guesses");
  await p.getByLabel("Include all five-letter").check();
  for (const [i, c] of [..."apple"].entries()) {
    await p
      .getByLabel("Letter " + (i + 1), { exact: true })
      .first()
      .fill(c);
    await p
      .getByRole("button", { name: new RegExp("Position " + (i + 1) + " — unknown", "i") })
      .first()
      .click();
  }
  await p.locator('[title="Click to copy APPLE"]').first().waitFor();
  await click(p, "Add another guess");
  assert.equal(await p.getByLabel("Letter 1", { exact: true }).count(), 2);
});

test("printable generators and navigation through mobile menu", async (t) => {
  const p = await session(t, { path: base + "/word-search-generator/" });
  p.setDefaultTimeout(15000);
  for (const route of ["/word-search-generator/", "/crossword-generator/"]) {
    await p.goto(base + route);
    await p
      .locator("main textarea")
      .fill(
        route.includes("crossword") ? "STAR: Night light\nART: Creative work\nRAT: Rodent" : "STAR\nART\nRAT",
      );
    await click(p, "Generate puzzle");
    await click(p, "Show answers");
    await click(p, "Hide answers");
    await click(p, "Clear");
    await click(p, "Generate puzzle");
    await p
      .getByRole("alert")
      .filter({ hasText: /word|clue|answer|entr/i })
      .first()
      .waitFor();
  }
  await click(p, "Open menu");
  await p.getByRole("navigation", { name: "Mobile" }).getByRole("link", { name: "More tools" }).click();
  await p.waitForURL(base + "/tools/");
  assert.equal(await p.locator('main a[href^="/tools/"]').count(), 10);
});
