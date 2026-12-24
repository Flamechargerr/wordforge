"use client";

import { useState, useMemo, useCallback } from "react";
import { Calculator } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Toggle } from "@/components/ui/toggle";
import { Badge } from "@/components/ui/badge";
import { useDictionary } from "./use-dictionary";
import { calculateScrabbleScore, calculateWWFScore } from "@/lib/wordforge/scrabble";
import { isValidWord } from "@/lib/wordforge/solver";
import { SCRABBLE_TILE_VALUES, WWF_TILE_VALUES } from "@/lib/wordforge/types";
import { cn } from "@/lib/utils";

const TILE_COLORS_SCRABBLE: Record<string, string> = {
  // Bonus letters get a richer tile
  q: "bg-rose-500 text-white", z: "bg-rose-500 text-white",
  j: "bg-orange-500 text-white", x: "bg-orange-500 text-white",
  k: "bg-amber-500 text-white",
  b: "bg-sky-500/80 text-white", c: "bg-sky-500/80 text-white", p: "bg-sky-500/80 text-white",
  f: "bg-emerald-500/80 text-white", h: "bg-emerald-500/80 text-white", v: "bg-emerald-500/80 text-white",
  w: "bg-emerald-500/80 text-white", y: "bg-emerald-500/80 text-white",
  m: "bg-violet-500/80 text-white", g: "bg-violet-500/80 text-white",
  d: "bg-cyan-500/70 text-white", l: "bg-cyan-500/70 text-white",
  // 1-point letters
  a: "bg-card border border-border text-foreground", e: "bg-card border border-border text-foreground",
  i: "bg-card border border-border text-foreground", o: "bg-card border border-border text-foreground",
  n: "bg-card border border-border text-foreground", r: "bg-card border border-border text-foreground",
  s: "bg-card border border-border text-foreground", t: "bg-card border border-border text-foreground",
  u: "bg-card border border-border text-foreground",
};

export function ScrabbleChecker() {
  const { dictionary, loading } = useDictionary();
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"scrabble" | "wwf">("scrabble");
  const clean = input.toLowerCase().replace(/[^a-z]/g, "");
  const score = useMemo(
    () => (mode === "scrabble" ? calculateScrabbleScore(clean) : calculateWWFScore(clean)),
    [clean, mode]
  );
  const valid = useMemo(
    () => (dictionary ? isValidWord(dictionary, clean) : false),
    [dictionary, clean]
  );
  const values = mode === "scrabble" ? SCRABBLE_TILE_VALUES : WWF_TILE_VALUES;

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Toggle pressed={mode === "scrabble"} onPressedChange={() => setMode("scrabble")} size="sm" aria-label="Scrabble scoring">
          Scrabble
        </Toggle>
        <Toggle pressed={mode === "wwf"} onPressedChange={() => setMode("wwf")} size="sm" aria-label="Words With Friends scoring">
          Words With Friends
        </Toggle>
      </div>

      <div className="relative">
        <Calculator className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          aria-label="Word to score"
          placeholder="Type a word to score..."
          autoComplete="off"
          spellCheck={false}
          className="h-14 pl-12 pr-4 text-base sm:text-lg font-medium rounded-xl border-2 bg-background focus-visible:ring-primary uppercase tracking-wider"
        />
      </div>

      <p className="text-sm text-muted-foreground">Base tile values only. Check your game edition for word eligibility. Blanks score zero and board bonuses are separate.</p>
      {clean && (
        <>
          {/* Visual tiles */}
          <div className="flex flex-wrap gap-1.5 justify-center py-4">
            {clean.split("").map((ch, i) => (
              <div
                key={i}
                className={cn(
                  "h-14 w-14 sm:h-16 sm:w-16 rounded-md flex flex-col items-center justify-center font-bold",
                  TILE_COLORS_SCRABBLE[ch] ?? "bg-card border border-border text-foreground"
                )}
              >
                <span className="text-xl sm:text-2xl uppercase leading-none">{ch}</span>
                <span className="text-[10px] mt-0.5 opacity-90">{values[ch] ?? 0}</span>
              </div>
            ))}
          </div>

          {/* Score summary */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Total Score</div>
              <div className="text-3xl font-extrabold text-primary mt-1 tabular-nums">{score}</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-center">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Letters</div>
              <div className="text-3xl font-extrabold text-foreground mt-1 tabular-nums">{clean.length}</div>
            </div>
            <div className="rounded-xl border border-border bg-card p-4 text-center col-span-2 sm:col-span-1">
              <div className="text-xs uppercase tracking-wider text-muted-foreground">Dictionary</div>
              {loading ? (
                <div className="text-sm text-muted-foreground mt-2">Loading…</div>
              ) : !dictionary ? (
                <div role="status" className="mt-2 text-sm text-muted-foreground">Word list unavailable. Tile scores still work.</div>
              ) : valid ? (
                <Badge variant="default" className="mt-2 bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/20">
                  In WordForge list
                </Badge>
              ) : (
                <Badge variant="outline" className="mt-2 text-amber-600 border-amber-600/30 bg-amber-500/5">
                  Outside WordForge list
                </Badge>
              )}
            </div>
          </div>

          {/* Tile values reference */}
          <details className="rounded-xl border border-border bg-muted/30 p-4">
            <summary className="cursor-pointer text-sm font-semibold">
              {mode === "scrabble" ? "Scrabble" : "Words With Friends"} tile values
            </summary>
            <div className="mt-3 grid grid-cols-6 sm:grid-cols-9 gap-2">
              {Object.entries(values).map(([ch, val]) => (
                <div key={ch} className="rounded-md bg-card border border-border p-2 text-center">
                  <div className="text-lg font-bold uppercase">{ch}</div>
                  <div className="text-xs text-muted-foreground tabular-nums">{val} pts</div>
                </div>
              ))}
            </div>
          </details>
        </>
      )}
    </div>
  );
}
