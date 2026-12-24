// Run against a local static export: SITE=http://127.0.0.1:8080 node --test scripts/browser-unscramble-tabs.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const origin = new URL(process.env.SITE || "http://127.0.0.1:8080").origin;

test("rack changes select a visible results group and keep any valid tab choice", async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
  t.after(() => browser.close());
  const context = await browser.newContext({ serviceWorkers: "block", viewport: { width: 390, height: 844 } });
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(5000);
  await page.goto(origin + "/unscramble/#letters=listen");

  const rack = page.getByLabel("Letters to unscramble");
  const selected = page.getByRole("tab", { selected: true });
  const sixLetter = page.getByRole("tab", { name: /^6-Letter/ });
  const fiveLetter = page.getByRole("tab", { name: /^5-Letter/ });
  const all = page.getByRole("tab", { name: /^All/ });
  const listen = page.locator('button[title="Click to copy LISTEN"]');
  const tones = page.locator('button[title="Click to copy TONES"]');

  await listen.waitFor();
  assert.match(await selected.innerText(), /^6-Letter/);
  await rack.fill("stone");
  await sixLetter.waitFor({ state: "detached" });
  assert.deepEqual((await selected.allTextContents()).map((s) => s.slice(0, 8)), ["5-Letter"]);
  assert.ok(await tones.isVisible());

  await all.click();
  await fiveLetter.click();
  await rack.fill("listen");
  await sixLetter.waitFor();
  assert.match(await selected.innerText(), /^5-Letter/);
  await all.click();
  await rack.fill("stone");
  await sixLetter.waitFor({ state: "detached" });
  assert.match(await selected.innerText(), /^All/);
  assert.ok(await tones.isVisible());
});
