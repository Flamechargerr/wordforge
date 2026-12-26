// Local only: SITE=http://127.0.0.1:8080 node --test scripts/browser-scrabble-turn.mjs
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { test } from "node:test";

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const origin = new URL(process.env.SITE || "http://127.0.0.1:8080").origin;

test("phone: follow guide to the turn calculator, score a shared blank, and retain base tools", async (t) => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM });
  t.after(() => browser.close());
  const context = await browser.newContext({ viewport: { width: 360, height: 800 } });
  await context.route("**/*", (route) =>
    new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  const page = await context.newPage();
  page.setDefaultTimeout(90_000);
  await page.goto(origin + "/blog/highest-scoring-scrabble-words/");
  await page.getByRole("link", { name: "Scrabble turn calculator", exact: true }).click();
  assert.equal(new URL(page.url()).hash, "#turn-score");
  const turn = page.locator("#turn-score");
  const example = turn.getByRole("button", { name: "Try the AX / OX example" });
  // Let the destination finish loading its client bundle after the guide link.
  await page.waitForLoadState("networkidle");
  await example.focus();
  await example.press("Enter");
  await turn.getByText("Turn total: 34 points").waitFor();
  assert.deepEqual(await turn.locator("li").allTextContents(), ["AX: 17 × 1 = 17", "OX: 17 × 1 = 17"]);
  await turn.getByLabel("Main tile 2 X placement").selectOption("TW");
  await turn.getByLabel("Main tile 2 X is a blank").check();
  await turn.getByText("Turn total: 6 points").waitFor();
  assert.deepEqual(await turn.locator("li").allTextContents(), ["AX: 1 × 3 = 3", "OX: 1 × 3 = 3"]);
  assert.ok(await turn.evaluate((element) => element.scrollWidth <= element.clientWidth));

  await turn.getByRole("button", { name: "Remove cross word 1" }).click();
  await turn.getByText("Turn total: 3 points").waitFor();
  await turn.getByLabel("Main word", { exact: true }).fill("PAINTER");
  await turn.getByText("Seven-tile bingo: +50").waitFor();
  await turn.getByLabel("Main tile 1 P placement").selectOption("existing");
  assert.equal(await turn.getByText("Seven-tile bingo: +50").count(), 0);
  await turn.getByRole("button", { name: "Add cross word" }).click();
  await turn.getByLabel("Cross word", { exact: true }).fill("AT");
  await turn.getByLabel("Shared tile in main word").selectOption("4");
  await turn.getByLabel("Same tile in cross word").selectOption("1");
  await turn.getByText("Turn total: 11 points").waitFor();

  const base = page.getByRole("textbox", { name: "Word to score" });
  await base.fill("QUIZ");
  await page.getByText("22", { exact: true }).waitFor();
  await page.getByRole("button", { name: "Words With Friends scoring" }).click();
  await page.getByText("23", { exact: true }).waitFor();
  await turn.getByText("Turn total: 11 points").waitFor();
});
