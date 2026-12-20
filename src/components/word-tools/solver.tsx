"use client";

import { useState, useCallback, useRef, useEffect, useMemo } from "react";
import { Search, Settings2, X, Sparkles, Wand2, Shuffle } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Toggle } from "@/components/ui/toggle";
import { toast } from "sonner";
import { useDictionary } from "./use-dictionary";
import { ResultsPanel } from "./results-panel";
import type { SolverResult } from "@/lib/wordforge/types";
import { solve } from "@/lib/wordforge/solver";
import type { SortMode } from "@/lib/wordforge/types";

interface SolverProps {
  initialInput?: string;
  autoFocus?: boolean;
}

const EXAMPLES = ["listen", "triangle", "silent", "cinema", "aster", "dormitory"];

export function Solver({ initialInput = "", autoFocus = true }: SolverProps) {
  const [extended, setExtended] = useState(false);
  const { dictionary, loading, error } = useDictionary(extended);
  const [input, setInput] = useState(initialInput);
  const [result, setResult] = useState<SolverResult | null>(null);
  const [sortMode, setSortMode] = useState<SortMode>("length");
  const [gameMode, setGameMode] = useState<"scrabble" | "wwf">("scrabble");
  const [showFilters, setShowFilters] = useState(false);
  const [prefix, setPrefix] = useState("");
  const [suffix, setSuffix] = useState("");
  const [contains, setContains] = useState("");
  const [minLength, setMinLength] = useState(2);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const validLetters = useMemo(
    () => (input.match(/[a-z?*]/gi) ?? []).length,
    [input]
  );

  const runSolve = useCallback(
    (rawInput: string) => {
      if (!dictionary) return;
      const trimmed = rawInput.trim();
      if (trimmed.length < 2) {
        setResult(null);
        return;
      }
      try {
        const r = solve(dictionary, trimmed, {
          minLength,
          prefix: prefix || undefined,
          suffix: suffix || undefined,
          contains: contains || undefined,
          gameMode,
        });
        setResult(r);
      } catch (e) {
        console.error("Solve error:", e);
      }
    },
    [dictionary, minLength, prefix, suffix, contains, gameMode]
  );

  useEffect(() => {
    const readRack = () => {
      const rack = /^#letters=([a-z]{2,12})$/i.exec(window.location.hash)?.[1];
      if (rack) setInput(rack);
    };
    window.addEventListener("hashchange", readRack);
    const frame = requestAnimationFrame(readRack);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readRack);
    };
  }, []);

  // Debounced solving on input change
  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => runSolve(input), 120);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [input, runSolve]);

  useEffect(() => {
    if (autoFocus && !loading && dictionary && !window.location.hash && window.matchMedia("(pointer: fine)").matches && document.activeElement === document.body) {
      inputRef.current?.focus({ preventScroll: true });
    }
  }, [autoFocus, loading, dictionary]);

  // Keyboard shortcut: press "/" to focus the input, "Escape" to clear
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't interfere with typing in inputs
      const target = e.target as HTMLElement;
      if (target.tagName === "INPUT" || target.tagName === "TEXTAREA") {
        if (e.key === "Escape" && inputRef.current === target) {
          setInput("");
          setResult(null);
        }
        return;
      }
      // "/" focuses the search input (like GitHub, YouTube)
      if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleShuffle = useCallback(() => {
    const letters = input.split("");
    if (letters.length < 2) return;
    for (let i = letters.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [letters[i], letters[j]] = [letters[j], letters[i]];
    }
    setInput(letters.join(""));
  }, [input]);

  const handleCopyAll = useCallback(() => {
    if (!result || result.words.length === 0) return;
    const text = result.words.map((w) => w.word.toUpperCase()).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`Copied ${result.words.length} words to clipboard`);
    });
  }, [result]);

  if (error) {
    return (
      <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-6 text-center">
        <p className="text-sm text-destructive">
          Could not load the dictionary. Please check your connection and refresh.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <label className="text-sm">Word list{" "}
        <select className="block w-full max-w-full rounded border bg-background p-2" value={extended ? "all" : "games"} onChange={e => setExtended(e.target.value === "all")}>
          <option value="games">Word games · ENABLE</option>
          <option value="all">Extended English · includes names and abbreviations</option>
        </select>
      </label>
      <div className="relative">
        <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter letters"
          aria-label="Letters to unscramble"
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          maxLength={12}
          className="h-14 pl-12 pr-24 text-base sm:text-lg font-medium rounded-xl border-2 bg-background focus-visible:ring-primary"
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
                inputRef.current?.focus({ preventScroll: true });
              }}
              aria-label="Clear input"
              className="h-9 w-9"
            >
              <X className="h-4 w-4" />
            </Button>
          )}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={handleShuffle}
            disabled={!input}
            aria-label="Shuffle letters"
            title="Shuffle letters"
            className="h-9 w-9"
          >
            <Shuffle className="h-4 w-4" />
          </Button>
        </div>
        {!input && (
          <kbd className="absolute right-14 top-1/2 -translate-y-1/2 hidden sm:inline-flex items-center justify-center h-5 px-1.5 rounded border border-border bg-muted text-[10px] font-mono text-muted-foreground pointer-events-none">
            /
          </kbd>
        )}
      </div>

      {/* Loading bar */}
      {loading && (
        <div className="space-y-2">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div
              className="h-full w-full animate-pulse bg-primary motion-reduce:animate-none ease-out"
              role="progressbar" aria-label="Loading dictionary"
            />
          </div>
          <p className="text-xs text-muted-foreground text-center">
            Loading 172,823 word dictionary…
          </p>
        </div>
      )}

      {/* Examples & sort */}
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
                  inputRef.current?.focus({ preventScroll: true });
                }}
                className="rounded-md border border-border bg-card px-2 py-1 text-xs font-medium text-foreground hover:border-primary hover:bg-accent transition-colors"
              >
                {ex}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1">
            <Toggle
              pressed={sortMode === "length"}
              onPressedChange={() => setSortMode("length")}
              size="sm"
              aria-label="Sort by length"
            >
              Length
            </Toggle>
            <Toggle
              pressed={sortMode === "score"}
              onPressedChange={() => setSortMode("score")}
              size="sm"
              aria-label="Sort by score"
            >
              Score
            </Toggle>
            <Toggle
              pressed={sortMode === "alpha"}
              onPressedChange={() => setSortMode("alpha")}
              size="sm"
              aria-label="Sort alphabetically"
            >
              A–Z
            </Toggle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowFilters((s) => !s)}
              className="ml-1"
            >
              <Settings2 className="h-4 w-4 mr-1" />
              Filters
            </Button>
          </div>
        </div>
      )}

      {/* Filters panel */}
      {showFilters && !loading && (
        <div className="fade-up rounded-xl border border-border bg-card p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="prefix" className="text-xs uppercase tracking-wider text-muted-foreground">
                Starts with
              </Label>
              <Input
                id="prefix"
                value={prefix}
                onChange={(e) => setPrefix(e.target.value.toLowerCase().replace(/[^a-z]/g, ""))}
                placeholder="e.g. re"
                className="h-9"
                maxLength={6}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="contains" className="text-xs uppercase tracking-wider text-muted-foreground">
                Contains
              </Label>
              <Input
                id="contains"
                value={contains}
                onChange={(e) => setContains(e.target.value.toLowerCase().replace(/[^a-z]/g, ""))}
                placeholder="e.g. ar"
                className="h-9"
                maxLength={6}
              />
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="suffix" className="text-xs uppercase tracking-wider text-muted-foreground">
                Ends with
              </Label>
              <Input
                id="suffix"
                value={suffix}
                onChange={(e) => setSuffix(e.target.value.toLowerCase().replace(/[^a-z]/g, ""))}
                placeholder="e.g. ing"
                className="h-9"
                maxLength={6}
              />
            </div>
          </div>
          <div className="flex flex-wrap items-end gap-4">
            <div className="space-y-1.5">
              <Label className="text-xs uppercase tracking-wider text-muted-foreground">
                Min letters: <span className="text-foreground font-bold">{minLength}</span>
              </Label>
              <input
                type="range"
                min={2}
                max={Math.max(2, validLetters)}
                value={minLength}
                onChange={(e) => setMinLength(Number(e.target.value))}
                className="w-40 accent-primary"
              />
            </div>
            <div className="flex items-center gap-2">
              <Switch
                id="wwf-mode"
                checked={gameMode === "wwf"}
                onCheckedChange={(c) => setGameMode(c ? "wwf" : "scrabble")}
              />
              <Label htmlFor="wwf-mode" className="text-sm cursor-pointer">
                WWF scoring
              </Label>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setPrefix("");
                setSuffix("");
                setContains("");
                setMinLength(2);
              }}
            >
              Reset
            </Button>
          </div>
        </div>
      )}

      {/* Results header */}
      {!loading && result && result.words.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default" className="bg-primary/15 text-primary hover:bg-primary/20">
              <Sparkles className="h-3 w-3 mr-1" />
              {result.totalFound} words found
            </Badge>
            <span className="text-xs text-muted-foreground tabular-nums">
              in {result.solveTimeMs.toFixed(1)} ms
            </span>
            {result.wasTruncated && (
              <Badge variant="outline" className="text-amber-600 border-amber-600/30 bg-amber-500/5">
                Truncated to 12 letters
              </Badge>
            )}
          </div>
          <Button variant="outline" size="sm" onClick={handleCopyAll}>
            Copy all
          </Button>
        </div>
      )}

      {/* Results */}
      {!loading && result && (
        <ResultsPanel
          words={result.words}
          sortMode={sortMode}
          gameMode={gameMode}
        />
      )}
    </div>
  );
}
