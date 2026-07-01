"use client";

import { useState, useCallback, useEffect, useMemo, useRef } from "react";
import { ArrowLeftRight, Copy } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useDictionary } from "./use-dictionary";
import { WordTile } from "./word-tile";
import { getAnagrams } from "@/lib/wordforge/solver";
import { calculateScrabbleScore, getHighestScoringWord } from "@/lib/wordforge/scrabble";
import { makeWordEntry } from "@/lib/wordforge/dictionary";

const EXAMPLES = ["listen", "triangle", "cinema", "dormitory", "astronomer", "debit card"];

export function AnagramSolver() {
  const { dictionary, loading, error } = useDictionary();
  const [input, setInput] = useState("");
  const [anagrams, setAnagrams] = useState<string[]>([]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const run = useCallback(
    (raw: string) => {
      if (!dictionary) return;
      const clean = raw.toLowerCase().replace(/[^a-z]/g, "");
      if (clean.length < 2) {
        setAnagrams([]);
        return;
      }
      const found = getAnagrams(dictionary, clean);
      setAnagrams(found);
    },
    [dictionary]
  );

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => run(input), 120);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [input, run]);

  const entries = useMemo(() => anagrams.map(makeWordEntry), [anagrams]);
  const best = useMemo(() => getHighestScoringWord(entries), [entries]);
  const inputScore = useMemo(() => calculateScrabbleScore(input.toLowerCase().replace(/[^a-z]/g, "")), [input]);

  const copyAll = useCallback(() => {
    if (anagrams.length === 0) return;
    const text = anagrams.map((w) => w.toUpperCase()).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`Copied ${anagrams.length} anagrams`);
    });
  }, [anagrams]);

  if (error) {
    return <div className="text-destructive text-sm">Failed to load dictionary.</div>;
  }

  return (
    <div className="space-y-5">
      <div className="relative">
        <ArrowLeftRight className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a word to find its anagrams..."
          aria-label="Word to find anagrams for"
          autoComplete="off"
          spellCheck={false}
          maxLength={15}
          className="h-14 pl-12 pr-4 text-base sm:text-lg font-medium rounded-xl border-2 bg-background focus-visible:ring-primary"
        />
      </div>

      {loading && (
        <p className="text-sm text-muted-foreground text-center">Loading dictionary…</p>
      )}

      {!loading && (
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs text-muted-foreground mr-1">Try:</span>
          {EXAMPLES.map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setInput(ex)}
              className="rounded-md border border-border bg-card px-2 py-1 text-xs font-medium text-foreground hover:border-primary hover:bg-accent transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      )}

      {!loading && dictionary && input.trim().length >= 2 && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default" className="bg-primary/15 text-primary hover:bg-primary/20">
                {anagrams.length} anagram{anagrams.length !== 1 ? "s" : ""}
              </Badge>
              {inputScore > 0 && (
                <span className="text-xs text-muted-foreground">
                  Tile value: <span className="text-foreground font-bold">{inputScore}</span> pts
                </span>
              )}
              {best && anagrams.length > 0 && (
                <span className="text-xs text-muted-foreground">
                  Best: <span className="text-foreground font-bold uppercase">{best.word}</span> ({best.score} pts)
                </span>
              )}
            </div>
            {anagrams.length > 0 && (
              <Button variant="outline" size="sm" onClick={copyAll}>
                <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy all
              </Button>
            )}
          </div>

          {anagrams.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-8 text-center">
              <p className="text-muted-foreground">
                No anagrams found for <span className="font-semibold uppercase text-foreground">{input.toLowerCase().replace(/[^a-z]/g, "")}</span>.
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                This word&apos;s letters don&apos;t form any other valid English words.
              </p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {entries.map((e, i) => (
                <WordTile key={e.word} word={e.word} score={e.score} index={i} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
