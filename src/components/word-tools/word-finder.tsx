"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { Filter, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { useDictionary } from "./use-dictionary";
import { WordTile } from "./word-tile";
import { makeWordEntry } from "@/lib/wordforge/dictionary";
import type { WordEntry } from "@/lib/wordforge/types";

export function WordFinder() {
  const { dictionary, loading, error } = useDictionary();
  const [prefix, setPrefix] = useState("");
  const [contains, setContains] = useState("");
  const [suffix, setSuffix] = useState("");
  const [minLength, setMinLength] = useState(3);
  const [maxLength, setMaxLength] = useState(15);
  const [limit, setLimit] = useState(200);
  const [matches, setResults] = useState<WordEntry[]>([]);
  const results = useMemo(() => matches.slice(0, limit), [matches, limit]);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const run = useCallback(() => {
    if (!dictionary) return;
    const lowerPrefix = prefix.toLowerCase().replace(/[^a-z]/g, "");
    const lowerContains = contains.toLowerCase().replace(/[^a-z]/g, "");
    const lowerSuffix = suffix.toLowerCase().replace(/[^a-z]/g, "");

    if (!lowerPrefix && !lowerContains && !lowerSuffix) {
      setResults([]);
      return;
    }

    // Narrow by prefix, then apply all filters before limiting results.
    const list = dictionary.wordList;
    let lo = 0, hi = list.length;
    while (lo < hi) {
      const mid = (lo + hi) >>> 1;
      if (list[mid] < lowerPrefix) lo = mid + 1;
      else hi = mid;
    }
    const filtered: string[] = [];
    for (let i = lo; i < list.length && filtered.length <= limit; i++) {
      const word = list[i];
      if (!word.startsWith(lowerPrefix)) break;
      if (word.length >= minLength && word.length <= maxLength &&
          word.includes(lowerContains) && word.endsWith(lowerSuffix)) filtered.push(word);
    }

    setResults(filtered.map(makeWordEntry));
  }, [dictionary, prefix, contains, suffix, minLength, maxLength, limit]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(run, 180);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [run]);

  const hasFilters = /[a-z]/i.test(prefix + contains + suffix);
  const copyAll = useCallback(() => {
    if (results.length === 0) return;
    const text = results.map((w) => w.word.toUpperCase()).join("\n");
    navigator.clipboard.writeText(text).then(() => {
      toast.success(`Copied ${matches.length > limit ? `First ${limit} matches` : `${results.length} matches`}`);
    });
  }, [results]);

  if (error) return <div className="text-destructive text-sm">Failed to load dictionary.</div>;

  return (
    <div className="space-y-5 [&_button]:min-h-11">
      <div className="flex flex-wrap items-center gap-2 text-sm">
        <span className="font-semibold">Try a search</span>
        {[
          { label: "Starts with UN", start: "un", end: "", length: 6 },
          { label: "Ends in NESS", start: "", end: "ness", length: 8 },
          { label: "RE…ING", start: "re", end: "ing", length: 7 },
        ].map(({label, start, end, length}) =>
          <button key={label} className="rounded-xl border px-3 font-semibold hover:bg-muted"
            onClick={() => {
              setPrefix(start); setContains(""); setSuffix(end); setMinLength(length); setMaxLength(length);
            }}>{label} · {length}</button>)}
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Starts with</Label>
          <Input
            aria-label="Starts with" value={prefix}
            onChange={(e) => setPrefix(e.target.value)}
            placeholder="re"
            maxLength={8}
            className="h-11"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Contains</Label>
          <Input
            aria-label="Contains" value={contains}
            onChange={(e) => setContains(e.target.value)}
            placeholder="ar"
            maxLength={8}
            className="h-11"
          />
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Ends with</Label>
          <Input
            aria-label="Ends with" value={suffix}
            onChange={(e) => setSuffix(e.target.value)}
            placeholder="ing"
            maxLength={8}
            className="h-11"
          />
        </div>
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Length</Label>
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={2}
              max={15}
              aria-label="Minimum length" value={minLength}
              onChange={(e) => setMinLength(Number(e.target.value) || 2)}
              className="h-11 w-16"
            />
            <span className="text-muted-foreground">to</span>
            <Input
              type="number"
              min={2}
              max={15}
              aria-label="Maximum length" value={maxLength}
              onChange={(e) => setMaxLength(Number(e.target.value) || 15)}
              className="h-11 w-16"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <Label className="text-xs uppercase tracking-wider text-muted-foreground">Results</Label>
          <Select value={String(limit)} onValueChange={(v) => setLimit(Number(v))}>
            <SelectTrigger aria-label="Result limit" className="h-11 w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="50">50 words</SelectItem>
              <SelectItem value="100">100 words</SelectItem>
              <SelectItem value="200">200 words</SelectItem>
              <SelectItem value="500">500 words</SelectItem>
              <SelectItem value="1000">1000 words</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <Button variant="outline" onClick={() => { setPrefix(""); setContains(""); setSuffix(""); setMinLength(3); setMaxLength(15); }}>
          Reset
        </Button>
      </div>

      {loading && <p className="text-sm text-muted-foreground text-center">Loading dictionary…</p>}

      {!loading && dictionary && !hasFilters && (
        <div className="rounded-xl border border-dashed border-border p-10 text-center">
          <Filter className="h-8 w-8 mx-auto mb-3 text-muted-foreground/60" />
          <p className="text-muted-foreground">
            Set at least one filter (prefix, contains, or suffix) to find words.
          </p>
        </div>
      )}

      {!loading && hasFilters && (
        <>
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
            <Badge variant="default" className="bg-primary/15 text-primary hover:bg-primary/20">
              {matches.length > limit ? `First ${limit} matches` : `${results.length} matches`}
            </Badge>
            {results.length > 0 && (
              <Button variant="outline" size="sm" onClick={copyAll}>Copy shown</Button>
            )}
          </div>
          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-8 text-center">
              <p className="text-muted-foreground">No words match these filters.</p>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              {results.map((w, i) => (
                <WordTile key={w.word} word={w.word} score={w.score} index={i} />
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
}
