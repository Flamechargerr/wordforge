/**
 * Wordle solver / hint engine.
 *
 * Given a series of guesses with color states, filters the dictionary
 * down to the candidate 5-letter words that match.
 *
 * Color states follow standard Wordle rules:
 *  - correct (green): letter is in the word AND in this position
 *  - present (yellow): letter is in the word but NOT in this position
 *  - absent (gray): letter is NOT in the word (with multiplicity caveat)
 */

import type { Dictionary, WordleCharState } from './types';

export interface WordleGuess {
  word: string;
  states: WordleCharState[];
}

export interface WordleFilter {
  /** Position constraints: index -> required letter ('' if unknown) */
  positions: string[];
  /** Letters known to be present (with min count) */
  present: Map<string, number>;
  /** Letters known to be absent (with max count) */
  absent: Map<string, number>;
  /** Letters NOT at specific positions */
  notAtPosition: Map<number, Set<string>>;
}

/** Build a WordleFilter from a list of guesses. */
export function buildWordleFilter(guesses: WordleGuess[]): WordleFilter {
  const positions = ['', '', '', '', ''];
  const present = new Map<string, number>();
  const absent = new Map<string, number>();
  const notAtPosition = new Map<number, Set<string>>();

  // Track the maximum known count for each letter (from correct + present)
  const knownMinCounts = new Map<string, number>();

  for (const guess of guesses) {
    const word = guess.word.toLowerCase();
    const states = guess.states;

    // First pass: count greens
    const greenLetters = new Map<string, number>();
    for (let i = 0; i < 5; i++) {
      if (states[i] === 'correct') {
        positions[i] = word[i];
        greenLetters.set(word[i], (greenLetters.get(word[i]) ?? 0) + 1);
      }
    }

    // Second pass: yellows and grays
    const yellowLetters = new Map<string, number>();
    for (let i = 0; i < 5; i++) {
      const ch = word[i];
      if (states[i] === 'present') {
        yellowLetters.set(ch, (yellowLetters.get(ch) ?? 0) + 1);
        if (!notAtPosition.has(i)) notAtPosition.set(i, new Set());
        notAtPosition.get(i)!.add(ch);
      }
    }

    // Update minimum known count: green + yellow for same letter
    const allLetters = new Set([...greenLetters.keys(), ...yellowLetters.keys()]);
    for (const ch of allLetters) {
      const total = (greenLetters.get(ch) ?? 0) + (yellowLetters.get(ch) ?? 0);
      const known = knownMinCounts.get(ch) ?? 0;
      if (total > known) knownMinCounts.set(ch, total);
    }

    // Third pass: grays — only count as "absent" if not enough yellows/greens
    for (let i = 0; i < 5; i++) {
      const ch = word[i];
      if (states[i] === 'absent') {
        const maximum = (greenLetters.get(ch) ?? 0) + (yellowLetters.get(ch) ?? 0);
        absent.set(ch, Math.min(maximum, absent.get(ch) ?? Infinity));
        // Also: not at this position (defensive)
        if (!notAtPosition.has(i)) notAtPosition.set(i, new Set());
        notAtPosition.get(i)!.add(ch);
      }
    }
  }

  // Convert knownMinCounts to present
  for (const [ch, count] of knownMinCounts.entries()) {
    present.set(ch, count);
  }

  return { positions, present, absent, notAtPosition };
}

/** Filter the dictionary for words that match the WordleFilter. */
export function filterWordle(dictionary: Dictionary, filter: WordleFilter): string[] {
  const candidates: string[] = [];
  for (const word of dictionary.wordList) {
    if (word.length !== 5) continue;

    let ok = true;

    // Position constraints
    for (let i = 0; i < 5; i++) {
      if (filter.positions[i] && word[i] !== filter.positions[i]) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;

    // Not-at-position constraints
    for (let i = 0; i < 5; i++) {
      const banned = filter.notAtPosition.get(i);
      if (banned && banned.has(word[i])) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;

    // Present letters (with min count)
    const wordCounts = new Map<string, number>();
    for (const ch of word) wordCounts.set(ch, (wordCounts.get(ch) ?? 0) + 1);

    for (const [ch, minCount] of filter.present.entries()) {
      if ((wordCounts.get(ch) ?? 0) < minCount) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;

    // Absent letters (max count)
    for (const [ch, maxCount] of filter.absent.entries()) {
      if ((wordCounts.get(ch) ?? 0) > maxCount) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;

    candidates.push(word);
  }
  return candidates;
}

/** Score a word by letter frequency in the dictionary (for "best guess" suggestions). */
export function scoreWordByFrequency(word: string, freq: Map<string, number>): number {
  let score = 0;
  const seen = new Set<string>();
  for (const ch of word) {
    if (!seen.has(ch)) {
      score += freq.get(ch) ?? 0;
      seen.add(ch);
    }
  }
  return score;
}

/** Build letter frequency map from a word list. */
export function buildFrequencyMap(words: string[]): Map<string, number> {
  const freq = new Map<string, number>();
  for (const word of words) {
    for (const ch of new Set(word)) {
      freq.set(ch, (freq.get(ch) ?? 0) + 1);
    }
  }
  return freq;
}
