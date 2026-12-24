"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import { Search, X, Shuffle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Toggle } from "@/components/ui/toggle";
import { toast } from "sonner";
import { useDictionary } from "./use-dictionary";
import { ResultsPanel } from "./results-panel";
import type { SolverResult } from "@/lib/wordforge/types";
import { solve } from "@/lib/wordforge/solver";
import type { SortMode } from "@/lib/wordforge/types";

const EXAMPLES = ["ecriamce", "lempa", "rathc", "kcloc", "swaer", "progrma"];

export function JumbleSolver() {
  const { dictionary, loading, error } = useDictionary();
  const [input, setInput] = useState("");
  const [result, setResult] = useState<SolverResult | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("length");
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const runSolve = useCallback(
    (rawInput: string) => {
      if (!dictionary) return;
      const trimmed = rawInput.trim();
      if (trimmed.length < 2) {
        setResult(null);
        return;
      }
      try {
        const r = solve(dictionary, trimmed, { minLength: 2, gameMode: "scrabble" });
        setResult(r);
      } catch (e) {
        console.error("Solve error:", e);
      }
    },
    [dictionary]
  );

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => runSolve(input), 120);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [input, runSolve]);

  const handleCopyAll = useCallback(() => {
    if (!result || result.words.length === 0) return;
    const text = result.words.map((w) => w.word.toUpperCase()).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`Copied ${result.words.length} words to clipboard`);
    });
  }, [result]);

  if (error) {
    return <div className="text-destructive text-sm">Failed to load dictionary.</div>;
  }

  return (
    <div className="space-y-5 [&_button]:min-h-11 [&_button]:min-w-11">
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter letters"
          aria-label="Jumbled letters to solve"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={12}
          className="h-14 pl-12 pr-24 text-base sm:text-lg font-medium rounded-xl border-2 bg-background focus-visible:ring-primary uppercase tracking-wider"
        />
        <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
          {input && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => {
                setInput("");
                setResult(null);
                inputRef.current?.focus();
              }}
              aria-label="Clear input"
              className="h-11 w-11"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>

      {loading && (
        <div className="space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className="h-full w-full animate-pulse bg-primary motion-reduce:animate-none" role="progressbar" aria-label="Loading dictionary" />
          </div>
          <p className="text-xs text-muted-foreground text-center">Loading dictionary…</p>
        </div>
      )}

      {!loading && (
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-xs text-muted-foreground mr-1">Try:</span>
            {EXAMPLES.map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => {
                  setInput(ex);
                  inputRef.current?.focus();
                }}
                className="rounded-md border border-border bg-card px-2 py-1 text-xs font-medium uppercase tracking-wider text-foreground hover:border-primary hover:bg-accent transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <Toggle pressed={sortMode === "length"} onPressedChange={() => setSortMode("length")} size="sm">Length</Toggle>
            <Toggle pressed={sortMode === "score"} onPressedChange={() => setSortMode("score")} size="sm">Score</Toggle>
            <Toggle pressed={sortMode === "alpha"} onPressedChange={() => setSortMode("alpha")} size="sm">A–Z</Toggle>
          </div>
        </div>
      )}

      {!loading && result && result.words.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
          <Badge variant="default" className="bg-primary/15 text-primary hover:bg-primary/20">
            {result.totalFound} words found
          </Badge>
          <Button variant="outline" size="sm" onClick={handleCopyAll}>Copy all</Button>
        </div>
      )}

      {!loading && result && (
        <ResultsPanel
          words={result.words}
          sortMode={sortMode}
          gameMode="scrabble"
        />
      )}
    </div>
  );
}
