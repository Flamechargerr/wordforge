"use client";

import { Copy, Check } from "lucide-react";
import { useState, useCallback } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface WordTileProps {
  word: string;
  score?: number;
  wwfScore?: number;
  gameMode?: "scrabble" | "wwf";
  index?: number;
  size?: "sm" | "md" | "lg";
  onCopy?: (word: string) => void;
}

/**
 * A single word tile — like a Scrabble tile. Click to copy.
 */
export function WordTile({
  word,
  score,
  wwfScore,
  gameMode = "scrabble",
  index = 0,
  size = "md",
  onCopy,
}: WordTileProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = useCallback(
    async (e: React.MouseEvent) => {
      e.preventDefault();
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(word.toUpperCase());
        setCopied(true);
        onCopy?.(word);
        toast.success(`Copied "${word.toUpperCase()}"`, { duration: 1500 });
        setTimeout(() => setCopied(false), 1500);
      } catch {
        toast.error("Could not copy");
      }
    },
    [word, onCopy]
  );

  const tileSize = {
    sm: "px-2.5 py-1.5 text-xs gap-1.5",
    md: "px-3 py-2 text-sm gap-2",
    lg: "px-4 py-2.5 text-base gap-2.5",
  }[size];

  const scoreSize = {
    sm: "min-w-[20px] h-4 text-[10px]",
    md: "min-w-[24px] h-5 text-[11px]",
    lg: "min-w-[28px] h-6 text-xs",
  }[size];

  const displayScore = gameMode === "wwf" ? wwfScore : score;

  const Tile = (
    <button
      type="button"
      onClick={handleCopy}
      title={`Click to copy ${word.toUpperCase()}`}
      className={cn(
        "word-pop group inline-flex items-center justify-center rounded-md font-semibold tracking-wide",
        "bg-card border border-border hover:border-primary hover:bg-accent transition-all duration-150",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1",
        "active:scale-95 cursor-pointer select-none",
        tileSize
      )}
      style={{ animationDelay: `${Math.min(index * 8, 400)}ms` }}
    >
      <span className="uppercase text-foreground">{word}</span>
      {displayScore !== undefined && (
        <span
          className={cn(
            "inline-flex items-center justify-center rounded-sm bg-primary/10 text-primary font-bold tabular-nums",
            scoreSize
          )}
        >
          {displayScore}
        </span>
      )}
      {copied ? (
        <Check className="h-3 w-3 text-primary" />
      ) : (
        <Copy className="h-3 w-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
      )}
    </button>
  );

  return <span className="group inline-block">{Tile}</span>;
}
