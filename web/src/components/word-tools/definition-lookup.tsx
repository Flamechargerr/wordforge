"use client";

import { useRef, useState } from "react";
import type { WordDefinition } from "@/lib/wordforge/definitions";

export function DefinitionLookup() {
  const cache = useRef<Record<string, WordDefinition> | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [result, setResult] = useState<{ word: string; entry?: WordDefinition }>();

  return (
    <div className="mt-5 rounded-2xl border bg-card p-5">
      <form onSubmit={async event => {
        event.preventDefault();
        const word = String(new FormData(event.currentTarget).get("word")).trim().toLowerCase();
        setLoading(true);
        setError(false);
        setResult(undefined);
        try {
          if (!cache.current) {
            const response = await fetch("/data/word-definitions.json?v=2");
            if (!response.ok) throw new Error("Dictionary unavailable");
            cache.current = await response.json();
          }
          const data = cache.current;
          setResult({ word, entry: data && Object.prototype.hasOwnProperty.call(data, word) ? data[word] : undefined });
        } catch {
          setError(true);
        } finally {
          setLoading(false);
        }
      }}>
        <label htmlFor="lookup" className="font-semibold">Look up a definition from A to Z</label>
        <div className="mt-2 flex flex-wrap gap-2">
          <input id="lookup" name="word" required pattern="[a-zA-Z]+" maxLength={32}
            placeholder="Try zebra" readOnly={loading}
            className="min-w-0 flex-1 rounded-lg border bg-background px-3 py-2" />
          <button disabled={loading} className="min-h-11 rounded-lg bg-primary px-4 font-semibold text-primary-foreground">Look up</button>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">Search 11,000 entries. The first lookup downloads the definitions to your browser.</p>
      </form>
      <div role="status" className="space-y-2">
        {loading && <p>Loading definitions…</p>}
        {error && <p>Could not load the dictionary. Check your connection and try again.</p>}
        {result && <>
          <h2 className="mt-4 font-bold uppercase">{result.word}</h2>
          {result.entry ? result.entry.m.map(([part, meaning], i) =>
            <p key={i}><strong>{part}</strong> · {meaning}</p>
          ) : <p>No definition in this collection. The game solver uses a larger list.</p>}
          {result.word.length <= 12 && <a className="inline-block text-primary underline" href={`/unscramble/#letters=${result.word}`}>Explore these letters</a>}
        </>}
      </div>
    </div>
  );
}
