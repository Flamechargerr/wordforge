"use client";

import { useState, useMemo, useCallback } from "react";
import { Plus, Trash2, Lightbulb, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import shortlist from "@/lib/wordforge/shortlist.json";
import { useDictionary } from "./use-dictionary";
import { WordTile } from "./word-tile";
import type { WordleCharState } from "@/lib/wordforge/types";
import { buildWordleFilter, filterWordle, buildFrequencyMap, scoreWordByFrequency, type WordleGuess } from "@/lib/wordforge/wordle";
import { makeWordEntry } from "@/lib/wordforge/dictionary";

const WORDLE_LENGTH = 5;
const KEYBOARD_ROWS = [
  "qwertyuiop".split(""),
  "asdfghjkl".split(""),
  ["enter", ..."zxcvbnm".split("")],
];

const COLOR_STATES: { value: WordleCharState; label: string; bg: string }[] = [
  { value: "absent", label: "Gray", bg: "bg-zinc-500 dark:bg-zinc-700 text-white" },
  { value: "present", label: "Yellow", bg: "bg-yellow-500 dark:bg-yellow-600 text-white" },
  { value: "correct", label: "Green", bg: "bg-emerald-500 dark:bg-emerald-600 text-white" },
];

function emptyGuess(): WordleGuess {
  return {
    word: "     ",
    states: ["unknown", "unknown", "unknown", "unknown", "unknown"],
  };
}

export function WordleHelper() {
  const { dictionary: source, loading, error } = useDictionary();
  const [wide, setWide] = useState(false);
  const dictionary = useMemo(() => source && !wide ? { ...source, wordList: shortlist } : source, [source, wide]);
  const [guesses, setGuesses] = useState<WordleGuess[]>([emptyGuess()]);

  // Compute candidates and best guesses from current state.
  // Using useMemo avoids setState-in-effect and recomputes whenever inputs change.
  const { candidates, topGuesses, total } = useMemo(() => {
    if (!dictionary) return { total: 0, candidates: [] as string[], topGuesses: [] as string[] };
    const valid = guesses.filter((g) => {
      const w = g.word.toLowerCase().replace(/[^a-z]/g, "");
      return w.length === WORDLE_LENGTH && g.states.some((s) => s !== "unknown");
    });
    if (valid.length === 0) {
      const all5 = dictionary.wordList.filter((w) => w.length === WORDLE_LENGTH);
      const freq = buildFrequencyMap(all5);
      const sorted = all5
        .map((w) => ({ w, s: scoreWordByFrequency(w, freq) }))
        .sort((a, b) => b.s - a.s)
        .slice(0, 30)
        .map((x) => x.w);
      return { total: all5.length, candidates: all5.slice(0, 100), topGuesses: sorted };
    }
    const filter = buildWordleFilter(valid);
    const matches = filterWordle(dictionary, filter);
    let top: string[] = [];
    if (matches.length > 0) {
      const freq = buildFrequencyMap(matches);
      top = matches
        .map((w) => ({ w, s: scoreWordByFrequency(w, freq) }))
        .sort((a, b) => b.s - a.s)
        .slice(0, 20)
        .map((x) => x.w);
    }
    return { total: matches.length, candidates: matches.slice(0, 200), topGuesses: top };
  }, [dictionary, guesses]);

  const updateGuess = useCallback((idx: number, word: string, states: WordleCharState[]) => {
    setGuesses((prev) => {
      const next = [...prev];
      next[idx] = { word, states };
      return next;
    });
  }, []);

  const addGuess = useCallback(() => {
    setGuesses((prev) => [...prev, emptyGuess()]);
  }, []);

  const removeGuess = useCallback((idx: number) => {
    setGuesses((prev) => prev.filter((_, i) => i !== idx));
  }, []);

  const candidateEntries = useMemo(() => candidates.map(makeWordEntry), [candidates]);
  const topEntries = useMemo(() => topGuesses.map(makeWordEntry), [topGuesses]);

  if (error) return <div className="text-destructive text-sm">Failed to load dictionary.</div>;

  return (
    <div className="space-y-5">
      <label className="text-sm"><input type="checkbox" checked={wide} onChange={e => setWide(e.target.checked)} /> Include all five-letter ENABLE guesses</label>
      <p className="text-xs">Start with a smaller vocabulary shortlist. Neither list is the official Wordle answer bank.</p>
      <div className="rounded-xl bg-muted/40 p-4 text-sm text-muted-foreground">
        <Lightbulb className="inline h-4 w-4 mr-1.5 text-primary" />
        Enter your guesses and tap each letter to cycle through Green → Yellow → Gray → Unset. We&apos;ll filter five-letter dictionary entries live.
      </div>

      <div className="space-y-3">
        {guesses.map((guess, idx) => (
          <GuessRow
            key={idx}
            guess={guess}
            onChange={(word, states) => updateGuess(idx, word, states)}
            onRemove={() => removeGuess(idx)}
            canRemove={guesses.length > 1}
          />
        ))}
      </div>

      <Button variant="outline" size="sm" onClick={addGuess}>
        <Plus className="h-4 w-4 mr-1.5" /> Add another guess
      </Button>

      {loading && <p className="text-sm text-muted-foreground text-center">Loading dictionary…</p>}

      {!loading && dictionary && (
        <div className="space-y-5 pt-2">
          {/* Top suggestions */}
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                Best Next Guesses
              </h3>
              <Badge variant="secondary" className="text-xs">{topEntries.length}</Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              Suggestions ranked by letter frequency in the matching list.
            </p>
            {topEntries.length === 0 ? (
              <p className="text-sm text-muted-foreground">No candidates left — check your inputs.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {topEntries.slice(0, 12).map((w, i) => (
                  <WordTile key={w.word} word={w.word} score={w.score} index={i} />
                ))}
              </div>
            )}
          </div>

          {/* All candidates */}
          <div className="space-y-2 pt-2 border-t border-border">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                  Possible Answers
                </h3>
                <Badge variant="secondary" className="text-xs">{candidates.length} of {total}</Badge>
              </div>
              {candidates.length > 0 && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    navigator.clipboard.writeText(candidates.map((w) => w.toUpperCase()).join("\n"));
                    toast.success(`Copied ${candidates.length} words`);
                  }}
                >
                  <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy shown
                </Button>
              )}
            </div>
            {candidates.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border p-6 text-center">
                <p className="text-muted-foreground">No words match your constraints.</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Double-check your letter colors — especially greens vs. yellows.
                </p>
              </div>
            ) : candidates.length > 500 ? (
              <p className="text-sm text-muted-foreground">
                {candidates.length} candidates. Add more guesses to narrow down.
              </p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {candidateEntries.map((w, i) => (
                  <WordTile key={w.word} word={w.word} score={w.score} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function GuessRow({
  guess,
  onChange,
  onRemove,
  canRemove,
}: {
  guess: WordleGuess;
  onChange: (word: string, states: WordleCharState[]) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  const setChar = (i: number, ch: string) => {
    const word = guess.word.split("");
    word[i] = ch || " ";
    onChange(word.join(""), guess.states);
  };

  const cycleState = (i: number) => {
    const states = [...guess.states];
    const order: WordleCharState[] = ["unknown", "correct", "present", "absent"];
    const idx = order.indexOf(states[i]);
    states[i] = order[(idx + 1) % order.length];
    onChange(guess.word, states);
  };

  const colorFor = (state: WordleCharState) => {
    switch (state) {
      case "correct": return "bg-emerald-700 text-white border-emerald-600 shadow-sm shadow-emerald-500/30";
      case "present": return "bg-yellow-400 text-zinc-950 border-yellow-600 shadow-sm shadow-yellow-500/30";
      case "absent": return "bg-zinc-500 dark:bg-zinc-700 text-white border-zinc-600 dark:border-zinc-800";
      default: return "bg-card text-foreground border-border hover:border-primary/40";
    }
  };

  return (
    <div className="flex flex-wrap items-start gap-2">
      <div className="flex flex-col gap-1.5">
        {/* The 5 colored tiles — click to cycle color */}
        <div className="flex gap-1.5">
          {Array.from({ length: WORDLE_LENGTH }).map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => cycleState(i)}
              className={`h-11 w-11 sm:h-12 sm:w-12 rounded-md border-2 font-bold text-xl uppercase flex items-center justify-center transition-all active:scale-95 ${colorFor(guess.states[i])}`}
              title={`Position ${i + 1}: click to cycle color (Green → Yellow → Gray → Unset)`}
              aria-label={`${guess.word[i]?.trim() || ""} Position ${i + 1} — ${guess.states[i]}`}
            >
              {guess.word[i] && guess.word[i] !== " " ? guess.word[i] : ""}
            </button>
          ))}
        </div>
        {/* The 5 letter inputs — type to set letters */}
        <div className="flex gap-1.5">
          {Array.from({ length: WORDLE_LENGTH }).map((_, i) => (
            <input
              key={i}
              type="text"
              value={guess.word[i] === " " ? "" : guess.word[i]}
              onChange={(e) => setChar(i, e.target.value.slice(-1).toLowerCase().replace(/[^a-z]/g, ""))}
              maxLength={1}
              className="h-11 w-11 sm:h-11 sm:w-12 rounded border border-border bg-background text-center text-xs font-medium outline-none focus:border-primary focus:ring-1 focus:ring-primary uppercase"
              aria-label={`Letter ${i + 1}`}
              placeholder="·"
            />
          ))}
        </div>
      </div>
      {canRemove && (
        <Button variant="ghost" size="icon" onClick={onRemove} aria-label="Remove guess" className="mt-1">
          <Trash2 className="h-4 w-4 text-muted-foreground" />
        </Button>
      )}
    </div>
  );
}
