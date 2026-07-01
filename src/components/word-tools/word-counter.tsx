"use client";

import { useState, useMemo, useCallback } from "react";
import { Copy, FileText, Hash, Type, BarChart3, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Stats {
  characters: number;
  charactersNoSpaces: number;
  words: number;
  sentences: number;
  paragraphs: number;
  lines: number;
  readingTime: number;
  speakingTime: number;
  avgWordLength: number;
  avgSentenceLength: number;
  longestWord: string;
}

function calculateStats(text: string): Stats {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, "").length;

  const words = text.trim() ? text.trim().split(/\s+/) : [];
  const wordCount = words.length;

  const sentences = text.trim()
    ? text.split(/[.!?]+(?:\s|$)/).filter((s) => s.trim().length > 0)
    : [];
  const sentenceCount = sentences.length;

  const paragraphs = text.trim()
    ? text.split(/\n\s*\n/).filter((p) => p.trim().length > 0)
    : [];
  const paragraphCount = paragraphs.length;

  const lines = text ? text.split("\n").length : 0;

  // Average reading speed: 200-250 wpm. Use 225.
  const readingTime = wordCount / 225;
  // Average speaking speed: 130 wpm
  const speakingTime = wordCount / 130;

  const avgWordLength = wordCount > 0
    ? words.reduce((sum, w) => sum + w.length, 0) / wordCount
    : 0;

  const avgSentenceLength = sentenceCount > 0 ? wordCount / sentenceCount : 0;

  const longestWord = words.reduce((longest, w) =>
    w.replace(/[^a-zA-Z]/g, "").length > longest.replace(/[^a-zA-Z]/g, "").length ? w : longest
  , "");

  return {
    characters,
    charactersNoSpaces,
    words: wordCount,
    sentences: sentenceCount,
    paragraphs: paragraphCount,
    lines,
    readingTime,
    speakingTime,
    avgWordLength,
    avgSentenceLength,
    longestWord,
  };
}

function formatTime(minutes: number): string {
  if (minutes === 0) return "0 sec";
  if (minutes < 1) return `${Math.round(minutes * 60)} sec`;
  const m = Math.floor(minutes);
  const s = Math.round((minutes - m) * 60);
  return s > 0 ? `${m} min ${s} sec` : `${m} min`;
}

export function WordCounter() {
  const [text, setText] = useState("");

  const stats = useMemo(() => calculateStats(text), [text]);

  const copyStats = useCallback(() => {
    const summary = `Words: ${stats.words}\nCharacters: ${stats.characters}\nCharacters (no spaces): ${stats.charactersNoSpaces}\nSentences: ${stats.sentences}\nParagraphs: ${stats.paragraphs}\nLines: ${stats.lines}\nReading time: ${formatTime(stats.readingTime)}\nSpeaking time: ${formatTime(stats.speakingTime)}`;
    navigator.clipboard.writeText(summary).then(() => {
      toast.success("Stats copied to clipboard");
    });
  }, [stats]);

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Paste or type your text here to count words, characters, sentences, and more..."
          className="w-full min-h-[200px] sm:min-h-[280px] p-4 rounded-xl border-2 border-border bg-background text-base font-medium focus:border-primary focus:ring-1 focus:ring-primary outline-none resize-y"
          aria-label="Text to analyze"
        />
        <div className="flex justify-end">
          {text && (
            <Button variant="ghost" size="sm" onClick={() => setText("")}>
              Clear
            </Button>
          )}
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard icon={Hash} label="Words" value={stats.words} color="text-primary" />
        <StatCard icon={Type} label="Characters" value={stats.characters} />
        <StatCard icon={Type} label="No Spaces" value={stats.charactersNoSpaces} />
        <StatCard icon={FileText} label="Sentences" value={stats.sentences} />
        <StatCard icon={FileText} label="Paragraphs" value={stats.paragraphs} />
        <StatCard icon={BarChart3} label="Lines" value={stats.lines} />
        <StatCard icon={Clock} label="Reading Time" value={formatTime(stats.readingTime)} />
        <StatCard icon={Clock} label="Speaking Time" value={formatTime(stats.speakingTime)} />
      </div>

      {/* Detailed stats */}
      <div className="rounded-xl border border-border bg-muted/30 p-4 space-y-2">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
            Detailed Analysis
          </h3>
          <Button variant="outline" size="sm" onClick={copyStats} disabled={!text}>
            <Copy className="h-3.5 w-3.5 mr-1.5" /> Copy stats
          </Button>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1.5 text-sm">
          <StatRow label="Average word length" value={`${stats.avgWordLength.toFixed(1)} letters`} />
          <StatRow label="Average sentence length" value={`${stats.avgSentenceLength.toFixed(1)} words`} />
          <StatRow label="Longest word" value={stats.longestWord || "—"} />
          <StatRow label="Words per minute (reading)" value="225 wpm" />
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon: Icon,
  label,
  value,
  color = "text-foreground",
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string | number;
  color?: string;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 text-center">
      <Icon className="h-4 w-4 mx-auto mb-1.5 text-muted-foreground" />
      <div className={`text-2xl font-extrabold tabular-nums ${color}`}>{value}</div>
      <div className="text-xs text-muted-foreground mt-0.5 uppercase tracking-wider">{label}</div>
    </div>
  );
}

function StatRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3 py-1 border-b border-border/40 last:border-0">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-semibold text-right truncate">{value}</span>
    </div>
  );
}
