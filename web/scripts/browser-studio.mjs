import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { tools } from "../src/lib/wordforge/tools.ts";
const require = createRequire(import.meta.url);
const engine = process.env.WF_ENGINE ?? "chromium";
const driver = require("playwright")[engine];
const base = "http://127.0.0.1:8080";
let browser;
before(async () => {
  browser = await driver.launch(engine === "chromium" ? { executablePath: process.env.CHROMIUM } : {});
  console.log(engine, browser.version());
});
after(async () => browser.close());
async function page(t, js = true) {
  const p = await browser.newPage({
    viewport: { width: 390, height: 844 },
    javaScriptEnabled: js,
    serviceWorkers: "block",
  });
  const errors = [];
  t.after(async () => {
    await p.close();
    assert.deepEqual(errors, []);
  });
  p.on("pageerror", (e) => errors.push(e.message));
  p.on("console", (m) => {
    if (/hydrati|Minified React error/i.test(m.text())) errors.push(m.text());
  });
  await p.route("**/*", (r) =>
    r
      .request()
      .url()
      .startsWith(base + "/")
      ? r.continue()
      : r.abort(),
  );
  p.setDefaultTimeout(24000);
  return p;
}
const visit = async (p, id) => {
  const r = await p.goto(base + "/tools/" + id + "/");
  assert.equal(r.status(), 200);
  await p.waitForTimeout(240);
};
const hit = (p, name) => p.getByRole("button", { name, exact: true }).click();
const see = (p, label) => p.locator(".studio").getByText(label, { exact: false }).first().waitFor();
test("index and ten unique pages have crawlable examples without JavaScript", async (t) => {
  const p = await page(t, false);
  await p.goto(base + "/tools/");
  assert.equal(await p.locator('main a[href^="/tools/"]').count(), 10);
  for (const [slug, title] of tools) {
    await visit(p, slug);
    assert.equal(await p.locator("h1").innerText(), title);
    assert.equal(
      await p.locator('link[rel="canonical"]').getAttribute("href"),
      "https://wordforge.in/tools/" + slug + "/",
    );
    assert.ok((await p.locator("article").innerText()).length > 150);
  }
});
test("search by sound and count lines, variants and unknown words", async (t) => {
  const p = await page(t);
  let loads = 0;
  p.on("request", (r) => {
    if (r.url().includes("sounds-v1")) loads++;
  });
  await visit(p, "rhyming-word-finder");
  assert.equal(loads, 0);
  await hit(p, "light");
  await see(p, /^kite$/i);
  await p.locator("select").selectOption("2");
  await p
    .locator(".studio li")
    .filter({ hasText: /^kite$/i })
    .waitFor({ state: "detached" });
  assert.equal(loads, 1);
  await p.getByLabel("English word").fill("no such word");
  await see(p, "No pronunciation");
  await visit(p, "syllable-counter");
  await p.locator("textarea").fill("Blue sky\nQuiet river");
  await see(p, "6 syllables");
  await see(p, "Line 2 · 4");
  await hit(p, "fire");
  await see(p, "2/1");
  await p.locator("textarea").fill("zzoozoom");
  await see(p, /zzoozoom · \d+\*/);
});
test("palindrome and frequency controls preserve private text", async (t) => {
  const p = await page(t);
  await visit(p, "palindrome-checker");
  await hit(p, "Try an example");
  await see(p, "Yes, a palindrome");
  await p.locator("textarea").fill("abcd");
  await see(p, "Different at position 1");
  await visit(p, "word-frequency");
  await hit(p, "Try an example");
  await see(p, "50.00%");
  await p.getByLabel("Filter results").fill("rain");
  assert.equal(await p.locator("tbody tr").count(), 1);
  await p.locator("textarea").fill("privateMarker".repeat(500));
  assert.equal(
    await p.evaluate(() => Object.values(localStorage).some((v) => v.includes("privateMarker"))),
    false,
  );
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 390);
});
test("three letter modes check spare tiles, repeated letters and missed guesses", async (t) => {
  const p = await page(t);
  await visit(p, "missing-letter-finder");
  await hit(p, "Try B__K");
  await see(p, /book/i);
  await p.getByLabel("Spare tiles").fill("o");
  await see(p, "0 matches");
  await visit(p, "word-pattern-generator");
  await hit(p, "Try NOON");
  await see(p, "Pattern · ABBA");
  await see(p, /^deed$/i);
  await p.locator("select").selectOption("1");
  await see(p, "Pattern · CVVC");
  await visit(p, "hangman-solver");
  await hit(p, "Try _A__");
  await see(p, "Next letters");
  await p.getByLabel("Missed letters").fill("a");
  await see(p, "cannot be a miss");
});
test("sentences, custom order, spelling feedback and targeted retry", async (t) => {
  const p = await page(t);
  await visit(p, "sentence-unscrambler");
  for (const w of ["the", "cat", "sleeps", "quietly"]) await hit(p, w);
  await hit(p, "Check order");
  await see(p, "Correct!");
  await p.locator(".studio summary").click();
  await p.locator("textarea").fill("milk like cats");
  await hit(p, "Arrange words");
  await hit(p, "Suggest order");
  await see(p, "One possible order");
  await visit(p, "spelling-practice");
  await p.getByLabel("Spell the word").fill("burrow");
  await hit(p, "Check spelling");
  await see(p, "Correct!");
  for (let i = 1; i < 8; i++) {
    await hit(p, "Next word");
    await hit(p, "Reveal word");
  }
  await hit(p, "See results");
  await see(p, "1 of 8 correct");
  await hit(p, "Retry missed words");
  await see(p, "Word 1 of 7");
});
test("acrostic validation and separate printable answer key", async (t) => {
  const p = await page(t);
  await visit(p, "acrostic-maker");
  await p.getByLabel("Answer 1").fill("CAT");
  await see(p, "Start this answer with S");
  await p.getByLabel("Answer 1").fill("STAR");
  await p.emulateMedia({ media: "print" });
  assert.doesNotMatch(await p.locator("body").innerText(), /Secret word|STAR|WordForge · Answer key/);
  assert.equal(await p.locator(".studio section span").count(), 16);
  if (engine === "chromium" && process.env.WF_SHOTS)
    await p.pdf({ path: process.env.WF_SHOTS + "/puzzle.pdf", format: "A4" });
  await p.emulateMedia({ media: "screen" });
  await hit(p, "Show answer key");
  await p.emulateMedia({ media: "print" });
  await see(p, "Secret word · SUN");
  if (engine === "chromium" && process.env.WF_SHOTS)
    await p.pdf({ path: process.env.WF_SHOTS + "/answer-key.pdf", format: "A4" });
});
test("all ten tools fit mobile screens and pass axe checks", async (t) => {
  const p = await page(t);
  const failures = [];
  for (const [slug] of tools) {
    await visit(p, slug);
    for (const width of [320, 360, 390, 768, 1440]) {
      await p.setViewportSize({ width, height: 820 });
      if ((await p.evaluate(() => document.documentElement.scrollWidth)) > width)
        failures.push([slug, width]);
      if (width === 390 && process.env.WF_SHOTS)
        await p.screenshot({ path: process.env.WF_SHOTS + "/" + slug + ".png" });
    }
    await p.setViewportSize({ width: 320, height: 844 });
    await p.addScriptTag({ path: require.resolve("axe-core/axe.min.js") });
    for (const dark of [false, true]) {
      await p.evaluate((d) => document.documentElement.classList.toggle("dark", d), dark);
      await p.waitForTimeout(300);
      const issues = await p.evaluate(async () =>
        (
          await window.axe.run(document, {
            runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21aa"] },
          })
        ).violations.map((x) => [x.id, x.nodes[0].html]),
      );
      if (issues.length) failures.push([slug, dark, issues]);
    }
  }
  assert.deepEqual(failures, []);
});

test("invalid 200, failed request and slow retry with edits use only the latest word", async (t) => {
  const p = await page(t);
  let tries = 0;
  await p.route("**/data/sounds-v1.txt", async (r) => {
    tries++;
    if (tries === 1) return r.fulfill({ status: 200, body: "<html>proxy error</html>" });
    if (tries === 2) return r.fulfill({ status: 503, body: "" });
    await new Promise((resolve) => setTimeout(resolve, 600));
    return r.continue();
  });
  await visit(p, "rhyming-word-finder");
  await hit(p, "light");
  await hit(p, "Retry download");
  await p.waitForFunction(() =>
    document.querySelector(".studio [role=status]")?.textContent.includes("Retry download"),
  );
  await hit(p, "Retry download");
  await p.getByLabel("English word").fill("moon");
  await see(p, /^spoon$/i);
  assert.equal(tries, 3);
});
test("missing Segmenter and normalized curly apostrophes", async (t) => {
  const p = await page(t);
  await p.addInitScript(() => Object.defineProperty(Intl, "Segmenter", { value: undefined }));
  await visit(p, "palindrome-checker");
  await p.locator("textarea").fill("Able was I ere I saw Elba");
  await see(p, "Yes, a palindrome");
  await visit(p, "word-frequency");
  await p.locator("textarea").fill("Can't can’t");
  await p.getByLabel("Filter results").fill("can’t");
  await see(p, "100.00%");
});
test("empty ENABLE response produces an error and a reload recovers", async (t) => {
  const p = await page(t);
  await p.route("**/data/enable.json*", (r) => r.fulfill({ json: { words: [], signatures: [] } }), {
    times: 1,
  });
  await visit(p, "hangman-solver");
  await see(p, "Unable to load ENABLE");
  await p.reload();
  await hit(p, "Try _A__");
  await see(p, "Next letters");
});
test("keyboard entry, denied audio and unsupported punctuation", async (t) => {
  const p = await page(t);
  await p.addInitScript(() =>
    Object.defineProperty(window, "speechSynthesis", {
      get() {
        throw Error("disabled");
      },
    }),
  );
  await visit(p, "spelling-practice");
  await hit(p, "Hear word");
  await see(p, "No local English voice");
  const answer = p.getByLabel("Spell the word");
  await answer.fill("BURROW");
  await answer.press("Enter");
  await see(p, "Correct!");
  await hit(p, "Next word");
  await see(p, "Word 2 of 8");
  await visit(p, "missing-letter-finder");
  await p.getByLabel("Known letters").fill("b!ook");
  await see(p, "Use 2–15 English letters");
});
test("long acrostic, no hidden answers printed, inputs do not enter first-party requests or storage", async (t) => {
  const p = await page(t);
  const leaked = [];
  p.on("request", (req) => {
    if ((req.url() + (req.postData() || "")).includes("privateClue")) leaked.push(req.url());
  });
  await visit(p, "acrostic-maker");
  const secret = p.getByLabel("Secret word");
  await secret.fill("ßßßßßßßßßß");
  assert.equal(await p.locator("fieldset").count(), 0);
  await secret.fill("ABCDEFGHIJ");
  for (let i = 0; i < 10; i++) {
    await p.getByLabel("Answer " + (i + 1), { exact: true }).fill("ABCDEFGHIJ"[i] + "Q".repeat(13));
    await p.getByLabel("Clue " + (i + 1), { exact: true }).fill("privateClue" + i + "x".repeat(63));
  }
  await p.setViewportSize({ width: 320, height: 720 });
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth), 320);
  await p.emulateMedia({ media: "print" });
  assert.equal(await p.locator(".studio section span").count(), 140);
  assert.doesNotMatch(await p.locator("body").innerText(), /ABCDEFGHIJ|QQQ/);
  if (engine === "chromium" && process.env.WF_SHOTS)
    await p.pdf({ path: process.env.WF_SHOTS + "/long-puzzle.pdf", format: "Letter" });
  assert.deepEqual(leaked, []);
  assert.equal(
    await p.evaluate(() =>
      [location.href, ...Object.values(localStorage), ...Object.values(sessionStorage)]
        .join("")
        .includes("privateClue"),
    ),
    false,
  );
});
