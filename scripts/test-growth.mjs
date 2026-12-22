import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { ladder, nextHint, restoreLadder, stepError } from "../src/lib/wordforge/ladder.ts";
import { questions, sprintError, sprintRack } from "../src/lib/wordforge/games.ts";
const sheets = JSON.parse(readFileSync("src/lib/wordforge/worksheets.json"));
const { words, signatures } = JSON.parse(readFileSync("public/data/enable.json"));
const dict = new Set(words.flat());

test("every five-digit day has a solvable route with legal hints", () => {
  const checked = new Set();
  for (let day = 1; day <= 99999; day++) {
    const path = ladder(day);
    if (checked.has(path)) continue;
    checked.add(path);
    assert.ok(dict.has(path[0]));
    assert.ok(path.length >= 4 && path.length <= 7);
    for (let i = 1; i < path.length; i++) {
      const prev = path.slice(0, i);
      assert.equal(stepError(path[i], prev, dict), "", path.join(" "));
      assert.equal(nextHint(prev, path.at(-1)), path[i]);
    }
  }
  assert.ok(checked.size > 1000);
  console.log(checked.size + " distinct routes verified");
});
test("ladder restore rejects invalid moves, loops, corrupt data and past records", () => {
  const day = 20808,
    path = ladder(day);
  const record = { path, day, hinted: true };
  assert.deepEqual(restoreLadder(JSON.stringify(record), day, dict), { path, hinted: true });
  for (const raw of [
    "{",
    null,
    JSON.stringify({ ...record, day: 1 }),
    JSON.stringify({ ...record, path: [path[0], "zzzz"] }),
    JSON.stringify({ ...record, path: [...path, path[0]] }),
  ]) {
    assert.deepEqual(restoreLadder(raw, day, dict), { path: [path[0]], hinted: false });
  }
  assert.match(stepError(path[0], path.slice(0, 2), dict), /Already/);
});
test("sprint validates tile counts, duplicates, length and dictionary", () => {
  const rack = sprintRack("#rack-listen", 1);
  assert.equal(rack, "eilnst");
  assert.equal(sprintRack("#rack-test123", 1), sprintRack("", 1));
  for (let i = 0; i < 50; i++) assert.ok(signatures.includes(sprintRack("", i)));
  assert.equal(sprintError("silent", rack, [], dict), "");
  assert.match(sprintError("silent", rack, ["silent"], dict), /Already/);
  assert.match(sprintError("little", rack, [], dict), /once/);
  assert.match(sprintError("it", rack, [], dict), /three/);
  assert.match(sprintError("ltn", rack, [], dict), /ENABLE/);
});
test("quiz covers all 48 worksheet clues with distinct choices", () => {
  const clues = new Set();
  for (let day = 1; day <= 48; day++) {
    const quiz = questions(day, sheets);
    assert.equal(quiz.length, 3);
    for (const { answer, clue, choices } of quiz) {
      assert.equal(new Set(choices).size, 3);
      assert.ok(choices.includes(answer));
      clues.add(clue);
    }
  }
  assert.equal(clues.size, 48);
});
