"use client";

import { useState, useMemo, useCallback } from "react";
import { ChevronRight } from "lucide-react";
import { useDictionary } from "./use-dictionary";
import { WordTile } from "./word-tile";
import { getWordsStartingWith, getWordsByLength, getWordsByLengthAndStartingLetter, getWordsEndingWith } from "@/lib/wordforge/solver";
import { makeWordEntry } from "@/lib/wordforge/dictionary";
import { Input } from "@/components/ui/input";

type BrowseMode = "starting" | "ending" | "length";

const COMMON_SUFFIXES = ["ing", "ed", "ly", "er", "est", "tion", "sion", "ness", "ment", "able", "ible", "ous", "ious", "al", "ial", "ic", "ive", "ful", "less", "y", "ize", "ise", "ify", "ate", "en", "ity", "ty", "ist", "ism", "ant", "ent", "ure", "age", "ary", "ory"];

export function BrowseSection() {
  const { dictionary, loading } = useDictionary();
  const [mode, setMode] = useState<BrowseMode>("starting");
  const [letter, setLetter] = useState("a");
  const [length, setLength] = useState(5);
  const [custom, setCustom] = useState("");
  const [suffix, setSuffix] = useState("ing");

  const words = useMemo(() => {
    if (!dictionary) return [];
    if (mode === "starting") {
      const target = custom || letter;
      return getWordsStartingWith(dictionary, target, 100).map(makeWordEntry);
    }
    if (mode === "length") {
      return getWordsByLengthAndStartingLetter(dictionary, length, letter, 100).map(makeWordEntry);
    }
    // ending
    return getWordsEndingWith(dictionary, suffix, 100).map(makeWordEntry);
  }, [dictionary, mode, letter, length, custom, suffix]);

  return (
    <div className="space-y-6">
      {/* Mode switcher */}
      <div className="flex flex-wrap gap-2">
        <ModeChip active={mode === "starting"} onClick={() => setMode("starting")}>Words starting with</ModeChip>
        <ModeChip active={mode === "ending"} onClick={() => setMode("ending")}>Words ending with</ModeChip>
        <ModeChip active={mode === "length"} onClick={() => setMode("length")}>N-letter words</ModeChip>
      </div>

      {/* Controls */}
      {mode === "starting" && (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-1.5">
            {"abcdefghijklmnopqrstuvwxyz".split("").map((l) => (
              <button
                key={l}
                onClick={() => { setLetter(l); setCustom(""); }}
                className={`h-9 w-9 rounded-md border font-bold text-sm uppercase transition-colors ${
                  letter === l && !custom
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:bg-accent"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2 max-w-md">
            <span className="text-sm text-muted-foreground whitespace-nowrap">Or custom prefix:</span>
            <Input
              value={custom}
              onChange={(e) => setCustom(e.target.value.toLowerCase().replace(/[^a-z]/g, ""))}
              placeholder="e.g. pre"
              maxLength={6}
              className="h-9"
            />
          </div>
        </div>
      )}

      {mode === "ending" && (
        <div className="flex flex-wrap gap-1.5">
          {COMMON_SUFFIXES.map((s) => (
            <button
              key={s}
              onClick={() => setSuffix(s)}
              className={`px-3 h-9 rounded-md border text-sm font-medium transition-colors ${
                suffix === s
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border hover:bg-accent"
              }`}
            >
              -{s}
            </button>
          ))}
        </div>
      )}

      {mode === "length" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-muted-foreground">Length:</span>
            <div className="flex gap-1">
              {[2, 3, 4, 5, 6, 7, 8].map((n) => (
                <button
                  key={n}
                  onClick={() => setLength(n)}
                  className={`h-9 w-9 rounded-md border font-bold text-sm transition-colors ${
                    length === n ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-accent"
                  }`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {"abcdefghijklmnopqrstuvwxyz".split("").map((l) => (
              <button
                key={l}
                onClick={() => setLetter(l)}
                className={`h-9 w-9 rounded-md border font-bold text-sm uppercase transition-colors ${
                  letter === l ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-accent"
                }`}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {loading ? (
        <p className="text-sm text-muted-foreground text-center py-6">Loading dictionary…</p>
      ) : words.length === 0 ? (
        <p className="text-sm text-muted-foreground text-center py-6">No words found.</p>
      ) : (
        <>
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <span>
              Showing first {words.length} word{words.length !== 1 ? "s" : ""}{" "}
              {mode === "starting" && (custom || letter) && (
                <>starting with <strong className="text-foreground uppercase">{custom || letter}</strong></>
              )}
              {mode === "ending" && suffix && (
                <>ending with <strong className="text-foreground">-{suffix}</strong></>
              )}
              {mode === "length" && (
                <><strong className="text-foreground">{length}</strong>-letter words starting with <strong className="text-foreground uppercase">{letter}</strong></>
              )}
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {words.map((w, i) => (
              <WordTile key={w.word} word={w.word} score={w.score} index={i} size="sm" />
            ))}
          </div>
        </>
      )}
    </div>
  );
}

function ModeChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
        active ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-accent"
      }`}
    >
      {children}
    </button>
  );
}
