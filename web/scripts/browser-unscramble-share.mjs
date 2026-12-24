// Run against a local static export: SITE=http://127.0.0.1:8080 node --test scripts/browser-unscramble-share.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const origin = new URL(process.env.SITE || "http://127.0.0.1:8080").origin;
const rackURL = "https://wordforge.in/unscramble/#letters=listen";

async function browserTest(t, init, width) {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
  t.after(() => browser.close());
  const context = await browser.newContext({ serviceWorkers: "block", viewport: { width, height: 844 } });
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await context.addInitScript(init);
  const page = await context.newPage();
  page.setDefaultTimeout(8000);
  return page;
}

test("share passes only the normalized rack URL to the native share sheet; cancel does not copy", async (t) => {
  const page = await browserTest(t, () => {
    window.sentRackURLs = [];
    window.copiedRackURLs = [];
    Object.defineProperty(navigator, "canShare", { value: () => true });
    Object.defineProperty(navigator, "share", { value: async (data) => {
      window.sentRackURLs.push(data);
      if (window.cancelRackShare) throw new DOMException("Share cancelled", "AbortError");
    } });
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (text) => { window.copiedRackURLs.push(text); },
    } });
  }, 390);
  await page.goto(origin + "/unscramble/");
  const share = page.getByRole("button", { name: "Share these letters", exact: true });
  assert.equal(await share.count(), 0);
  const input = page.getByLabel("Letters to unscramble");
  await input.fill("LiStEn");
  await page.locator('button[title="Click to copy LISTEN"]').waitFor();
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  await page.getByLabel("Starts with").fill("li");
  await page.locator('button[title="Click to copy LISTEN"]').waitFor();
  await share.click();
  assert.deepEqual(await page.evaluate(() => window.sentRackURLs), [{ url: rackURL }]);
  await page.evaluate(() => { window.cancelRackShare = true; });
  await share.click();
  assert.deepEqual(await page.evaluate(() => window.sentRackURLs), [{ url: rackURL }, { url: rackURL }]);
  assert.deepEqual(await page.evaluate(() => window.copiedRackURLs), []);
  assert.equal(await page.getByLabel("Share link").count(), 0);
});

test("copy and selectable manual fallback are private; rack link round-trips, unsupported racks are not offered", async (t) => {
  const page = await browserTest(t, () => {
    window.copiedRackURLs = [];
    Object.defineProperty(navigator, "share", { value: undefined });
    Object.defineProperty(navigator, "clipboard", { value: {
      writeText: async (text) => {
        if (window.denyRackCopy) throw new Error("Clipboard denied");
        window.copiedRackURLs.push(text);
      },
    } });
  }, 320);
  await page.goto(origin + "/unscramble/#letters=LiStEn");
  const input = page.getByLabel("Letters to unscramble");
  const share = page.getByRole("button", { name: "Share these letters", exact: true });
  await page.locator('button[title="Click to copy LISTEN"]').waitFor();
  await share.click();
  await page.getByText("Link copied.", { exact: true }).waitFor();
  assert.deepEqual(await page.evaluate(() => window.copiedRackURLs), [rackURL]);

  await page.evaluate(() => { window.denyRackCopy = true; });
  await share.click();
  const manual = page.getByLabel("Share link", { exact: true });
  await manual.waitFor();
  assert.equal(await manual.inputValue(), rackURL);
  assert.equal(await manual.getAttribute("readonly"), "");
  await manual.focus();
  assert.deepEqual(await manual.evaluate((el) => [el.selectionStart, el.selectionEnd]), [0, rackURL.length]);
  const linkBounds = await manual.boundingBox();
  assert.ok(linkBounds && linkBounds.height >= 44 && linkBounds.x + linkBounds.width <= 320);
  assert.equal(new URL(page.url()).hash, "#letters=LiStEn");

  await input.fill("stone");
  await page.locator('button[title="Click to copy STONE"]').waitFor();
  assert.equal(await manual.count(), 0);
  await page.goto(origin + "/unscramble/" + new URL(rackURL).hash);
  await page.locator('button[title="Click to copy LISTEN"]').waitFor();
  assert.equal(await input.inputValue(), "listen");
  await page.getByRole("button", { name: "Filters", exact: true }).click();
  assert.equal(await page.getByLabel("Starts with").inputValue(), "");

  const unsupported = page.getByText(/Share links require 2–12 letters A–Z/);
  await input.fill("ston?");
  await page.locator('button[title="Click to copy STONY"]').waitFor();
  await unsupported.waitFor();
  assert.equal(await share.count(), 0);
  await input.fill("li!sten");
  await page.locator('button[title="Click to copy LISTEN"]').waitFor();
  await unsupported.waitFor();
  assert.equal(await share.count(), 0);
});
