// Local preview only: SITE=http://127.0.0.1:8080 node --test scripts/browser-daily-whatsapp.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const origin = new URL(process.env.SITE || "http://127.0.0.1:8080").origin;
const practice = origin + "/practice/";
const expectedURL = "https://wordforge.in/practice/#day-20808";
const invite = "Can you solve the three WordForge scrambles for 2026-12-21 (UTC)? Try the same round: " + expectedURL;

test("WhatsApp sends an invitation, not a score; recipient opens the same round after UTC midnight", async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
  t.after(() => browser.close());

  async function open(time, timezoneId, width, url) {
    const context = await browser.newContext({
      serviceWorkers: "block",
      timezoneId,
      viewport: { width, height: 844 },
    });
    await context.route("**/*", (route) =>
      new URL(route.request().url()).origin === origin ? route.continue() : route.abort()
    );
    await context.addInitScript(() => {
      Object.defineProperty(navigator, "share", {
        value: async (payload) => { window.lastWordForgeShare = payload; },
      });
    });
    const page = await context.newPage();
    await page.clock.setFixedTime(new Date(time));
    await page.goto(url);
    return page;
  }

  const sender = await open("2026-12-21T23:55:00Z", "Asia/Kolkata", 320, practice);
  const challenge = sender.getByRole("link", { name: "Challenge on WhatsApp", exact: true });
  await challenge.waitFor();
  const href = new URL(await challenge.getAttribute("href"));
  assert.equal(href.origin, "https://wa.me");
  assert.equal(href.searchParams.get("text"), invite);
  assert.equal(await challenge.getAttribute("target"), "_blank");
  assert.match(await challenge.getAttribute("rel"), /\bnoreferrer\b/);
  const firstRack = await sender.locator('p[role="group"]').getAttribute("aria-label");
  const firstClue = await sender.locator("#clue").innerText();
  const challengeBox = await challenge.boundingBox();
  assert.ok(challengeBox.height >= 44 && challengeBox.x + challengeBox.width <= 320);

  for (const next of ["Next word", "Next word", "See score"]) {
    await sender.getByRole("button", { name: "Show solution", exact: true }).click();
    await sender.getByRole("button", { name: next, exact: true }).click();
  }
  await sender.getByRole("heading", { name: "Round complete", exact: true }).waitFor();
  assert.equal(new URL(await challenge.getAttribute("href")).searchParams.get("text"), invite);
  assert.equal(await sender.getByRole("button", { name: "Save scorecard" }).count(), 1);
  assert.equal(await sender.getByRole("button", { name: "Copy score and challenge link" }).count(), 1);
  await sender.getByRole("button", { name: "Share", exact: true }).click();
  const score = await sender.evaluate(() => window.lastWordForgeShare);
  assert.equal(score.url, expectedURL);
  assert.match(score.text, /0\/3/);
  assert.doesNotMatch(invite, /0\/3|KITE|LIGHT|FOREST/i);

  const sharedPath = new URL(expectedURL).pathname + new URL(expectedURL).hash;
  const recipient = await open("2026-12-22T00:05:00Z", "America/Los_Angeles", 390, origin + sharedPath);
  await recipient.getByRole("heading", { name: "Past challenge", exact: true }).waitFor();
  assert.equal(await recipient.locator('p[role="group"]').getAttribute("aria-label"), firstRack);
  assert.equal(await recipient.locator("#clue").innerText(), firstClue);
  assert.deepEqual(await recipient.locator("dl dd").allTextContents(), ["0", "0", "0"]);
  assert.match(await recipient.getByText(/Past rounds don’t add/).innerText(), /streaks/);
});
