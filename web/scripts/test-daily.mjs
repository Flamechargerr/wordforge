import assert from "node:assert/strict";
import test from "node:test";
import {
  advance,
  challenge,
  DAY,
  dateLabel,
  epochDay,
  merge,
  parseProgress,
  round,
  score,
  stage,
  start,
  stats,
  untilMidnight,
} from "../src/lib/wordforge/daily.ts";

const finish = (today = true) =>
  [false, "next", false, "next", false].reduce((p, action) => advance(p, stage(p), action, today), start);
const restore = (p) => parseProgress(JSON.stringify(p));

test("new player, interrupted round, revealed word and summary restore exactly", () => {
  assert.deepEqual(stats({}, 24), { current: 0, longest: 0, total: 0 });
  let p = start;
  for (const action of [true, "next", false, "next", true, "next"]) {
    const next = advance(p, stage(p), action, true);
    assert.equal(stage(next), stage(p) + 1);
    assert.deepEqual(restore(next), next);
    assert.equal(advance(next, stage(p), action, true), next);
    p = restore(next);
  }
  assert.equal(score(p), 2);
  assert.equal(p.index, 3);
  assert.equal(advance(p, 6, false, true), p);
});

test("final reveal counts once at zero, even before viewing score", () => {
  const p = finish();
  assert.equal(score(p), 0);
  assert.equal(advance(p, 5, true, true), p);
  const rounds = { 21: p };
  rounds[21] = advance(p, 5, "next", true);
  assert.deepEqual(stats(rounds, 21), { current: 1, longest: 1, total: 1 });
});

test("yesterday stays active, missed day resets, past play cannot fill the gap", () => {
  const rounds = { 21: finish(), 22: finish(), 23: finish(false) };
  assert.deepEqual(stats(rounds, 23), { current: 2, longest: 2, total: 2 });
  assert.deepEqual(stats(rounds, 24), { current: 0, longest: 2, total: 2 });
  rounds[24] = finish();
  assert.deepEqual(stats(rounds, 24), { current: 1, longest: 2, total: 3 });
  assert.equal(advance(rounds[23], 5, "next", true).credited, false);
});

test("ignore malformed, impossible and incomplete credited snapshots", () => {
  for (const raw of [
    null,
    "{",
    "null",
    "[]",
    "42",
    JSON.stringify({ ...start, index: 2 }),
    JSON.stringify({ ...start, results: [1] }),
    JSON.stringify({ ...start, credited: true }),
    JSON.stringify({ ...start, index: 0.5 }),
    JSON.stringify({ ...finish(), results: Array(4).fill(true) }),
  ])
    assert.equal(parseProgress(raw), null);
});

test("stale tabs cannot regress a round or erase earned credit", () => {
  const done = finish();
  for (const p of [start, advance(start, 0, true, true), finish(false)]) {
    assert.equal(merge(done, p), done);
    assert.equal(merge(p, done), done);
  }
});

test("UTC leap and year boundaries, exact timer interval", () => {
  for (const d of ["2024-02-29", "2024-03-01", "2027-01-01"]) {
    const ms = Date.parse(d);
    assert.equal(epochDay(ms - 1) + 1, epochDay(ms));
    assert.equal(dateLabel(epochDay(ms)), d);
    assert.equal(untilMidnight(ms - 1), 1);
    assert.equal(untilMidnight(ms), DAY);
  }
});

test("historical fixture and hash compatibility across UTC rollover", () => {
  assert.deepEqual(
    round(20808).map((p) => p.letters),
    ["I T E K", "I H T G L", "R E S O F T"],
  );
  for (const hash of ["", "#day-00000", "#day-99999", "#day-123", "#day-20808x"])
    assert.equal(challenge(hash, 20809), 20809);
  assert.equal(challenge("#day-20808", 20809), 20808);
  assert.equal(challenge("#day-20808", 20810), 20808);
});
