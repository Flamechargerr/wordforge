/**
 * Core solver engine for WordForge.
 * Pure TypeScript — no framework dependencies, no side effects.
 *
 * Uses a sorted-key (signature) index for O(1) anagram lookups and
 * bitmask subset iteration for sub-anagram solving.
 */

import type { Dictionary, WordEntry, SolverOptions, SolverResult, WordGroup } from './types';
import {
  getLetterCounts,
  canFormWord,
  normalizeInput,
  validateInput,
  groupByLength,
  calculateWWFScore,
  calculateScrabbleScore,
  popcount,
} from './scrabble';
import { makeWordEntry } from './dictionary';

const MAX_INPUT_LENGTH = 12;

/**
 * Solve: find all valid words that can be formed from the given letters.
 */
export function solve(
  dictionary: Dictionary,
  input: string,
  options: SolverOptions = {}
): SolverResult {
  const startTime = (typeof performance !== 'undefined' ? performance.now() : Date.now());
  const normalized = normalizeInput(input);
  const validation = validateInput(normalized);

  if (!validation.valid) {
    return {
      words: [],
      input: normalized,
      solveTimeMs: 0,
      wasTruncated: false,
      totalFound: 0,
    };
  }

  // Truncate very long inputs for performance
  const wasTruncated = normalized.length > MAX_INPUT_LENGTH;
  const effectiveInput = wasTruncated
    ? normalized.slice(0, MAX_INPUT_LENGTH)
    : normalized;

  // Extract wildcards
  let wildcardCount = 0;
  let normalLetters = '';
  for (const ch of effectiveInput) {
    if (ch === '?' || ch === '*' || ch === ' ') {
      wildcardCount++;
    } else {
      normalLetters += ch;
    }
  }

  const minLength = Math.max(2, options.minLength ?? 2);
  const maxLength = Math.min(
    options.maxLength ?? effectiveInput.length,
    effectiveInput.length
  );

  const matchedWords = new Set<string>();

  if (wildcardCount > 0) {
    // Wildcard solving: iterate over dictionary index, check each signature
    const normalCounts = getLetterCounts(normalLetters);

    for (const [signature, words] of dictionary.index.entries()) {
      const sigLen = signature.length;
      if (sigLen < minLength || sigLen > maxLength) continue;

      let requiredWildcards = 0;
      let possible = true;

      const sigCounts = getLetterCounts(signature);
      for (const [ch, count] of sigCounts.entries()) {
        const available = normalCounts.get(ch) ?? 0;
        if (count > available) {
          requiredWildcards += (count - available);
          if (requiredWildcards > wildcardCount) {
            possible = false;
            break;
          }
        }
      }

      if (possible) {
        for (const word of words) matchedWords.add(word);
      }
    }
  } else {
    // Normal solving: bitmask subset lookup
    const inputCounts = getLetterCounts(effectiveInput);
    const chars = effectiveInput.split('').sort();
    const n = chars.length;

    for (let mask = 1; mask < (1 << n); mask++) {
      const subsetLength = popcount(mask);
      if (subsetLength < minLength || subsetLength > maxLength) continue;

      let signature = '';
      for (let i = 0; i < n; i++) {
        if (mask & (1 << i)) signature += chars[i];
      }

      const matches = dictionary.index.get(signature);
      if (matches) {
        for (const word of matches) {
          if (canFormWord(word, inputCounts)) matchedWords.add(word);
        }
      }
    }
  }

  // Build word entries
  let results: WordEntry[] = [...matchedWords].map(makeWordEntry);

  if (wildcardCount) {
    for (const entry of results) {
      const rack = getLetterCounts(normalLetters);
      for (const letter of entry.word) {
        const count = rack.get(letter) ?? 0;
        if (count) rack.set(letter, count - 1);
        else {
          entry.score -= calculateScrabbleScore(letter);
          entry.wwfScore -= calculateWWFScore(letter);
        }
      }
    }
  }

  // Apply filters
  if (options.prefix) {
    const prefix = options.prefix.toLowerCase();
    results = results.filter((e) => e.word.startsWith(prefix));
  }
  if (options.suffix) {
    const suffix = options.suffix.toLowerCase();
    results = results.filter((e) => e.word.endsWith(suffix));
  }
  if (options.contains) {
    const contains = options.contains.toLowerCase();
    results = results.filter((e) => e.word.includes(contains));
  }

  // Sort: length desc, score desc, alphabetical
  results.sort((a, b) => {
    if (b.length !== a.length) return b.length - a.length;
    const sa = options.gameMode === 'wwf' ? a.wwfScore : a.score;
    const sb = options.gameMode === 'wwf' ? b.wwfScore : b.score;
    if (sb !== sa) return sb - sa;
    return a.word.localeCompare(b.word);
  });

  const totalFound = results.length;
  const limitedResults = options.limit ? results.slice(0, options.limit) : results;

  return {
    words: limitedResults,
    input: normalized,
    solveTimeMs: (typeof performance !== 'undefined' ? performance.now() : Date.now()) - startTime,
    wasTruncated,
    totalFound,
  };
}

/** Get all anagrams of a specific word (excluding the word itself). */
export function getAnagrams(dictionary: Dictionary, word: string): string[] {
  const normalized = normalizeInput(word);
  if (!normalized) return [];

  const signature = normalized.split('').sort().join('');
  const matches = dictionary.index.get(signature);
  if (!matches) return [];

  return matches.filter((w) => w !== normalized);
}

/** Check if a word is valid (exists in the dictionary). */
export function isValidWord(dictionary: Dictionary, word: string): boolean {
  const normalized = normalizeInput(word);
  if (!normalized) return false;
  return dictionary.wordSet.has(normalized);
}

/** Group solver results by word length. */
export function groupResultsByLength(words: readonly WordEntry[]): WordGroup[] {
  return groupByLength(words).map((group) => ({
    length: group.length,
    words: group.words,
  }));
}

/** Get words from the dictionary that start with a given prefix. */
export function getWordsStartingWith(dictionary: Dictionary, prefix: string, limit = 200): string[] {
  const lower = prefix.toLowerCase();
  if (!lower) return [];
  // Use binary search on the sorted word list
  const list = dictionary.wordList;
  let lo = 0, hi = list.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (list[mid] < lower) lo = mid + 1;
    else hi = mid;
  }
  const results: string[] = [];
  for (let i = lo; i < list.length && results.length < limit; i++) {
    if (!list[i].startsWith(lower)) break;
    results.push(list[i]);
  }
  return results;
}

/** Get words by exact length. */
export function getWordsByLength(dictionary: Dictionary, length: number, limit = 200): string[] {
  return dictionary.wordList.filter((w) => w.length === length).slice(0, limit);
}

/** Get words by length AND starting letter. */
export function getWordsByLengthAndStartingLetter(
  dictionary: Dictionary,
  length: number,
  letter: string,
  limit = 200
): string[] {
  const lower = letter.toLowerCase();
  if (!/^[a-z]$/.test(lower)) return [];
  return dictionary.wordList
    .filter((w) => w.length === length && w[0] === lower)
    .slice(0, limit);
}

/** Get words ending with a suffix. */
export function getWordsEndingWith(dictionary: Dictionary, suffix: string, limit = 200): string[] {
  const lower = suffix.toLowerCase();
  if (!lower) return [];
  return dictionary.wordList
    .filter((w) => w.endsWith(lower) && w.length > lower.length)
    .slice(0, limit);
}

/** Get words containing a specific letter (limited). */
export function getWordsContaining(dictionary: Dictionary, letter: string, limit = 200): string[] {
  const lower = letter.toLowerCase();
  if (!/^[a-z]$/.test(lower)) return [];
  return dictionary.wordList.filter((w) => w.includes(lower)).slice(0, limit);
}

/** Get all valid Scrabble two-letter words. */
export function getTwoLetterWords(dictionary: Dictionary): string[] {
  return dictionary.wordList.filter((w) => w.length === 2);
}

/** Calculate Scrabble score (re-exported for convenience). */
export { calculateScrabbleScore, calculateWWFScore };
