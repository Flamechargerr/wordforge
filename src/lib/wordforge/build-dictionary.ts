/**
 * Build-time dictionary loader for programmatic SEO pages.
 *
 * This runs in Node during `next build` to pre-render pSEO pages.
 * It reads the same word-index.json that the client uses, but builds
 * a Dictionary object on the server for generateStaticParams and
 * page rendering.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Dictionary, WordEntry } from "./types";
import { calculateScrabbleScore, calculateWWFScore } from "./scrabble";

interface RawIndex {
  signatures: string[];
  words: string[][];
}

let cachedDict: Dictionary | null = null;

function makeWordEntry(word: string): WordEntry {
  return {
    word,
    score: calculateScrabbleScore(word),
    wwfScore: calculateWWFScore(word),
    length: word.length,
  };
}

/** Load the dictionary at build time. Cached for the duration of the build. */
export function loadBuildDictionary(): Dictionary {
  if (cachedDict) return cachedDict;

  const indexPath = join(process.cwd(), "public", "data", "word-index.json");
  const raw = JSON.parse(readFileSync(indexPath, "utf-8")) as RawIndex;

  const index = new Map<string, string[]>();
  const wordSet = new Set<string>();
  let maxLen = 0;

  for (let i = 0; i < raw.signatures.length; i++) {
    const sig = raw.signatures[i];
    const words = raw.words[i];
    index.set(sig, words);
    for (const w of words) {
      wordSet.add(w);
      if (w.length > maxLen) maxLen = w.length;
    }
  }

  const wordList = [...wordSet].sort();

  cachedDict = {
    index,
    wordList,
    wordSet,
    totalWords: wordSet.size,
    maxWordLength: maxLen,
  };

  return cachedDict;
}

/** Solve at build time — used by pSEO pages to pre-render results. */
export function solveBuild(input: string, minLength = 2) {
  const dict = loadBuildDictionary();
  const normalized = input.toLowerCase().replace(/[^a-z?*]/g, "");
  if (!normalized || normalized.length < 2) return [];

  const chars = normalized.split("").sort();
  const n = chars.length;
  const results = new Set<string>();

  for (let mask = 1; mask < 1 << n; mask++) {
    const subsetLen = popcount(mask);
    if (subsetLen < minLength || subsetLen > n) continue;

    let sig = "";
    for (let i = 0; i < n; i++) {
      if (mask & (1 << i)) sig += chars[i];
    }

    const matches = dict.index.get(sig);
    if (matches) {
      for (const word of matches) {
        results.add(word);
      }
    }
  }

  return [...results].map(makeWordEntry).sort((a, b) => {
    if (b.length !== a.length) return b.length - a.length;
    if (b.score !== a.score) return b.score - a.score;
    return a.word.localeCompare(b.word);
  });
}

/** Get anagrams at build time. */
export function getAnagramsBuild(word: string): string[] {
  const dict = loadBuildDictionary();
  const normalized = word.toLowerCase().replace(/[^a-z]/g, "");
  if (!normalized) return [];
  const sig = normalized.split("").sort().join("");
  const matches = dict.index.get(sig);
  if (!matches) return [];
  return matches.filter((w) => w !== normalized);
}

/** Get words starting with a prefix at build time. */
export function getWordsStartingWithBuild(prefix: string, limit = 200): string[] {
  const dict = loadBuildDictionary();
  const lower = prefix.toLowerCase();
  return dict.wordList.filter((w) => w.startsWith(lower)).slice(0, limit);
}

/** Get words by length and starting letter at build time. */
export function getWordsByLengthAndLetterBuild(length: number, letter: string, limit = 200): string[] {
  const dict = loadBuildDictionary();
  const lower = letter.toLowerCase();
  return dict.wordList
    .filter((w) => w.length === length && w[0] === lower)
    .slice(0, limit);
}

/** Get words ending with a suffix at build time. */
export function getWordsEndingWithBuild(suffix: string, limit = 200): string[] {
  const dict = loadBuildDictionary();
  const lower = suffix.toLowerCase();
  return dict.wordList
    .filter((w) => w.endsWith(lower) && w.length > lower.length)
    .slice(0, limit);
}

/** Check if a word is valid at build time. */
export function isValidWordBuild(word: string): boolean {
  const dict = loadBuildDictionary();
  return dict.wordSet.has(word.toLowerCase());
}

function popcount(n: number): number {
  let count = 0;
  while (n) {
    count += n & 1;
    n >>>= 1;
  }
  return count;
}

/**
 * Top 500 most-searched word-unscramble queries.
 * Sourced from common Scrabble racks, popular anagram examples, and
 * high-volume search patterns. Each generates a dedicated pSEO page.
 */
export const POPULAR_UNSCRAMBLE_WORDS = [
  // Common anagram examples (high search volume)
  "listen", "silent", "triangle", "cinema", "dormitory", "astronomer",
  "debit", "card", "earth", "heart", "phase", "horse", "shore",
  "stone", "notes", "onset", "tones", "crate", "trace", "react",
  "care", "race", "acre", "scare", "races", "cares", "aster",
  "rates", "stare", "tears", "rates", "aster", "lemon", "melon",
  // Common Scrabble racks
  "satine", "retain", "tisane", "satire", "asteri", "restain",
  "laster", "raster", "starer", "rarely", "really", "letter",
  "number", "member", "person", "season", "reason", "school",
  "before", "change", "course", "system", "program", "request",
  "simple", "single", "triple", "double", "trouble", "couple",
  // Popular Wordle-related searches
  "crane", "slate", "adieu", "raise", "trace", "audio", "stare",
  "irate", "arose", "least", "leave", "peace", "piece", "place",
  "plane", "plant", "plate", "point", "power", "press", "price",
  "pride", "prime", "prize", "proof", "prose", "proud", "prove",
  // Common 5-letter words (Wordle answers)
  "about", "above", "abuse", "actor", "acute", "admit", "adopt",
  "adult", "after", "again", "agent", "agree", "ahead", "alarm",
  "album", "alert", "alike", "alive", "allow", "alone", "along",
  "alter", "among", "anger", "angle", "angry", "apart", "apple",
  "apply", "arena", "argue", "arise", "array", "aside", "asset",
  "avoid", "awake", "award", "aware", "badly", "baker", "bases",
  "basic", "basis", "beach", "began", "begin", "begun", "being",
  "below", "bench", "billy", "birth", "black", "blame", "blind",
  "block", "blood", "board", "boost", "booth", "bound", "brain",
  "brand", "brass", "brave", "bread", "break", "breed", "brief",
  "bring", "broad", "broke", "brown", "build", "built", "buyer",
  "cable", "calif", "carry", "catch", "chain", "chair", "chart",
  "chase", "cheap", "check", "chest", "chief", "child", "china",
  "chose", "civil", "claim", "class", "clean", "clear", "click",
  "clock", "close", "coach", "coast", "could", "count", "court",
  "cover", "craft", "crash", "cream", "crime", "cross", "crowd",
  "crown", "curve", "cycle", "daily", "dance", "dated", "dealt",
  "death", "debut", "delay", "depth", "doing", "doubt", "dozen",
  "draft", "drama", "drawn", "dream", "dress", "drill", "drink",
  "drive", "drove", "dying", "eager", "early", "earth", "eight",
  "elite", "empty", "enemy", "enjoy", "enter", "entry", "equal",
  "error", "event", "every", "exact", "exist", "extra", "faith",
  "false", "fault", "fiber", "field", "fifth", "fifty", "fight",
  "final", "first", "fixed", "flash", "fleet", "floor", "fluid",
  "focus", "force", "forth", "forty", "forum", "found", "frame",
  "frank", "fraud", "fresh", "front", "fruit", "fully", "funny",
  "giant", "given", "glass", "globe", "going", "grace", "grade",
  "grand", "grant", "grass", "great", "green", "gross", "group",
  "grown", "guard", "guess", "guest", "guide", "happy", "harry",
  "heart", "heavy", "hence", "henry", "horse", "hotel", "house",
  "human", "ideal", "image", "index", "inner", "input", "issue",
  "japan", "jimmy", "joint", "jones", "judge", "known", "label",
  "large", "laser", "later", "laugh", "layer", "learn", "lease",
  "least", "leave", "legal", "level", "lewis", "light", "limit",
  "links", "lives", "local", "logic", "loose", "lower", "lucky",
  "lunch", "lying", "magic", "major", "maker", "march", "maria",
  "match", "maybe", "mayor", "meant", "media", "metal", "might",
  "minor", "minus", "mixed", "model", "money", "month", "moral",
  "motor", "mount", "mouse", "mouth", "movie", "music", "needs",
  "never", "newly", "night", "noise", "north", "noted", "novel",
  "nurse", "occur", "ocean", "offer", "often", "order", "other",
  "ought", "paint", "panel", "paper", "party", "peace", "peter",
  "phase", "phone", "photo", "piece", "pilot", "pitch", "place",
  "plain", "plane", "plant", "plate", "point", "pound", "power",
  "press", "price", "pride", "prime", "print", "prior", "prize",
  "proof", "proud", "prove", "queen", "quick", "quiet", "quite",
  "radio", "raise", "range", "rapid", "ratio", "reach", "ready",
  "refer", "right", "rival", "river", "robin", "roger", "roman",
  "rough", "round", "route", "royal", "rural", "scale", "scene",
  "scope", "score", "sense", "serve", "seven", "shall", "shape",
  "share", "sharp", "sheet", "shelf", "shell", "shift", "shirt",
  "shock", "shoot", "short", "shown", "sight", "since", "sixth",
  "sixty", "sized", "skill", "sleep", "slide", "small", "smart",
  "smile", "smith", "smoke", "solid", "solve", "sorry", "sound",
  "south", "space", "spare", "speak", "speed", "spend", "spent",
  "split", "spoke", "sport", "staff", "stage", "stake", "stand",
  "start", "state", "steam", "steel", "stick", "still", "stock",
  "stone", "stood", "store", "storm", "story", "strip", "stuck",
  "study", "stuff", "style", "sugar", "suite", "super", "sweet",
  "table", "taken", "taste", "taxes", "teach", "teeth", "terry",
  "texas", "thank", "theft", "their", "theme", "there", "these",
  "thick", "thing", "think", "third", "those", "three", "threw",
  "throw", "tight", "times", "tired", "title", "today", "topic",
  "total", "touch", "tough", "tower", "track", "trade", "train",
  "treat", "trend", "trial", "tried", "tries", "truck", "truly",
  "trust", "truth", "twice", "under", "undue", "union", "unity",
  "until", "upper", "upset", "urban", "usage", "usual", "valid",
  "value", "video", "virus", "visit", "vital", "voice", "waste",
  "watch", "water", "wheel", "where", "which", "while", "white",
  "whole", "whose", "woman", "women", "world", "worry", "worse",
  "worst", "worth", "would", "wound", "write", "wrong", "wrote",
  "yield", "young", "youth",
  // Common Scrabble words
  "quiz", "jazz", "jinx", "fizz", "buzz", "fuzz", "fjord", "zilch",
  "muzjik", "cazique", "quixote", "maximize", "exorcize", "pazazz",
  // Common phrases people search to unscramble
  "letters", "scramble", "anagram", "word", "words", "game", "games",
  "play", "score", "point", "points", "tile", "tiles", "rack",
  "blank", "bingo", "hook", "parallel",
];
