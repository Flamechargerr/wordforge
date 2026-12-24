"use client";
import { useEffect, useState } from "react";
import { challenge, epochDay, untilMidnight } from "@/lib/wordforge/daily";

export function currentRound() {
  const today = epochDay(Date.now());
  return { today, day: challenge(location.hash, today), hash: location.hash };
}

export function useRound() {
  const [round, setRound] = useState<ReturnType<typeof currentRound>>();
  useEffect(() => {
    let timer: number;
    function refresh() {
      clearTimeout(timer);
      const next = currentRound();
      setRound((last) => (last?.today === next.today && last.hash === next.hash ? last : next));
      const now = Date.now();
      timer = window.setTimeout(refresh, epochDay(now) === next.today ? untilMidnight(now) : 0);
    }
    refresh();
    const events = ["focus", "pageshow", "hashchange"];
    events.forEach((name) => window.addEventListener(name, refresh));
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, refresh));
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return round;
}
