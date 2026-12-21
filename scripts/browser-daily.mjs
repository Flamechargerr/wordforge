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
