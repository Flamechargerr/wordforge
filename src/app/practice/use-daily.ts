import { useEffect, useRef, useState } from "react";
import {
  advance,
  challenge,
  epochDay,
  merge,
  parseProgress,
  stage,
  start,
  untilMidnight,
  type Progress,
  type Rounds,
} from "@/lib/wordforge/daily";

const prefix = "wf-daily:v1:";
const key = (day: number, step: number) => prefix + day + ":" + step;

function readRounds(today: number) {
  const rounds: Rounds = {};
  for (const name of Object.keys(localStorage)) {
    if (!name.startsWith(prefix)) continue;
    const [day, step] = name.slice(prefix.length).split(":").map(Number);
    if (!Number.isInteger(day) || day < 1 || day > today || name !== key(day, step)) continue;
    const p = parseProgress(localStorage.getItem(name));
    if (p && stage(p) === step) rounds[day] = merge(p, rounds[day] ?? start);
  }
  return rounds;
}

// A delayed tab can only write its own step, never replace a later one.
// Prune earlier snapshots only after a successful write.
function save(day: number, p: Progress) {
  const step = stage(p);
  localStorage.setItem(key(day, step), JSON.stringify(p));
  for (let i = 1; i < step; i++) localStorage.removeItem(key(day, i));
}

type View = { day: number; today: number; rounds: Rounds; reset: number; warning: string };
type Move = { view: View; action: boolean | "next" | "retry" } | "clear";

export function useDaily() {
  const [view, setView] = useState<View>();
  const dispatch = useRef<(move?: Move) => void>(() => {});
  useEffect(() => {
    let timer: number;
    let reset = 0;
    let rounds: Rounds = {};
    let unsaved: Rounds = {};
    function refresh(move?: Move) {
      const today = epochDay(Date.now());
      const day = challenge(location.hash, today);
      let warning = "";
      if (move === "clear") {
        reset++;
        rounds = {};
        unsaved = {};
        try {
          for (const name of Object.keys(localStorage)) {
            if (name.startsWith(prefix)) localStorage.removeItem(name);
          }
        } catch {
          warning = "Could not clear saved data. Check your browser’s site settings.";
        }
      }
      try {
        rounds = readRounds(today);
        for (const [id, pending] of Object.entries(unsaved)) {
          rounds[+id] = merge(rounds[+id] ?? start, pending);
        }
      } catch {
        warning ||= "Storage unavailable. Progress may only last in this tab.";
      }

      if (
        move &&
        move !== "clear" &&
        move.view.reset === reset &&
        move.action !== "retry" &&
        move.view.today === today &&
        move.view.day === day
      ) {
        const previous = rounds[day] ?? start;
        const next = advance(previous, stage(move.view.rounds[day] ?? start), move.action, day === today);
        if (previous !== next) {
          rounds = { ...rounds, [day]: next };
          try {
            save(day, next);
            delete unsaved[day];
          } catch {
            unsaved[day] = next;
          }
        }
      }
      if (Object.keys(unsaved).length) warning ||= "Unable to save progress. Keep this tab open to continue.";
      setView({ day, today, rounds, reset, warning });
      clearTimeout(timer);
      const now = Date.now();
      timer = window.setTimeout(check, epochDay(now) === today ? untilMidnight(now) : 0);
    }
    const check = () => refresh();
    function sync(event: StorageEvent) {
      if (event.key === null || event.key?.startsWith(prefix)) {
        if (event.key === null) {
          reset++;
          unsaved = {};
        }
        refresh();
      }
    }
    dispatch.current = refresh;
    check();
    const events = ["focus", "pageshow", "hashchange"];
    events.forEach((name) => window.addEventListener(name, check));
    document.addEventListener("visibilitychange", check);
    window.addEventListener("storage", sync);
    return () => {
      clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, check));
      document.removeEventListener("visibilitychange", check);
      window.removeEventListener("storage", sync);
    };
  }, []);
  return { view, dispatch };
}
