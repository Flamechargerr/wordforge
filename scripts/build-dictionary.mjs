#!/usr/bin/env node
/**
 * Build a compact client-side dictionary index from words.txt.
 *
 * Output: /home/z/my-project/public/data/word-index.json
 *
 * Format:
 * {
 *   "signatures": ["abc", "def", ...],          // sorted-letter signatures
 *   "words":     [["cab", "bac"], ["fed", ...]] // words for each signature (same order)
 * }
 *
 * Plus a flat sorted word list for word-finder / validity checks:
 *   /home/z/my-project/public/data/word-list.json  -> ["aa", "aaa", "aah", ...]
 *
 * Plus length-bucketed lists for "N-letter words" pSEO:
 *   /home/z/my-project/public/data/words-by-length.json -> { "2": [...], "3": [...] }
 *
 * Plus letter-bucketed lists for "words starting with X":
 *   /home/z/my-project/public/data/words-by-prefix.json -> { "a": [...], "b": [...] }
 *
 * Plus suffix index for "words ending with X":
 *   /home/z/my-project/public/data/words-by-suffix.json -> { "ing": [...], "ed": [...] }
 */

import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, '..');
const SRC = join(ROOT, 'wordforge', 'data', 'words.txt');
const OUT_DIR = join(ROOT, 'public', 'data');

mkdirSync(OUT_DIR, { recursive: true });

console.log('Reading words.txt...');
const raw = readFileSync(SRC, 'utf8');
const allWords = raw
  .split('\n')
  .map((w) => w.trim().toLowerCase())
  .filter((w) => /^[a-z]+$/.test(w) && w.length >= 2 && w.length <= 15);

// Deduplicate
const unique = [...new Set(allWords)];
console.log(`Total unique words: ${unique.length}`);

// ---- Build signature -> words[] index ----
const sigMap = new Map();
for (const w of unique) {
  const sig = w.split('').sort().join('');
  if (!sigMap.has(sig)) sigMap.set(sig, []);
  sigMap.get(sig).push(w);
}

// Sort signatures alphabetically; sort words within each signature alphabetically
const signatures = [];
const wordsBuckets = [];
for (const [sig, words] of sigMap) {
  signatures.push(sig);
  wordsBuckets.push(words.sort());
}
signatures.sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
// Re-sort buckets to match sorted signatures
const sortedBuckets = new Array(signatures.length);
for (let i = 0; i < signatures.length; i++) {
  sortedBuckets[i] = sigMap.get(signatures[i]);
}

const index = { signatures, words: sortedBuckets };
writeFileSync(join(OUT_DIR, 'word-index.json'), JSON.stringify(index));
writeFileSync(join(OUT_DIR, 'word-index.json.gz'), gzipSync(JSON.stringify(index)));
console.log(`word-index.json: ${signatures.length} signatures, ${(JSON.stringify(index).length / 1024 / 1024).toFixed(2)} MB`);

// ---- Build flat sorted word list ----
const sorted = [...unique].sort();
writeFileSync(join(OUT_DIR, 'word-list.json'), JSON.stringify(sorted));
console.log(`word-list.json: ${sorted.length} words, ${(JSON.stringify(sorted).length / 1024 / 1024).toFixed(2)} MB`);

// ---- Build words-by-length map ----
const byLength = {};
for (const w of sorted) {
  const len = w.length;
  if (!byLength[len]) byLength[len] = [];
  byLength[len].push(w);
}
writeFileSync(join(OUT_DIR, 'words-by-length.json'), JSON.stringify(byLength));
console.log(`words-by-length.json: lengths ${Object.keys(byLength).join(', ')}`);

// ---- Build words-by-prefix (first letter) ----
const byPrefix = {};
for (const w of sorted) {
  const c = w[0];
  if (!byPrefix[c]) byPrefix[c] = [];
  byPrefix[c].push(w);
}
writeFileSync(join(OUT_DIR, 'words-by-prefix.json'), JSON.stringify(byPrefix));
console.log(`words-by-prefix.json: ${Object.keys(byPrefix).length} letters`);

// ---- Build words-by-suffix (common suffixes) ----
const SUFFIXES = ['ing', 'ed', 'ly', 'er', 'est', 'tion', 'sion', 'ness', 'ment', 'able', 'ible',
                  'ous', 'ious', 'al', 'ial', 'ic', 'ical', 'ive', 'ative', 'ful', 'less', 'y',
                  'ize', 'ise', 'ify', 'ate', 'en', 'ence', 'ance', 'ity', 'ty', 'ist', 'ism',
                  'ish', 'ant', 'ent', 'ure', 'age', 'ary', 'ory', 'ery', 'ward', 'ways', 'hood'];
const bySuffix = {};
for (const w of sorted) {
  for (const suf of SUFFIXES) {
    if (w.endsWith(suf) && w.length > suf.length) {
      if (!bySuffix[suf]) bySuffix[suf] = [];
      bySuffix[suf].push(w);
    }
  }
}
writeFileSync(join(OUT_DIR, 'words-by-suffix.json'), JSON.stringify(bySuffix));
console.log(`words-by-suffix.json: ${Object.keys(bySuffix).length} suffixes`);

// ---- Build words-containing-letter ----
const byContains = {};
for (const c of 'abcdefghijklmnopqrstuvwxyz') byContains[c] = [];
for (const w of sorted) {
  for (const c of new Set(w)) byContains[c].push(w);
}
writeFileSync(join(OUT_DIR, 'words-by-contains.json'), JSON.stringify(byContains));
console.log(`words-by-contains.json: 26 letters`);

// ---- Build top-1000 popular words for pSEO (high-value scrabble words) ----
const SCRABBLE_VALUES = { a:1,b:3,c:3,d:2,e:1,f:4,g:2,h:4,i:1,j:8,k:5,l:1,m:3,n:1,o:1,p:3,q:10,r:1,s:1,t:1,u:1,v:4,w:4,x:8,y:4,z:10 };
const score = (w) => w.split('').reduce((s, c) => s + (SCRABBLE_VALUES[c] || 0), 0);
const scored = unique.map((w) => ({ w, s: score(w), l: w.length }));
// Top popular: pick 3-7 letter words with decent score, sorted by score then length
const popular = scored
  .filter((x) => x.l >= 3 && x.l <= 7)
  .sort((a, b) => b.s - a.s || b.l - a.l || (a.w < b.w ? -1 : 1))
  .slice(0, 500)
  .map((x) => x.w);
writeFileSync(join(OUT_DIR, 'popular-words.json'), JSON.stringify(popular));
console.log(`popular-words.json: ${popular.length} words`);

console.log('\n✅ Dictionary build complete.');
