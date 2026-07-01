#!/usr/bin/env node
/**
 * Pre-process the dictionary.json into a compact format with only the
 * words we'll generate pages for (~11,000 most valuable words).
 *
 * Selection criteria:
 * 1. Must have at least one meaning (filters out 67K empty entries)
 * 2. Length 3-10 letters (most searched range)
 * 3. Sorted by: common words first, then by length (shorter = more searched)
 *
 * Output: /home/z/my-project/public/data/word-definitions.json
 * Format: { "word": { "m": [[pos, def], ...], "s": [synonyms], "a": [antonyms] }, ... }
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');

console.log('Loading dictionary.json...');
const dict = JSON.parse(readFileSync(join(ROOT, 'wordforge', 'data', 'dictionary.json'), 'utf8'));

// Load common words for priority sorting
const commonWords = new Set(
  readFileSync(join(ROOT, 'wordforge', 'data', 'common-words.txt'), 'utf8')
    .split('\n')
    .map((w) => w.trim().toLowerCase())
    .filter((w) => w && /^[a-z]+$/.test(w))
);
console.log(`Common words: ${commonWords.size}`);

// Filter: has meanings, 3-10 letters, valid
const candidates = [];
for (const [word, data] of Object.entries(dict)) {
  const lower = word.toLowerCase();
  if (!/^[a-z]+$/.test(lower)) continue;
  if (lower.length < 3 || lower.length > 10) continue;
  const meanings = data.MEANINGS || [];
  if (!meanings || meanings.length === 0) continue;

  // Compact the data
  const compactMeanings = meanings
    .filter((m) => m && m[0] && m[1])
    .slice(0, 5) // max 5 meanings per word
    .map((m) => [m[0], m[1]]);

  if (compactMeanings.length === 0) continue;

  candidates.push({
    word: lower,
    common: commonWords.has(lower) ? 1 : 0,
    length: lower.length,
    data: {
      m: compactMeanings,
      s: (data.SYNONYMS || []).slice(0, 8),
      a: (data.ANTONYMS || []).slice(0, 5),
    },
  });
}

console.log(`Candidates with meanings (3-10 letters): ${candidates.length}`);

// Sort: common words first, then by length (shorter first), then alphabetical
candidates.sort((a, b) => {
  if (b.common !== a.common) return b.common - a.common;
  if (a.length !== b.length) return a.length - b.length;
  return a.word.localeCompare(b.word);
});

// Take top 11,000 (stays under Cloudflare's 20K file limit with room to spare)
const TARGET = 11000;
const selected = candidates.slice(0, TARGET);

console.log(`Selected: ${selected.length} words`);

// Build output object
const output = {};
for (const entry of selected) {
  output[entry.word] = entry.data;
}

const outPath = join(ROOT, 'public', 'data', 'word-definitions.json');
const json = JSON.stringify(output);
writeFileSync(outPath, json);

console.log(`\n✅ Wrote ${selected.length} word definitions to ${outPath}`);
console.log(`   File size: ${(json.length / 1024 / 1024).toFixed(2)} MB`);
console.log(`   Common words included: ${selected.filter((s) => s.common).length}`);
console.log(`   Length distribution:`);
const dist = {};
for (const s of selected) {
  dist[s.length] = (dist[s.length] || 0) + 1;
}
console.log(`   ${JSON.stringify(dist)}`);
