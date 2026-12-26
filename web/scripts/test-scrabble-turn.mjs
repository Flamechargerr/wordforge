import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, test } from "node:test";

const require = createRequire(import.meta.url);
const dir = mkdtempSync(join(tmpdir(), "wordforge-scrabble-turn-"));
after(() => rmSync(dir, { recursive: true, force: true }));
execFileSync(process.execPath, [require.resolve("typescript/bin/tsc"), "--outDir", dir, "--target", "es2022", "--module", "commonjs", "--skipLibCheck", "src/lib/wordforge/scrabble-turn.ts"]);
const { scoreScrabbleTurn } = require(join(dir, "scrabble-turn.js"));
const tile = (placement = "plain", blank = false) => ({ placement, blank });
const cross = (word, mainIndex, crossIndex, blanks = []) => ({ word, mainIndex, crossIndex, blanks });

test("fresh premiums count in BOTH formed words, including a blank word bonus", () => {
  const old = tile("existing");
  const ox = cross("OX", 1, 1);
  const dl = scoreScrabbleTurn("AX", [old, tile("DL")], [ox]);
  assert.deepEqual(dl, {
    words: [{ word: "AX", tileTotal: 17, multiplier: 1, score: 17 }, { word: "OX", tileTotal: 17, multiplier: 1, score: 17 }],
    total: 34, bingo: 0, tilesPlaced: 1,
  });
  const twBlank = scoreScrabbleTurn("AX", [old, tile("TW", true)], [ox]);
  assert.deepEqual(twBlank.words.map(({ score }) => score), [3, 3]);
  assert.equal(twBlank.total, 6);
  assert.equal(scoreScrabbleTurn("AX", [old, tile("TL", true)], [ox]).total, 2);
});

test("an existing blank is zero without counting as a new tile", () => {
  const result = scoreScrabbleTurn("AX", [tile("existing", true), tile("DW")], [cross("OX", 1, 1, [0])]);
  assert.equal(result.tilesPlaced, 1);
  assert.equal(result.total, 32);
});

test("word multipliers multiply, letter premium applies first", () => {
  assert.equal(scoreScrabbleTurn("QUIZ", [tile("DL"), tile(), tile(), tile("DW")], []).total, 64);
  const result = scoreScrabbleTurn("QUIZ", [tile("DW"), tile("TW"), tile("existing"), tile("TL")], []);
  assert.equal(result.words[0].multiplier, 6);
  assert.equal(result.total, 252);
});

test("a seven-tile bingo is added once, not multiplied and not decided by word length", () => {
  const tiles = Array.from({ length: 8 }, (_, i) => i === 0 ? tile("existing") : tile());
  assert.equal(scoreScrabbleTurn("STRAINER", tiles, []).total, 58);
  tiles[1] = tile("DW");
  const bingo = scoreScrabbleTurn("STRAINER", tiles, [cross("AT", 1, 1)]);
  assert.equal(bingo.bingo, 50);
  assert.equal(bingo.total, 70);
  tiles[1] = tile("existing");
  assert.equal(scoreScrabbleTurn("STRAINER", tiles, []).bingo, 0);
  assert.equal(scoreScrabbleTurn("PAINTER", [...tiles.slice(0, 6), tile("existing")], []).bingo, 0);
});

test("refuses impossible tile counts, ambiguous duplicate crosses and invalid intersections", () => {
  const tiles = [tile("existing"), tile()];
  assert.match(scoreScrabbleTurn("AX", [tile("existing"), tile("existing")], []).error, /1–7/);
  assert.match(scoreScrabbleTurn("STRAINER", Array.from({ length: 8 }, () => tile()), []).error, /1–7/);
  assert.match(scoreScrabbleTurn("AX", tiles, [cross("AT", 1, 1)]).error, /match/);
  assert.match(scoreScrabbleTurn("AX", tiles, [cross("AT", 0, 0)]).error, /newly placed/);
  assert.match(scoreScrabbleTurn("AX", tiles, [cross("OX", 1, 1), cross("XI", 1, 0)]).error, /at most one/);
  assert.match(scoreScrabbleTurn("A", [tile()], []).error, /2–15/);
});
