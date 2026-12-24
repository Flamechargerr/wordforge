import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { oneChange } from "../src/lib/wordforge/ladder.ts";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const ladders = JSON.parse(read("src/lib/wordforge/printable-ladders.json"));
const enable = new Set(JSON.parse(read("public/data/enable.json")).words.flat());

test("all six original word ladders use valid four-letter steps and a clue for each blank", () => {
  assert.equal(ladders.length, 6);
  assert.equal(new Set(ladders.map(p => p.route[0] + "/" + p.route.at(-1))).size, 6);
  for (const { name, route, hints } of ladders) {
    assert.ok(name && route.length >= 4);
    assert.equal(hints.length, route.length - 2, name);
    assert.equal(new Set(route).size, route.length, name);
    for (const [i, word] of route.entries()) {
      assert.match(word, /^[A-Z]{4}$/);
      assert.ok(enable.has(word.toLowerCase()), word);
      if (i) assert.ok(oneChange(route[i - 1].toLowerCase(), word.toLowerCase()), name);
    }
  }
});

test("the printable links use the existing ladder route and include two public formats", () => {
  const page = read("src/app/word-ladder/page.tsx");
  assert.match(page, /id="printable-ladders"/);
  assert.match(page, /<LadderGame\s*\/>/);
  for (const format of ["a4", "letter"]) {
    const pdf = `/worksheets/word-ladders-${format}.pdf`;
    assert.ok(page.includes(pdf));
    assert.ok(read("public" + pdf).startsWith("%PDF-"));
  }
  for (const path of ["src/app/page.tsx", "src/app/worksheets/page.tsx"]) {
    assert.ok(read(path).includes('href="/word-ladder/#printable-ladders"'));
  }
});
