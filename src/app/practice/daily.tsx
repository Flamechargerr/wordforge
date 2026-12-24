"use client";

import { useEffect, useRef, useState } from "react";
import {
  dateLabel,
  round,
  score,
  stage,
  start,
  stats,
  untilMidnight,
  type Rounds,
} from "@/lib/wordforge/daily";
import { Share } from "@/components/games/share";
import { useDaily } from "./use-daily";

function Countdown() {
  const time = () => {
    const seconds = Math.ceil(untilMidnight(Date.now()) / 1000);
    return [Math.floor(seconds / 3600), Math.floor(seconds / 60) % 60, seconds % 60]
      .map((n) => String(n).padStart(2, "0"))
      .join(":");
  };
  const [label, setLabel] = useState(time);
  useEffect(() => {
    const timer = setInterval(() => setLabel(time()), 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="tabular-nums">{label}</span>;
}

function Activity({ rounds, today }: { rounds: Rounds; today: number }) {
  const days = Array.from({ length: 7 }, (_, i) => today - 6 + i);
  return (
    <section className="border-t pt-3 text-sm">
      <h3 className="font-semibold">Last seven days · daily scores</h3>
      <ol className="my-2 grid grid-cols-7 gap-1 text-center">
        {days.map((day) => {
          const p = rounds[day];
          const result = p?.credited ? score(p) + "/3" : "—";
          return (
            <li
              key={day}
              className={p?.credited ? "rounded-lg bg-primary/10 text-primary" : "text-muted-foreground"}
            >
              <time dateTime={dateLabel(day)} className="block text-xs py-1">
                {day === today
                  ? "Today"
                  : new Date(dateLabel(day)).toLocaleDateString("en", { weekday: "short", timeZone: "UTC" })}
              </time>
              <strong>{result}</strong>
            </li>
          );
        })}
      </ol>
      <p className="text-muted-foreground">
        Next round in <Countdown /> · midnight UTC
      </p>
    </section>
  );
}

const primary = "min-h-11 rounded-lg px-4 font-semibold bg-primary text-primary-foreground";
function Play({
  day,
  rounds,
  move,
}: {
  day: number;
  rounds: Rounds;
  move: (action: boolean | "next" | "retry") => void;
}) {
  const p = rounds[day] ?? start;
  const { index, results } = p;
  const puzzle = round(day)[index];
  const answered = results.length > index;
  const [wrong, setWrong] = useState(false);
  const focus = useRef(false);
  const panel = useRef<HTMLDivElement>(null);
  const step = stage(p);
  useEffect(() => {
    if (focus.current)
      panel.current?.querySelector<HTMLElement>("input, button")?.focus({ preventScroll: true });
    focus.current = false;
  }, [step]);
  function act(action: boolean | "next") {
    focus.current = true;
    setWrong(false);
    move(action);
  }
  const url = "https://wordforge.in/practice/#day-" + String(day).padStart(5, "0");
  const text =
    results.length === 3
      ? `I solved ${score(p)}/3 in WordForge’s daily scramble ${results.map((ok) => (ok ? "🟩" : "⬜")).join("")}. Try the same round!`
      : `Can you solve these three scrambled words?`;

  return (
    <div ref={panel}>
      <div className="my-3 flex gap-1.5" aria-hidden>
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={
              "h-1.5 flex-1 rounded-full " +
              (results[i] ? "bg-primary" : results[i] === false ? "bg-amber-500" : "bg-muted")
            }
          />
        ))}
      </div>
      {puzzle ? (
        <section className="space-y-3">
          <h3 className="text-sm font-semibold">
            Word {index + 1} of 3 · {score(p)} solved
          </h3>
          <p className="flex justify-center gap-1" role="group" aria-label={puzzle.letters}>
            {puzzle.letters.split(" ").map((l, i) => (
              <span
                key={i}
                className="grid h-12 max-w-12 flex-1 place-items-center rounded-lg border-b-2 border-amber-400 bg-amber-100 font-mono text-2xl font-bold text-amber-950 sm:text-3xl"
              >
                {l}
              </span>
            ))}
          </p>
          <p id="clue" className="text-center font-medium">
            {puzzle.clue}
          </p>
          {!answered && (
            <form
              onSubmit={(event) => {
                event.preventDefault();
                const guess = String(new FormData(event.currentTarget).get("guess")).trim().toUpperCase();
                if (guess === puzzle.answer) act(true);
                else {
                  move("retry");
                  setWrong(true);
                }
              }}
            >
              <input
                className="mb-2 min-h-12 w-full rounded-lg border bg-background px-3"
                name="guess"
                aria-label="Your answer"
                placeholder="Your answer"
                aria-describedby="clue feedback"
                autoComplete="off"
                spellCheck={false}
                required
                maxLength={20}
              />
              <div className="flex gap-2">
                <button className={primary + " flex-1"}>Check</button>
                <button
                  className="min-h-11 px-2 text-sm font-medium underline"
                  type="button"
                  onClick={() => act(false)}
                >
                  Show solution
                </button>
              </div>
            </form>
          )}
          <p id="feedback" role="status" className="text-center font-semibold">
            {answered
              ? (results[index] ? "Correct! " : "Answer revealed · ") + puzzle.answer
              : wrong
                ? "Try again. Use each letter once to match the clue."
                : ""}
          </p>
          {answered && (
            <button className={primary + " w-full"} onClick={() => act("next")}>
              {index === 2 ? "See score" : "Next word"}
            </button>
          )}
        </section>
      ) : (
        <div role="status" className="py-6 text-center">
          <h3 className="text-2xl font-bold">Round complete</h3>
          <p className="my-2 text-lg">You solved {score(p)} of 3 without a reveal.</p>
          <p className="text-sm">
            {results.map((ok, i) => i + 1 + (ok ? " ✓ Solved" : " · Revealed")).join("  /  ")}
          </p>
          {score(p) === 3 && <p className="mt-2 font-bold text-primary">Perfect round · All three solved</p>}
        </div>
      )}
      <Share
        key={step}
        url={url}
        message={text}
        copyLabel={results.length === 3 ? "Copy score and challenge link" : "Copy link to challenge a friend"}
        whatsApp={{
          label: "Challenge on WhatsApp",
          message: `Can you solve the three WordForge scrambles for ${dateLabel(day)} (UTC)? Try the same round:`,
        }}
        card={
          results.length === 3
            ? {
                title: "Daily scramble",
                result: score(p) + " / 3",
                label: dateLabel(day) + " · Try the same round",
              }
            : undefined
        }
      />
    </div>
  );
}

export function Daily() {
  const { view, dispatch } = useDaily();
  if (!view)
    return (
      <div className="min-h-[35.5rem]">
        <p className="text-muted-foreground">Daily challenge · Three words</p>
        <noscript>Enable JavaScript to play or try the five free printable puzzles below.</noscript>
      </div>
    );
  const { day, today, rounds, warning } = view;
  const { current, longest, total } = stats(rounds, today);
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-1">
        <h2 className="font-bold">{day === today ? "Today’s round" : "Past challenge"}</h2>
        <time className="text-sm text-muted-foreground">{dateLabel(day)}</time>
      </div>
      {day !== today && (
        <>
          <p className="text-sm">Past rounds don’t add to daily totals or streaks.</p>
          <a
            className="inline-flex min-h-11 items-center font-semibold text-primary underline"
            href="#main-content"
          >
            Return to today’s puzzle
          </a>
        </>
      )}
      <dl className="my-3 grid grid-cols-3 divide-x rounded-xl bg-muted py-2 text-center">
        {Object.entries({ Streak: current, Longest: longest, Completed: total }).map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs">{label}</dt>
            <dd className="text-xl font-bold">{value}</dd>
          </div>
        ))}
      </dl>
      {warning && (
        <p role="alert" className="text-sm">
          {warning}
        </p>
      )}
      <Play
        key={day + "-" + view.reset}
        day={day}
        rounds={rounds}
        move={(action) => dispatch.current({ view, action })}
      />
      <Activity today={today} rounds={rounds} />
      {total > 0 && (
        <p className="pt-2 text-sm font-semibold">
          Milestones · First day complete{longest >= 3 && " · Three days in a row"}
          {longest >= 7 && " · Full week"}
          {total >= 30 && " · 30 days played"}
        </p>
      )}
      <details className="text-sm">
        <summary className="min-h-11 cursor-pointer py-3 font-medium">Score history &amp; saved data</summary>
        <p>Finish all three words on the day to count it, even at 0/3. Scores stay in this browser.</p>
        <ul className="max-h-48 overflow-auto">
          {Object.keys(rounds)
            .map(Number)
            .reverse()
            .map(
              (d) =>
                rounds[d].results.length === 3 && (
                  <li key={d}>
                    {dateLabel(d)} · {score(rounds[d])}/3 {rounds[d].credited ? "" : "· Past challenge"}
                  </li>
                ),
            )}
        </ul>
        <button
          className="min-h-11 underline"
          onClick={() => {
            if (
              window.confirm(
                "Clear all daily and past challenge progress, scores and streaks in this browser? This cannot be undone.",
              )
            )
              dispatch.current("clear");
          }}
        >
          Clear game history
        </button>
      </details>
    </>
  );
}
