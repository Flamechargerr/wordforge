/**
 * Core types for the WordForge dictionary and solver engine.
 */

export interface WordEntry {
  /** The canonical lowercase word */
  word: string;
  /** Scrabble tile score */
  score: number;
  /** Words With Friends tile score */
  wwfScore: number;
  /** Word length */
  length: number;
}

export interface Dictionary {
  /** Sorted-key index: signature -> words with that signature */
  index: Map<string, string[]>;
  /** Flat sorted word list */
  wordList: string[];
  /** Set of all valid words (for O(1) validity check) */
  wordSet: Set<string>;
  /** Total word count */
  totalWords: number;
  /** Maximum word length in the dictionary */
  maxWordLength: number;
}

export interface SolverOptions {
  minLength?: number;
  maxLength?: number;
  limit?: number;
  prefix?: string;
  suffix?: string;
  contains?: string;
  gameMode?: 'scrabble' | 'wwf';
}

export interface SolverResult {
  words: WordEntry[];
  input: string;
  solveTimeMs: number;
  wasTruncated: boolean;
  totalFound: number;
}

export interface WordGroup {
  length: number;
  words: WordEntry[];
}

export type SortMode = 'length' | 'score' | 'alpha';

/** Scrabble tile values for standard English (TWL) */
export const SCRABBLE_TILE_VALUES: Record<string, number> = {
  a: 1, b: 3, c: 3, d: 2, e: 1, f: 4, g: 2, h: 4, i: 1,
  j: 8, k: 5, l: 1, m: 3, n: 1, o: 1, p: 3, q: 10, r: 1,
  s: 1, t: 1, u: 1, v: 4, w: 4, x: 8, y: 4, z: 10,
};

/** Words With Friends tile values */
export const WWF_TILE_VALUES: Record<string, number> = {
  a: 1, b: 4, c: 4, d: 2, e: 1, f: 4, g: 3, h: 3, i: 1,
  j: 10, k: 5, l: 2, m: 4, n: 2, o: 1, p: 4, q: 10, r: 1,
  s: 1, t: 1, u: 2, v: 5, w: 4, x: 8, y: 4, z: 10,
};

/** Wordle tile colors */
export type WordleCharState = 'correct' | 'present' | 'absent' | 'unknown';

export interface WordlePattern {
  /** 5-letter pattern, e.g. "A_BCD" — _ means unknown */
  pattern: string;
  /** Letters known to be present but in wrong position */
  present: string[];
  /** Letters known to be absent */
  absent: string;
}
