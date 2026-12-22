/** Load the default ENABLE list or the optional extended index once per page. */
import type { Dictionary, WordEntry } from './types';
import { calculateScrabbleScore, calculateWWFScore } from './scrabble';

interface RawIndex {
  signatures: string[];
  words: string[][];
}

const loads = new Map<boolean, Promise<Dictionary>>();

async function saveInitialDictionary(path: string, response: Response) {
  const cache = await caches.open("wordforge-v5");
  await cache.put(path, response);
}

/** Load and build the dictionary index. Cached after first call. */
export function loadDictionary(extended = false): Promise<Dictionary> {
  const cached = loads.get(extended);
  if (cached) return cached;

  const dictPromise = (async () => {
    let firstLoad = false;
    try {
      firstLoad = process.env.NODE_ENV === "production" && typeof window !== "undefined" &&
        "serviceWorker" in navigator && !navigator.serviceWorker.controller;
    } catch { /* Some browsers restrict service workers in private contexts. */ }
    const path = extended ? '/data/word-index.json?v=2' : '/data/enable.json?v=1';
    const res = await fetch(path, { priority: 'high' });
    if (!res.ok) throw new Error(`Failed to load dictionary: ${res.status}`);
    // Capture the initial response without a second multi-megabyte download.
    if (firstLoad && res.status === 200 && !res.redirected) {
      void saveInitialDictionary(path, res.clone()).catch(() => {});
    }
    const data = (await res.json()) as RawIndex;
    if (!Array.isArray(data?.signatures) || !Array.isArray(data.words) ||
        data.signatures.length !== data.words.length || !data.words.length ||
        (!extended && data.words.length !== 156476)) {
      throw new Error("Missing or incomplete dictionary index");
    }

    const index = new Map<string, string[]>();
    let maxLen = 0;
    const wordSet = new Set<string>();

    for (let i = 0; i < data.signatures.length; i++) {
      const sig = data.signatures[i];
      const words = data.words[i];
      if (typeof sig !== "string" || !Array.isArray(words) || !words.length) throw new Error("Invalid dictionary group");
      index.set(sig, words);
      for (const w of words) {
        if (typeof w !== "string" || !w.length) throw new Error("Invalid dictionary entry");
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
