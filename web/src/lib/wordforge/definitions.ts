/**
 * Build-time word definition loader.
 * Reads the pre-processed word-definitions.json and provides access
 * for the /words/[word] pSEO pages.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

export interface WordDefinition {
  /** Meanings: array of [partOfSpeech, definition] */
  m: [string, string][];
  /** Synonyms */
  s: string[];
  /** Antonyms */
  a: string[];
}

let cachedDefs: Map<string, WordDefinition> | null = null;
let cachedWordList: string[] | null = null;

/** Load all word definitions at build time. */
export function loadWordDefinitions(): Map<string, WordDefinition> {
  if (cachedDefs) return cachedDefs;

  const path = join(process.cwd(), "public", "data", "word-definitions.json");
  const raw = JSON.parse(readFileSync(path, "utf-8")) as Record<string, WordDefinition>;

  cachedDefs = new Map(Object.entries(raw));
  return cachedDefs;
}

/** Get the list of all words with definitions (for generateStaticParams). */
export function getWordDefinitionList(): string[] {
  if (cachedWordList) return cachedWordList;
  const defs = loadWordDefinitions();
  cachedWordList = [...defs.keys()].sort();
  return cachedWordList;
}

/** Get a single word's definition. */
export function getWordDefinition(word: string): WordDefinition | null {
  const defs = loadWordDefinitions();
  return defs.get(word.toLowerCase()) ?? null;
}

export function getPublishedDefinitionWords() {
  return getWordDefinitionList().slice(0, 7500);
}
