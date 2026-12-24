"use client";

import { useSyncExternalStore } from "react";
import { Sparkles, ArrowRight } from "lucide-react";
import { calculateScrabbleScore, calculateWWFScore } from "@/lib/wordforge/scrabble";

/**
 * Word of the Day — deterministic based on date.
 * Same word shown to all users on the same day (good for SEO + sharing).
 * Drives return visits (users come back daily for the new word).
 *
 * More return visits = more ad impressions = more revenue.
 */
const WORDS_OF_THE_DAY = [
  { word: "serendipity", note: "Finding something good without looking for it" },
  { word: "ephemeral", note: "Lasting for a very short time" },
  { word: "petrichor", note: "The smell of earth after rain" },
  { word: "mellifluous", note: "Sweet or musical; pleasant to hear" },
  { word: "luminous", note: "Full of or shedding light; bright" },
  { word: "quintessential", note: "Representing the most perfect example" },
  { word: "ethereal", note: "Extremely delicate and light; otherworldly" },
  { word: "resilient", note: "Able to recover quickly from difficulties" },
  { word: "wanderlust", note: "A strong desire to travel" },
  { word: "ineffable", note: "Too great to be expressed in words" },
  { word: "solitude", note: "The state of being alone without being lonely" },
  { word: "euphoria", note: "A feeling of intense happiness" },
  { word: "nostalgia", note: "Sentimental longing for the past" },
  { word: "clarity", note: "The quality of being clear and easy to understand" },
  { word: "tranquil", note: "Free from disturbance; calm" },
  { word: "curiosity", note: "A strong desire to learn or know something" },
  { word: "gratitude", note: "The quality of being thankful" },
  { word: "courage", note: "The ability to do something that frightens you" },
  { word: "wisdom", note: "The quality of having experience and good judgment" },
  { word: "harmony", note: "A pleasing combination of elements" },
  { word: "freedom", note: "The power to act without restraint" },
  { word: "wonder", note: "A feeling of surprise mingled with admiration" },
  { word: "passion", note: "Strong and barely controllable emotion" },
  { word: "mystery", note: "Something that is difficult to explain" },
  { word: "balance", note: "An even distribution of weight enabling steadiness" },
  { word: "journey", note: "An act of traveling from one place to another" },
  { word: "victory", note: "An act of defeating an opponent" },
  { word: "infinity", note: "The state of being endless" },
  { word: "paradise", note: "A place of perfect happiness" },
  { word: "miracle", note: "An extraordinary event that is not explicable by natural laws" },
  { word: "whisper", note: "To speak very softly" },
];

/**
 * Returns the Word of the Day based on the current date.
 * Deterministic: same word for all users on the same day.
 */
export function getWordOfDay(date = new Date()): { word: string; note: string } {
  const day = Math.floor(date.getTime() / 86400000);
  return WORDS_OF_THE_DAY[day % WORDS_OF_THE_DAY.length];
}

function watchDay(refresh: () => void) {
  const timer = setInterval(refresh, 60_000);
  return () => clearInterval(timer);
}

export function WordOfDay() {
  const day = useSyncExternalStore(watchDay, () => Math.floor(Date.now() / 86400000), () => 0);
  const date = new Date(day * 86400000);
  const { word, note } = getWordOfDay(date);
  const scrabbleScore = calculateScrabbleScore(word);
  const wwfScore = calculateWWFScore(word);

  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-2xl border border-primary/30 bg-gradient-to-br from-primary/5 via-cyan-500/5 to-transparent p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="h-4 w-4 text-primary" />
          <span className="text-xs font-semibold uppercase tracking-wider text-primary">
            {day ? "Word of the Day" : "Vocabulary practice"}
          </span>
          <span className="text-xs text-muted-foreground ml-auto">
            {day > 0 && date.toLocaleDateString("en-US", { timeZone: "UTC", month: "long", day: "numeric", year: "numeric" })}
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight uppercase mb-2">
          {word}
        </h2>

        <p className="text-base text-muted-foreground italic mb-4">
          {note}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-sm">
          <span className="flex items-center gap-1.5">
            <span className="text-muted-foreground">Scrabble:</span>
            <strong className="text-foreground">{scrabbleScore} pts</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-muted-foreground">WWF:</span>
            <strong className="text-foreground">{wwfScore} pts</strong>
          </span>
          <span className="flex items-center gap-1.5">
            <span className="text-muted-foreground">Length:</span>
            <strong className="text-foreground">{word.length} letters</strong>
          </span>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          <a
            href="/words/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline"
          >
            Browse definitions <ArrowRight className="h-3.5 w-3.5" />
          </a>
          <a
            href={`/unscramble/#letters=${word}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Unscramble {word.toUpperCase()} <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
