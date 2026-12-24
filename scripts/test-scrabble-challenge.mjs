import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { SCRABBLE_TILE_VALUES } from "../src/lib/wordforge/types.ts";

const cards = JSON.parse(readFileSync("src/lib/wordforge/scrabble-challenge.json", "utf8"));
const score = (word) => [...word.toLowerCase()].reduce((sum, letter) => sum + SCRABBLE_TILE_VALUES[letter], 0);

test("the printable's worked answers follow the site's English tile values and stated bonuses", () => {
  const jazzBlank = score("JAZ"); // The other Z is a blank worth zero.
  const quiz = (2 * score("Q") + score("UIZ")) * 2;
  const difference = 2 * score("AX") - score("QI");
  const twoCrosses = 3 * (score("A") + score("O")); // X is blank in both words.
  const strainer = score("STRAINER") + 50; // An existing S, seven new tiles.
  assert.deepEqual(cards.map(({ answer }) => answer), [
    jazzBlank + " points",
    quiz + " points",
    "AX by " + difference + " points",
    twoCrosses + " points",
    strainer + " points",
  ]);
  assert.deepEqual([jazzBlank, quiz, difference, twoCrosses, strainer], [19, 64, 7, 6, 58]);
});

test("both free downloads have an activity page and separate key in the advertised paper sizes", () => {
  for (const [size, dimensions] of [["a4", "595.2756 841.8898"], ["letter", "612 792"]]) {
    const pdf = readFileSync("public/worksheets/scrabble-scoring-" + size + ".pdf", "latin1");
    assert.ok(pdf.startsWith("%PDF"));
    assert.equal(pdf.match(/\/Type \/Page\b/g)?.length, 2);
    assert.ok(pdf.includes("/MediaBox [ 0 0 " + dimensions + " ]"));
  }
});

test("the scoring challenge links once to the free anagram sample after the score checker", () => {
  const guide = readFileSync("src/app/blog/highest-scoring-scrabble-words/page.tsx", "utf8");
  const product = readFileSync("src/app/store/[slug]/page.tsx", "utf8");
  const challenge = guide.match(/<section id="printable-challenge"[\s\S]*?<\/section>/)?.[0];
  assert.ok(challenge);
  const answersEnd = challenge.indexOf("</details>");
  const scoreChecker = challenge.indexOf('href="/scrabble-score/"');
  const sampleHref = 'href="/store/anagrams/#free-samples"';
  const sampleLink = challenge.indexOf(sampleHref);
  assert.ok(answersEnd >= 0 && scoreChecker > answersEnd && sampleLink > scoreChecker);
  assert.equal(guide.split(sampleHref).length - 1, 1);
  assert.match(challenge, /href="\/store\/anagrams\/#free-samples">Try a free printable anagram puzzle<\/a>/);
  assert.match(product, /<h2 id="free-samples"[^>]*>Try a free sample<\/h2>/);
});
