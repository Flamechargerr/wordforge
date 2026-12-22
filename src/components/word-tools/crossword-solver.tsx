"use client";

import { useState, useCallback, useEffect, useRef, useMemo } from "react";
import { Search, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { useDictionary } from "./use-dictionary";
import { WordTile } from "./word-tile";
import { makeWordEntry } from "@/lib/wordforge/dictionary";

const EXAMPLES = ["_a_i_", "c___s", "s_a_e", "p_z_a", "b_d_", "_a_k_"];

export function CrosswordSolver() {
  const { dictionary, loading, error } = useDictionary();
  const [pattern, setPattern] = useState("");
  const [results, setResults] = useState<ReturnType<typeof makeWordEntry>[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const run = useCallback(
    (raw: string) => {
      if (!dictionary) return;
      const clean = raw.toLowerCase().replace(/[^a-z_]/g, "");
      if (clean.length < 2) {
        setResults([]);
        return;
      }

      // Convert pattern to regex: _ becomes . (any single char)
      // Letters must match exactly at their positions
      const regex = new RegExp(`^${clean.replace(/_/g, ".")}$`);
      const matched = dictionary.wordList
        .filter((w) => regex.test(w))
        .slice(0, 301);

      setResults(matched.map(makeWordEntry));
    },
    [dictionary]
  );

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => run(pattern), 150);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [pattern, run]);

  const hasPattern = pattern.replace(/[^a-z_]/gi, "").length >= 2;

  const copyAll = useCallback(() => {
    if (results.length === 0) return;
    const text = results.slice(0, 300).map((w) => w.word.toUpperCase()).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`Copied ${Math.min(300, results.length)} words`);
    });
  }, [results]);

  if (error) return <div className="text-destructive text-sm">Failed to load dictionary.</div>;

  return (
    <div className="space-y-5 [&_button]:min-h-11 [&_button]:min-w-11">
      <div className="rounded-xl bg-muted/40 p-4 text-sm text-muted-foreground">
        Enter your crossword pattern using <strong className="text-foreground">letters</strong> for
        known positions and <strong className="text-foreground">underscores (_)</strong> for unknown
        letters. Example: <code className="bg-card px-1.5 py-0.5 rounded text-foreground">c___s</code> finds
        5-letter words with C at the start and S at the end (cross, class, chess, etc.).
      </div>

      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          value={pattern}
          onChange={(e) => setPattern(e.target.value)}
          placeholder="e.g. c___s or s_a_e or _a_k_"
          aria-label="Crossword pattern"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={15}
          className="h-14 pl-12 pr-12 text-base sm:text-lg font-mono font-medium rounded-xl border-2 bg-background focus-visible:ring-primary tracking-wider"
        />
        {pattern && (
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => {
              setPattern("");
              setResults([]);
              inputRef.current?.focus();
            }}
            aria-label="Clear pattern"
            className="absolute right-2 top-1/2 -translate-y-1/2 h-11 w-11"
          >
            <X className="h-4 w-4" />
          </Button>
        )}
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
              onClick={() => {
                setPattern(ex);
                inputRef.current?.focus();
              }}
              className="min-h-11 min-w-11 rounded-md border border-border bg-card px-2 py-1 text-xs font-mono font-medium text-foreground hover:border-primary hover:bg-accent transition-colors"
            >
              {ex}
            </button>
          ))}
        </div>
      )}

      {!loading && hasPattern && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
          <Badge variant="default" className="bg-primary/15 text-primary hover:bg-primary/20">
            {results.length > 300 ? "First 300 matches" : results.length === 1 ? "1 match" : results.length + " matches"}
          </Badge>
          {results.length > 0 && (
            <Button variant="outline" size="sm" onClick={copyAll}>Copy all</Button>
          )}
        </div>
      )}

      {!loading && hasPattern && results.length === 0 && (
        <div className="rounded-xl border border-dashed border-border p-8 text-center">
          <p className="text-muted-foreground">
            No words match this pattern. Try different letters or fewer constraints.
          </p>
        </div>
      )}

      {!loading && !hasPattern && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <p className="text-muted-foreground">
            Enter a pattern with letters and underscores to find matching words.
          </p>
        </div>
      )}

      {!loading && results.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {results.slice(0, 300).map((w, i) => (
            <WordTile key={w.word} word={w.word} score={w.score} index={i} size="sm" />
          ))}
        </div>
      )}
    </div>
  );
}
