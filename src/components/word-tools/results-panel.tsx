"use client";

import { useMemo, useState } from "react";
import type { WordEntry, WordGroup, SortMode } from "@/lib/wordforge/types";
import { groupResultsByLength } from "@/lib/wordforge/solver";
import { WordTile } from "./word-tile";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";

interface ResultsPanelProps {
  words: WordEntry[];
  sortMode: SortMode;
  gameMode: "scrabble" | "wwf";
  loading?: boolean;
}

/**
 * Sorts and groups results, renders them with length filter tabs.
 */
export function ResultsPanel({ words, sortMode, gameMode, loading }: ResultsPanelProps) {
  const [selectedLength, setSelectedLength] = useState<string>();
  // Sort words according to sortMode
  const sorted = useMemo(() => {
    const copy = [...words];
    switch (sortMode) {
      case "alpha":
        copy.sort((a, b) => a.word.localeCompare(b.word));
        break;
      case "score":
        copy.sort((a, b) => {
          const sa = gameMode === "wwf" ? a.wwfScore : a.score;
          const sb = gameMode === "wwf" ? b.wwfScore : b.score;
          if (sb !== sa) return sb - sa;
          return a.word.localeCompare(b.word);
        });
        break;
      case "length":
      default:
        copy.sort((a, b) => {
          if (b.length !== a.length) return b.length - a.length;
          const sa = gameMode === "wwf" ? a.wwfScore : a.score;
          const sb = gameMode === "wwf" ? b.wwfScore : b.score;
          if (sb !== sa) return sb - sa;
          return a.word.localeCompare(b.word);
        });
        break;
    }
    return copy;
  }, [words, sortMode, gameMode]);

  const groups = useMemo<WordGroup[]>(() => groupResultsByLength(sorted), [sorted]);

  if (loading) {
    return (
      <div className="space-y-3" aria-busy="true" aria-live="polite">
        <div className="h-7 w-40 shimmer rounded" />
        <div className="flex flex-wrap gap-2">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="h-9 w-24 shimmer rounded-md" />
          ))}
        </div>
      </div>
    );
  }

  if (words.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-border p-10 text-center">
        <p className="text-muted-foreground">
          No words found. Try different letters, add wildcards (? or *), or check your spelling.
        </p>
      </div>
    );
  }

  // If only one group, render directly
  if (groups.length === 1) {
    return (
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            {groups[0].length}-Letter Words
          </h3>
          <Badge variant="secondary" className="text-xs">
            {groups[0].words.length}
          </Badge>
        </div>
        <WordGrid words={groups[0].words} gameMode={gameMode} />
      </div>
    );
  }

  // A new rack can remove the selected length; keep valid choices, otherwise show the longest group.
  const activeLength = selectedLength === "all" || groups.some((group) => String(group.length) === selectedLength)
    ? selectedLength
    : String(groups[0].length);

  return (
    <Tabs value={activeLength} onValueChange={setSelectedLength} className="w-full">
      <TabsList className="flex w-full flex-wrap justify-start gap-1 h-auto p-1 bg-muted/50">
        <TabsTrigger value="all" className="text-xs">
          All <Badge variant="secondary" className="ml-1.5 text-[10px] h-4 px-1">{sorted.length}</Badge>
        </TabsTrigger>
        {groups.map((g) => (
          <TabsTrigger key={g.length} value={String(g.length)} className="text-xs">
            {g.length}-Letter
            <Badge variant="secondary" className="ml-1.5 text-[10px] h-4 px-1">{g.words.length}</Badge>
          </TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="all" className="mt-4">
        <div className="space-y-6">
          {groups.map((g) => (
            <div key={g.length} className="space-y-2">
              <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                {g.length}-Letter Words
              </h3>
              <WordGrid words={g.words} gameMode={gameMode} />
            </div>
          ))}
        </div>
      </TabsContent>
      {groups.map((g) => (
        <TabsContent key={g.length} value={String(g.length)} className="mt-4">
          <WordGrid words={g.words} gameMode={gameMode} />
        </TabsContent>
      ))}
    </Tabs>
  );
}

function WordGrid({ words, gameMode }: { words: WordEntry[]; gameMode: "scrabble" | "wwf" }) {
  return (
    <div className="flex flex-wrap gap-2">
      {words.slice(0, 500).map((w, i) => (
        <WordTile
          key={w.word}
          word={w.word}
          score={w.score}
          wwfScore={w.wwfScore}
          gameMode={gameMode}
          index={i}
        />
      ))}
      {words.length > 500 && (
        <div className="inline-flex items-center px-3 py-2 text-xs text-muted-foreground">
          + {words.length - 500} more
        </div>
      )}
    </div>
  );
}
