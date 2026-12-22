"use client";
import { useEffect, useState, useMemo } from "react";
import { useDictionary } from "@/components/word-tools/use-dictionary";
import {
  normalizeText,
  frequencies,
  mirror,
  tokens,
  sounds,
  syllables,
  rhymeMatches,
  hangman,
  shape,
  skeleton,
  fillGaps,
  type Sounds,
} from "@/lib/wordforge/studio";
import type { ToolSlug } from "@/lib/wordforge/tools";

function Results({ words, pattern = "" }: { words: string[]; pattern?: string }) {
  return (
    <>
      <p role="status" className="font-semibold">
        {words.length} matches{words.length > 100 ? " · first 100 shown" : ""}
      </p>
      <ul className="flex flex-wrap gap-2">
        {words.slice(0, 100).map((w) => (
          <li className="rounded-lg border bg-background px-3 py-2 font-mono uppercase" key={w}>
            {w}
            {pattern && (
              <span className="ml-2 font-bold text-primary">
                + {[...w].filter((_, i) => pattern[i] === "_").join("")}
              </span>
            )}
          </li>
        ))}
      </ul>
    </>
  );
}

export function TextLab({ frequency }: { frequency: boolean }) {
  const [text, set] = useState("");
  const [filter, find] = useState("");
  const stats = useMemo(() => (frequency ? frequencies(text) : null), [text, frequency]);
  const check = useMemo(() => (frequency ? null : mirror(text)), [text, frequency]);
  const query = normalizeText(filter).trim();
  const rows = stats?.rows.filter(([w]) => w.includes(query));
  return (
    <>
      <label>
        Text to check
        <textarea
          value={text}
          maxLength={frequency ? 50000 : 2000}
          rows={4}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => {
            find("");
            set(frequency ? "Rain falls. Rain stops." : "Never odd or even");
          }}
        >
          Try an example
        </button>
        <button
          onClick={() => {
            find("");
            set("");
          }}
        >
          Clear
        </button>
      </div>
      {stats && rows ? (
        <>
          <p role="status" className="text-lg font-bold">
            {stats.total} words · {stats.rows.length} distinct
          </p>
          <label>
            Filter results
            <input type="search" value={filter} onChange={(e) => find(e.target.value)} />
          </label>
          <p>
            {rows.length} results{rows.length > 200 ? " · first 200 shown" : ""}
          </p>
          <table className="w-full text-right">
            <caption className="sr-only">Word counts and share of all words</caption>
            <thead>
              <tr>
                <th className="text-left">Word</th>
                <th>Count</th>
                <th>Share</th>
              </tr>
            </thead>
            <tbody>
              {rows.slice(0, 200).map(([w, n]) => (
                <tr key={w} className="border-t">
                  <th className="py-2 text-left [overflow-wrap:anywhere]">{w}</th>
                  <td>{n}</td>
                  <td>{((100 * n) / stats.total).toFixed(2)}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      ) : (
        check && (
          <>
            <p className="text-lg font-bold" role="status">
              {!check.value
                ? "Enter letters or digits"
                : check.index < 0
                  ? "Yes, a palindrome"
                  : "Different at position " + (check.index + 1)}
            </p>
            {check.value && (
              <div className="rounded-xl bg-muted p-4 font-mono [overflow-wrap:anywhere]">
                <p>Forward · {check.value}</p>
                <p>Reverse · {check.reverse}</p>
              </div>
            )}
          </>
        )
      )}
    </>
  );
}

export function SoundLab({ rhyme }: { rhyme: boolean }) {
  const [text, set] = useState("");
  const [count, limit] = useState(0);
  const [db, load] = useState<Sounds>();
  const [failed, fail] = useState(false);
  const active = !!text.trim();
  const [attempt, retry] = useState(0);
  useEffect(() => {
    if (!active || db) return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      controller.abort();
      fail(true);
    }, 20000);
    fetch("/data/sounds-v1.txt", { signal: controller.signal, cache: attempt ? "reload" : "default" })
      .then((r) => {
        if (!r.ok) throw Error();
        return r.text();
      })
      .then((raw) => {
        if (!controller.signal.aborted) load(sounds(raw));
      })
      .catch(() => {
        if (!controller.signal.aborted) fail(true);
      })
      .finally(() => clearTimeout(timer));
    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [db, active, attempt]);
  const key = text.trim().toLowerCase().replaceAll("’", "'");
  const lines =
    !rhyme && db ? text.split("\n").map((line) => tokens(line).map((w) => ({ w, ...syllables(db, w) }))) : [];
  const total = (line: (typeof lines)[number]) => line.reduce((n, w) => n + (w.counts[0] ?? 0), 0);
  const excluded = lines.flat().filter((w) => !w.counts.length).length;
  return (
    <>
      {rhyme ? (
        <label>
          English word
          <input autoComplete="off" maxLength={40} value={text} onChange={(e) => set(e.target.value)} />
        </label>
      ) : (
        <label>
          Words or lines of verse
          <textarea rows={4} maxLength={2000} value={text} onChange={(e) => set(e.target.value)} />
        </label>
      )}
      <div className="flex flex-wrap gap-2">
        {(rhyme ? ["light", "moon", "blue"] : ["Blue sky\nQuiet river", "beautiful", "fire"]).map((w) => (
          <button
            key={w}
            onClick={() => {
              set(w);
              limit(0);
            }}
          >
            {w}
          </button>
        ))}
      </div>
      {rhyme && (
        <label>
          Syllables in results
          <select value={count} onChange={(e) => limit(+e.target.value)}>
            {["Any", "1", "2", "3", "4", "5"].map((v, i) => (
              <option key={v} value={i}>
                {v}
              </option>
            ))}
          </select>
        </label>
      )}
      {active &&
        (!db ? (
          <p role="status">
            {failed ? (
              <>
                Couldn’t load pronunciation data.{" "}
                <button
                  onClick={() => {
                    fail(false);
                    retry((n) => n + 1);
                  }}
                >
                  Retry download
                </button>
              </>
            ) : (
              "Loading sounds…"
            )}
          </p>
        ) : rhyme ? (
          db.byWord.has(key) ? (
            <Results words={rhymeMatches(db, key, count)} />
          ) : (
            <p role="status">No pronunciation found. Try a single English word.</p>
          )
        ) : (
          <>
            <p role="status" className="text-xl font-bold">
              {total(lines.flat())} {total(lines.flat()) === 1 ? "syllable" : "syllables"}
            </p>
            <p className="text-sm">
              * Estimated · Alternatives appear after a slash.
              {excluded > 0 && " Unsupported tokens skipped · " + excluded}
            </p>
            <ol>
              {lines.map((line, i) => (
                <li key={i} className="border-t py-3">
                  <strong>
                    Line {i + 1} · {total(line)}
                  </strong>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {line.map(({ w, counts, estimate }, j) => (
                      <span key={j} className="rounded-lg bg-muted px-2 py-1 [overflow-wrap:anywhere]">
                        {w} · {counts.join("/") || "—"}
                        {estimate ? "*" : ""}
                      </span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </>
        ))}
    </>
  );
}

export function LetterLab({ slug }: { slug: ToolSlug }) {
  const { dictionary, error } = useDictionary();
  const pattern = slug === "word-pattern-generator",
    game = slug === "hangman-solver";
  const [input, set] = useState("");
  const [extra, change] = useState("");
  const [vowels, toggle] = useState(false);
  const value = input.trim().toLowerCase().replace(/[?-]/g, "_");
  const bank = extra.trim().toLowerCase();
  const code = vowels ? skeleton : shape;
  const valid = (pattern ? /^[a-z]{2,15}$/ : /^[a-z_]{2,15}$/).test(value) && /^[a-z]*$/.test(bank);
  const list = dictionary?.wordList;
  const results = useMemo(() => {
    if (!list || !valid) return null;
    if (game) return hangman(list, value, bank);
    if (!pattern) return { matches: fillGaps(list, value, bank), guesses: [] };
    const target = code(value);
    return {
      matches: list.filter((w) => w !== value && w.length === value.length && code(w) === target),
      guesses: [],
    };
  }, [value, bank, code, valid, game, list, pattern]);
  const example = pattern ? "noon" : game ? "_a__" : "b__k";
  return (
    <>
      <label>
        {pattern ? "Word or letter pattern" : "Known letters · use _ for blanks"}
        <input
          maxLength={15}
          value={input}
          autoCapitalize="none"
          autoComplete="off"
          spellCheck={false}
          onChange={(e) => set(e.target.value)}
        />
      </label>
      {pattern ? (
        <label>
          Pattern type
          <select value={Number(vowels)} onChange={(e) => toggle(e.target.value === "1")}>
            <option value="0">Repeated letters</option>
            <option value="1">Vowels and consonants</option>
          </select>
        </label>
      ) : (
        <label>
          {game ? "Missed letters" : "Spare tiles (optional)"}
          <input maxLength={26} autoComplete="off" value={extra} onChange={(e) => change(e.target.value)} />
        </label>
      )}
      <div className="flex gap-2">
        <button
          onClick={() => {
            set(example);
            change(game ? "s" : pattern ? "" : "oo");
            toggle(false);
          }}
        >
          Try {example.toUpperCase()}
        </button>
        <button
          onClick={() => {
            set("");
            change("");
          }}
        >
          Clear
        </button>
      </div>
      {error ? (
        <p role="alert">Unable to load ENABLE. Check your connection and reload.</p>
      ) : !list ? (
        <p>Loading dictionary…</p>
      ) : !value ? null : !valid ? (
        <p role="status">
          Use 2–15 English letters{!pattern && " or blanks, and letters only in the second field"}.
        </p>
      ) : (
        results && (
          <>
            {pattern && (
              <p className="text-lg font-bold">
                Pattern · {code(value)}{" "}
                <span className="block text-sm font-normal">Other words with this shape</span>
              </p>
            )}
            {!!results.guesses.length && (
              <p>
                Next letters by coverage ·{" "}
                {results.guesses
                  .slice(0, 5)
                  .map(([c, n]) => c.toUpperCase() + " (" + n + ")")
                  .join(", ")}
              </p>
            )}
            {game && [...bank].some((c) => value.includes(c)) && <p>A visible letter cannot be a miss.</p>}
            <Results
              words={results.matches}
              pattern={!game && !pattern && value.includes("_") ? value : ""}
            />
          </>
        )
      )}
    </>
  );
}
