"use client";

import { useEffect, useState } from "react";
import type { Dictionary } from "@/lib/wordforge/types";
import { loadDictionary } from "@/lib/wordforge/dictionary";

interface UseDictionaryResult {
  dictionary: Dictionary | null;
  loading: boolean;
  error: string | null;
}

/**
 * Hook that loads the WordForge dictionary client-side.
 * Returns null dictionary while loading, error string on failure.
 */
export function useDictionary(extended = false): UseDictionaryResult {
  const [dictionary, setDictionary] = useState<Dictionary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);


  useEffect(() => {
    let mounted = true;
    loadDictionary(extended)
      .then((dict) => {
        if (!mounted) return;
        setDictionary(dict);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        console.error("Dictionary load failed:", err);
        setError(err instanceof Error ? err.message : "Failed to load dictionary");
        setLoading(false);

      });

    return () => {
      mounted = false;

    };
  }, [extended]);

  return { dictionary, loading, error };
}
