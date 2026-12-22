"use client";
import { useState, useRef } from "react";
import { ladder, nextHint, stepError, restoreLadder } from "@/lib/wordforge/ladder";
import { dateLabel } from "@/lib/wordforge/daily";
import { useDictionary } from "@/components/word-tools/use-dictionary";
import { useRound, currentRound } from "@/components/games/use-round";
import { Share } from "@/components/games/share";

const key = "wf-ladder:v1";
const btn = "min-h-11 rounded-xl border px-3 font-semibold";
const storageWarning = "Progress may only last in this tab.";

function Board({ day, today, words }: { day: number; today: number; words: Set<string> }) {
  const [progress, setProgress] = useState(() => {
    let raw: string | null = null,
      warning = "";
    if (day === today)
      try {
        raw = localStorage.getItem(key);
      } catch {
        warning = storageWarning;
      }
    return { ...restoreLadder(raw, day, words), warning };
  });
  const { path, hinted, warning } = progress;
  const [notice, setNotice] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const route = ladder(day);
  const goal = route.at(-1)!;
  const last = path.at(-1)!;
  const done = last === goal;
  const moves = path.length - 1;
  const url = "https://wordforge.in/word-ladder/#day-" + String(day).padStart(5, "0");
  const result = moves + " moves" + (hinted ? " with help" : "");
  function update(next: string[], help = hinted, message = "") {
    const now = currentRound();
    if (now.today !== today || now.day !== day) return;
    let warning = "";
    if (day === today) {
      try {
        const other = restoreLadder(localStorage.getItem(key), day, words);
        if (other.path.at(-1) === goal && next.at(-1) !== goal) {
          setProgress({ ...other, warning });
          setNotice("This ladder was finished in another tab.");
          return;
        }
        localStorage.setItem(key, JSON.stringify({ day, path: next, hinted: help }));
      } catch {
        warning = storageWarning;
      }
    }
    setProgress({ path: next, hinted: help, warning });
    setNotice(message);
    if (input.current) {
      input.current.value = "";
      input.current.focus({ preventScroll: true });
    }
  }
  return (
    <>
      <div className="flex flex-wrap justify-between gap-1 text-sm font-semibold">
        <span>{day === today ? "Today’s ladder" : "Past ladder"}</span>
        <time>{dateLabel(day)}</time>
      </div>
      {day !== today && (
        <a className="inline-flex items-center min-h-11 underline" href="#main-content">
          Return to today’s ladder
        </a>
      )}
      <div className="my-4 rounded-2xl bg-emerald-950 p-4 text-white">
        <div className="flex items-center justify-between font-mono text-2xl font-bold tracking-widest sm:text-3xl">
          <span>{last.toUpperCase()}</span>
          <span aria-hidden>→</span>
          <span className="text-lime-200">{goal.toUpperCase()}</span>
        </div>
        <div className="mt-1 flex justify-between text-xs">
          <span>Current</span>
          <span>Target</span>
        </div>
      </div>
      <p className="mb-2 text-sm font-semibold">
        {moves} {moves === 1 ? "move" : "moves"} · One route takes {route.length - 1}
      </p>
      <ol aria-label="Your ladder" className="mb-4 flex flex-wrap gap-1.5">
        {path.map((word, i) => (
          <li
            key={word}
            className="rounded-lg border bg-background px-2 py-1 font-mono font-semibold tracking-wider"
            aria-label={word}
          >
            {[...word].map((c, j) => (
              <span
                aria-hidden
                key={j}
                className={
                  i > 0 && path[i - 1][j] !== c ? "rounded bg-amber-100 text-amber-950 underline" : ""
                }
              >
                {c.toUpperCase()}
              </span>
            ))}
          </li>
        ))}
      </ol>
      {done ? (
        <div role="status" className="rounded-xl bg-primary/10 p-4">
          <h2 className="text-xl font-bold">Ladder complete!</h2>
          <p>
            {result} · {day === today ? "New words at midnight UTC." : "Try today’s pair next."}
          </p>
        </div>
      ) : (
        <>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              const word = input.current!.value.trim().toLowerCase();
              const error = stepError(word, path, words);
              if (error) {
                setNotice(error);
                input.current!.select();
                return;
              }
              update([...path, word], hinted, "Added " + word.toUpperCase() + ".");
            }}
          >
            <label htmlFor="step" className="text-sm font-semibold">
              Next four-letter word
            </label>
            <div className="mt-1 flex gap-2">
              <input
                id="step"
                ref={input}
                required
                autoComplete="off"
                autoCapitalize="characters"
                spellCheck={false}
                maxLength={4}
                className="min-h-12 min-w-0 flex-1 rounded-xl border bg-background px-3 font-mono text-xl uppercase tracking-widest"
              />
              <button className="rounded-xl bg-primary px-4 font-bold text-primary-foreground">
                Add word
              </button>
            </div>
          </form>
          <div className="mt-2 flex gap-2 text-sm">
            <button
              className={btn + " disabled:opacity-50"}
              disabled={!moves}
              onClick={() => update(path.slice(0, -1))}
            >
              Undo
            </button>
            <button
              className={btn}
              onClick={() => {
                const hint = nextHint(path, goal);
                if (!hint) return setNotice("No hint on this branch. Undo one move and try again.");
                update(path, true, "Try " + hint.toUpperCase() + " next.");
              }}
            >
              Get a hint
            </button>
          </div>
        </>
      )}
      <p role="status" className="min-h-7 pt-1 text-sm">
        {notice}
      </p>
      <Share
        key={String(done)}
        url={url}
        message={
          done
            ? "I finished WordForge’s word ladder in " + result + ". Try the same pair!"
            : "Can you solve this WordForge ladder?"
        }
        card={
          done
            ? {
                title: "Word ladder",
                result: moves + " moves",
                label: dateLabel(day) + (hinted ? " · With hints" : " · Without hints"),
              }
            : undefined
        }
      />
      {warning && <p role="alert">{warning}</p>}
      {day === today ? (
        <button
          className="min-h-11 text-sm underline"
          onClick={() => {
            if (!confirm("Clear the saved ladder and start again?")) return;
            let warning = "";
            try {
              localStorage.removeItem(key);
            } catch {
              warning = "Unable to clear browser storage.";
            }
            setProgress({ path: [route[0]], hinted: false, warning });
            setNotice("");
            if (input.current) input.current.value = "";
          }}
        >
          Clear saved ladder
        </button>
      ) : (
        <p className="text-sm">Past ladders are for practice and aren’t saved.</p>
      )}
    </>
  );
}

export function LadderGame() {
  const round = useRound();
  const { dictionary, error } = useDictionary();
  if (error)
    return <p>Couldn’t load the word list. Check your connection and reload, or try the example below.</p>;
  if (!round || !dictionary)
    return (
      <div className="min-h-96">
        Loading the ladder…<noscript>Enable JavaScript to play, or try the example below.</noscript>
      </div>
    );
  return (
    <Board
      key={round.day + "-" + round.today}
      day={round.day}
      today={round.today}
      words={dictionary.wordSet}
    />
  );
}
