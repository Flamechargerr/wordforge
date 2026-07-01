/**
 * Pure utility functions for Scrabble / WWF scoring and word manipulation.
 * No side effects, framework-agnostic.
 */

import { SCRABBLE_TILE_VALUES, WWF_TILE_VALUES } from './types';

/** Calculate the Scrabble score for a word. */
export function calculateScrabbleScore(word: string): number {
  if (!word) return 0;
  let score = 0;
  for (const ch of word.toLowerCase()) {
    score += SCRABBLE_TILE_VALUES[ch] ?? 0;
  }
  return score;
}

/** Calculate the Words With Friends score for a word. */
export function calculateWWFScore(word: string): number {
  if (!word) return 0;
  let score = 0;
  for (const ch of word.toLowerCase()) {
    score += WWF_TILE_VALUES[ch] ?? 0;
  }
  return score;
}

/** Generate the sorted signature of a word (letters sorted alphabetically). */
export function getSignature(word: string): string {
  return word.toLowerCase().split('').sort().join('');
}

/** Count occurrences of each letter in a word. */
export function getLetterCounts(word: string): Map<string, number> {
  const counts = new Map<string, number>();
  for (const ch of word.toLowerCase()) {
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  }
  return counts;
}

/** Check if a word can be formed from the available letter counts. */
export function canFormWord(word: string, available: Map<string, number>): boolean {
  const wordCounts = getLetterCounts(word);
  for (const [ch, count] of wordCounts.entries()) {
    if ((available.get(ch) ?? 0) < count) return false;
  }
  return true;
}

/** Normalize input letters: lowercase, keep a-z and wildcards (?, *, space). */
export function normalizeInput(input: string): string {
  return input.toLowerCase().replace(/[^a-z?* ]/g, '');
}

/** Validate that input is suitable for solving. */
export function validateInput(input: string): { valid: boolean; error?: string } {
  if (!input || input.length === 0) {
    return { valid: false, error: 'Please enter some letters' };
  }
  const letterOnlyLength = input.replace(/[?* ]/g, '').length;
  if (letterOnlyLength < 2) {
    return { valid: false, error: 'Enter at least 2 letters (wildcards do not count toward the 2-letter minimum).' };
  }
  if (input.length > 15) {
    return { valid: false, error: 'Maximum 15 letters allowed' };
  }
  return { valid: true };
}

/** Group words by their length, sorted descending. */
export function groupByLength<T extends { length: number }>(words: readonly T[]): { length: number; words: T[] }[] {
  const groups = new Map<number, T[]>();
  for (const word of words) {
    const existing = groups.get(word.length) ?? [];
    existing.push(word);
    groups.set(word.length, existing);
  }
  return Array.from(groups.entries())
    .map(([length, ws]) => ({ length, words: ws }))
    .sort((a, b) => b.length - a.length);
}

/** Get the longest word from a list. */
export function getLongestWord<T extends { length: number }>(words: readonly T[]): T | undefined {
  if (words.length === 0) return undefined;
  return words.reduce((longest, current) => (current.length > longest.length ? current : longest));
}

/** Get the highest-scoring word from a list. */
export function getHighestScoringWord<T extends { score: number }>(words: readonly T[]): T | undefined {
  if (words.length === 0) return undefined;
  return words.reduce((best, current) => (current.score > best.score ? current : best));
}

/** Population count (number of set bits in a number). */
export function popcount(n: number): number {
  let count = 0;
  while (n) {
    count += n & 1;
    n >>>= 1;
  }
  return count;
}
