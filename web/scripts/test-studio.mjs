import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  mirror,
  frequencies,
  sounds,
  rhymeMatches,
  syllables,
  hangman,
  shape,
  skeleton,
  fillGaps,
  sentenceOrder,
} from "../src/lib/wordforge/studio.ts";
import { tools } from "../src/lib/wordforge/tools.ts";
test("ten distinct pages and instructional examples", () => {
  assert.equal(new Set(tools.map((t) => t[0])).size, 10);
  for (const t of tools) assert.ok(t[3].length > 80 && t[4].length > 80);
});
test("CMU data, rhyme groups, alternative readings and estimates", () => {
  const db = sounds(readFileSync("public/data/sounds-v1.txt", "utf8"));
  assert.equal(db.byWord.size, 124075);
  assert.ok(rhymeMatches(db, "light", 1).includes("kite"));
  assert.ok(!rhymeMatches(db, "light", 2).includes("kite"));
  assert.ok(!rhymeMatches(db, "light", 1).includes("light"));
  assert.deepEqual(syllables(db, "fire").counts, [2, 1]);
  assert.deepEqual(syllables(db, "beautiful").counts, [3]);
  assert.ok(syllables(db, "zzoozoom").estimate);
  assert.deepEqual(syllables(db, "77").counts, []);
});
test("mirror and token normalization handle case, accents, numbers and apostrophes", () => {
  assert.equal(mirror("Never odd or even!").index, -1);
  assert.equal(mirror("e\u0301!é").index, -1);
  assert.equal(mirror("1231").index, 1);
  assert.equal(mirror("...").value, "");
  assert.deepEqual(frequencies("Can't stop. CAN’T!"), {
    total: 3,
    rows: [
      ["can't", 2],
      ["stop", 1],
    ],
  });
});
test("Hangman reveals every occurrence, counts each word once, rejects misses", () => {
  const list = ["game", "mama", "sand", "ball", "wall"];
  const result = hangman(list, "_a__", "s");
  assert.deepEqual(result.matches, ["game", "ball", "wall"]);
  assert.deepEqual(result.guesses[0], ["l", 2]);
  assert.equal(hangman(list, "_a__", "a").matches.length, 0);
});
test("missing tiles are consumed and patterns distinguish repeats from vowels", () => {
  assert.deepEqual(fillGaps(["book", "back", "bark"], "b__k", "oo"), ["book"]);
  assert.deepEqual(fillGaps(["book"], "b__k", "o"), []);
  assert.equal(shape("noon"), shape("deed"));
  assert.notEqual(shape("moon"), shape("noon"));
  assert.equal(skeleton("moon"), "CVVC");
});
test("simple sentence suggestions keep source words and decline unsupported inputs", () => {
  assert.deepEqual(sentenceOrder(["milk", "like", "cats"]), [2, 1, 0]);
  assert.deepEqual(sentenceOrder(["quietly", "the", "cat", "sleeps"]), [1, 2, 3, 0]);
  assert.deepEqual(sentenceOrder(["the", "dog", "the", "chased", "cat"]), [0, 1, 3, 2, 4]);
  assert.equal(sentenceOrder(["zebra", "flute"]), null);
});
test("all records have positive syllable counts and all suggested rhymes are in ENABLE", () => {
  const raw = readFileSync("public/data/sounds-v1.txt", "utf8");
  assert.throws(() => sounds(raw.slice(0, 100)));
  assert.throws(() => sounds("<html>error</html>"));
  const db = sounds(raw);
  const dict = new Set(JSON.parse(readFileSync("public/data/enable.json")).words.flat());
  for (const [word, entries] of db.byWord) {
    assert.ok(entries.length > 0 && entries.every((e) => parseInt(e) > 0));
    if (dict.has(word))
      for (const entry of entries) assert.ok(db.rhymes.get(entry.split(".")[1]).includes(word));
  }
  for (const [id, words] of db.rhymes)
    for (const word of words) {
      assert.ok(dict.has(word));
      assert.ok(db.byWord.get(word).some((e) => e.endsWith("." + id)));
    }
});
test("exhaustive mini-dictionary compared with independent reveal and tile count rules", () => {
  function strings(chars, n) {
    return n === 0 ? [""] : strings(chars, n - 1).flatMap((s) => [...chars].map((c) => s + c));
  }
  const words = strings("abc", 4);
  const count = (s, c) => s.split(c).length - 1;
  for (const pattern of strings("abc_", 4)) {
    for (const missed of ["", "a", "bc", "aaa"]) {
      const revealed = pattern.replaceAll("_", "");
      const expected = words.filter(
        (w) =>
          ![...missed].some((c) => w.includes(c)) &&
          [...w].map((c) => (revealed.includes(c) ? c : "_")).join("") === pattern,
      );
      const result = hangman(words, pattern, missed);
      assert.deepEqual(result.matches, expected);
      for (const [c, k] of result.guesses) {
        assert.ok(!revealed.includes(c) && !missed.includes(c));
        assert.equal(k, expected.filter((w) => w.includes(c)).length);
      }
    }
    for (const tiles of ["", "aa", "abb", "abac", "c"]) {
      const expected = words.filter(
        (w) =>
          [...w].every((c, i) => pattern[i] === "_" || pattern[i] === c) &&
          (!tiles || [..."abc"].every((c) => count(w, c) <= count(tiles, c) + count(pattern, c))),
      );
      assert.deepEqual(fillGaps(words, pattern, tiles), expected);
    }
  }
});
test("every four-letter pattern preserves exactly the input equality relationships", () => {
  const words = JSON.parse(readFileSync("public/data/enable.json"))
    .words.flat()
    .filter((w) => w.length === 4);
  for (const word of words) {
    const code = shape(word);
    for (let i = 0; i < 4; i++)
      for (let j = 0; j < 4; j++) assert.equal(word[i] === word[j], code[i] === code[j]);
  }
});
test("maximum text sizes, punctuation and accented words", () => {
  assert.equal(mirror("å".repeat(2000)).index, -1);
  assert.equal(mirror("  ...!!").value, "");
  const f = frequencies("a ".repeat(25000));
  assert.deepEqual(f.rows, [["a", 25000]]);
  assert.equal(frequencies("café cafe\u0301").rows.length, 1);
});
