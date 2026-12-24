"use client";
import { useState } from "react";
import { calculateScrabbleScore } from "@/lib/wordforge/scrabble";

const bonuses = ["Plain", "Double letter", "Triple letter", "Double word", "Triple word"] as const;
export function ScoreBoard() {
  const [bonus, setBonus] = useState<string>("Double letter");
  const [blank, setBlank] = useState(false);
  const multiplier = bonus.startsWith("Double") ? 2 : bonus.startsWith("Triple") ? 3 : 1;
  const letter = blank ? 0 : calculateScrabbleScore("X");
  const value = bonus.endsWith("letter") ? letter * multiplier : letter;
  const factor = bonus.endsWith("word") ? multiplier : 1;
  const line = (1 + value) * factor;
  return (
    <section className="rounded-2xl border bg-card p-4 shadow-sm">
      <h2 className="text-xl font-bold">Try a two-way X</h2>
      <p className="my-2">
        Place the X below the O and to the right of the A. Change the bonus on that square and compare the two
        words.
      </p>
      <div className="my-4 flex flex-wrap items-center gap-4">
        <div aria-hidden className="grid grid-cols-2 gap-1 rounded-xl bg-emerald-950 p-2">
          {["", "O", "A", "X"].map((tile) => (
            <span
              key={tile}
              className={
                "grid size-14 place-items-center rounded-lg text-xl font-bold " +
                (tile === "X"
                  ? "bg-lime-200 text-emerald-950"
                  : tile
                    ? "bg-amber-100 text-amber-950"
                    : "bg-white/10")
              }
            >
              {tile && (
                <span>
                  {tile}
                  <sub>{tile === "X" ? letter : 1}</sub>
                </span>
              )}
            </span>
          ))}
        </div>
        <div className="min-w-0 flex-1 basis-48">
          <label className="text-sm font-semibold" htmlFor="bonus">
            New square
          </label>
          <select
            id="bonus"
            className="mt-1 min-h-11 w-full rounded-lg border bg-background px-2"
            value={bonus}
            onChange={(e) => setBonus(e.target.value)}
          >
            {bonuses.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
          <label className="flex min-h-11 items-center gap-2">
            <input
              className="size-5"
              type="checkbox"
              checked={blank}
              onChange={(e) => setBlank(e.target.checked)}
            />
            Use a blank for X
          </label>
        </div>
      </div>
      <div className="rounded-xl bg-muted p-3" role="status">
        <p>
          AX and OX each score (1 + {value}) × {factor} = {line}.
        </p>
        <p className="text-xl font-bold">Turn total · {2 * line} points</p>
      </div>
      <p className="mt-2 text-sm">
        Only the new tile activates the bonus. A blank scores zero, but its square still activates a word
        multiplier in both directions.
      </p>
    </section>
  );
}
