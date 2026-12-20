/**
 * Client-side dictionary loader.
 *
 * Loads /data/word-index.json (a signature->words map) on first use,
 * caches it for the session, and exposes the solver API.
 *
 * The JSON is ~8.5MB raw / ~2.3MB gzipped (served automatically by Next.js).
 */

import type { Dictionary, WordEntry } from './types';
import { calculateScrabbleScore, calculateWWFScore } from './scrabble';

interface RawIndex {
  signatures: string[];
  words: string[][];
}

const loads = new Map<boolean, Promise<Dictionary>>();

/** Load and build the dictionary index. Cached after first call. */
export function loadDictionary(extended = false): Promise<Dictionary> {
  const cached = loads.get(extended);
  if (cached) return cached;

  const dictPromise = (async () => {
    const res = await fetch(extended ? '/data/word-index.json?v=2' : '/data/enable.json?v=1', { priority: 'high' });
    if (!res.ok) throw new Error(`Failed to load dictionary: ${res.status}`);
    const data = (await res.json()) as RawIndex;

    const index = new Map<string, string[]>();
    let maxLen = 0;
    const wordSet = new Set<string>();

    for (let i = 0; i < data.signatures.length; i++) {
      const sig = data.signatures[i];
      const words = data.words[i];
      index.set(sig, words);
      for (const w of words) {
        wordSet.add(w);
        if (w.length > maxLen) maxLen = w.length;
      }
    }

    // Build a flat sorted word list from the set
    const wordList = [...wordSet].sort();

    return {
      index,
      wordList,
      wordSet,
      totalWords: wordSet.size,
      maxWordLength: maxLen,
    };
  })().catch(error => {
    loads.delete(extended);
    throw error;
  });

  loads.set(extended, dictPromise);
  return dictPromise;
}

/** Check if the dictionary is already loaded in this session. */
export function isDictionaryLoaded(): boolean {
  return loads.size > 0;
}

/** Pre-build a WordEntry from a raw word (scores computed on demand). */
export function makeWordEntry(word: string): WordEntry {
  return {
    word,
    score: calculateScrabbleScore(word),
    wwfScore: calculateWWFScore(word),
    length: word.length,
  };
}
