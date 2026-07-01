"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/wordforge/types";
import { loadDictionary } from "@/lib/wordforge/dictionary";

interface UseDictionaryResult {
  dictionary: Dictionary | null;
  loading: boolean;
  error: string | null;
  progress: number;
}

/**
 * Hook that loads the WordForge dictionary client-side.
 * Returns null dictionary while loading, error string on failure.
 */
export function useDictionary(): UseDictionaryResult {
  const [dictionary, setDictionary] = useState<Dictionary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let mounted = true;
    const startTime = Date.now();

    // Fake progress so users see something moving during fetch
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      // Cap at 90% until actually loaded; ~2.3MB gzipped
      const pct = Math.min(90, (elapsed / 1800) * 100);
      setProgress(pct);
    }, 100);

    loadDictionary()
      .then((dict) => {
        if (!mounted) return;
        setDictionary(dict);
        setProgress(100);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error("Dictionary load failed:", err);
        setError(err instanceof Error ? err.message : "Failed to load dictionary");
        setLoading(false);
      })
      .finally(() => {
        clearInterval(interval);
      });

    return () => {
      mounted = false;
      clearInterval(interval);
    };
  }, []);

  return { dictionary, loading, error, progress };
}
