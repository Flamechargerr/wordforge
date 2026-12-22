// Optional regeneration: node scripts/sounds.mjs /path/to/cmudict.dict
// Source https://github.com/cmusphinx/cmudict · see public/cmudict-license.txt
import { readFileSync, writeFileSync } from "node:fs";
const allowed = new Set(JSON.parse(readFileSync("public/data/enable.json")).words.flat());
const groups = new Map(),
  entries = new Map();
for (const line of readFileSync(process.argv[2], "utf8").split(/\r?\n/)) {
  const [raw, ...phones] = line.split("#")[0].trim().split(/\s+/);
  const word = raw.replace(/\(\d+\)$/, "");
  if (!/^[a-z]+('[a-z]+)?$/.test(word)) continue;
  const count = phones.filter((p) => /\d$/.test(p)).length;
  if (!count) continue;
  let at = phones.findLastIndex((p) => /[12]$/.test(p));
  if (at < 0) at = phones.findLastIndex((p) => /0$/.test(p));
  const tail = phones.slice(at).join(" ").replace(/\d/g, "");
  if (!groups.has(tail)) groups.set(tail, groups.size);
  if (!entries.has(word)) entries.set(word, new Set());
  entries.get(word).add(count + "." + groups.get(tail).toString(36));
}
const rows = Array.from(entries, ([word, sounds]) => [word, allowed.has(word) ? 1 : 0, ...sounds].join(" "));
writeFileSync("public/data/sounds-v1.txt", rows.join("\n"));
console.log(rows.length, "words", groups.size, "rhyme groups");
