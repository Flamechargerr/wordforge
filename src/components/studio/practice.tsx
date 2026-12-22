"use client";
import { useEffect, useState } from "react";
import { mix, sentenceOrder } from "@/lib/wordforge/studio";
import sheets from "@/lib/wordforge/worksheets.json";

const models = [
  "The cat sleeps quietly",
  "A bright moon lights the path",
  "My sister found a blue shell",
  "We read stories after dinner",
  "Did you pack the sandwiches",
  "The last train leaves at noon",
  "Our dog hid under the table",
  "Small birds build nests in spring",
];
const split = (s: string) => s.trim().split(/\s+/).filter(Boolean);
export function Sentences() {
  const [round, setRound] = useState(0);
  const [custom, setCustom] = useState("");
  const [model, target] = useState(models[0]);
  const [tiles, deal] = useState(["quietly", "the", "cat", "sleeps"]);
  const [used, pick] = useState<number[]>([]);
  const [notice, say] = useState("");
  const result = used.map((i) => tiles[i]).join(" ");
  function start(text: string, index: number, shuffle: boolean) {
    const words = split(text);
    if (words.length < 2 || words.length > 24) {
      say("Use 2–24 words.");
      return;
    }
    setRound(index);
    target(text.trim());
    pick([]);
    say("");
    const next = index < 0 ? words : words.map((w) => w.toLowerCase());
    const cards = shuffle ? mix(next) : next;
    if (shuffle && cards.join(" ") === next.join(" ")) cards.push(cards.shift()!);
    deal(cards);
  }
  return (
    <>
      <p className="font-semibold">
        {round < 0 ? "Your sentence" : "Practice " + (round + 1) + " of " + models.length} · Tap words in
        order. Tap a chosen word to return it.
      </p>
      <div className="flex min-h-14 flex-wrap gap-2">
        {tiles.map((w, i) => (
          <button
            key={i}
            disabled={used.includes(i)}
            onClick={() => {
              pick([...used, i]);
              say("");
            }}
          >
            {w}
          </button>
        ))}
      </div>
      <div className="min-h-20 rounded-xl bg-muted p-3">
        <strong>Your order</strong>
        <div className="mt-2 flex flex-wrap gap-2">
          {used.map((i) => (
            <button
              key={i}
              onClick={() => {
                pick(used.filter((n) => n !== i));
                say("");
              }}
            >
              {tiles[i]}
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        <button
          className="action"
          disabled={used.length !== tiles.length}
          onClick={() =>
            say(
              result.toLowerCase() === split(model).join(" ").toLowerCase()
                ? round < 0
                  ? "Matches the original order."
                  : "Correct! " + model
                : "Different order. Compare with the original or try again.",
            )
          }
        >
          Check order
        </button>
        <button
          onClick={() => {
            pick([]);
            say("");
          }}
        >
          Reset
        </button>
        {round < 0 && (
          <button
            onClick={() => {
              const attempt = sentenceOrder(tiles);
              if (!attempt) {
                say("No simple pattern found. Try moving the tiles yourself.");
                return;
              }
              pick(attempt);
              say("One possible order. Check the meaning and punctuation.");
            }}
          >
            Suggest order
          </button>
        )}
        <button onClick={() => say((round < 0 ? "Original · " : "Model · ") + model)}>Reveal</button>
        <button
          onClick={() => {
            const i = (round + 1) % models.length;
            start(models[i], i, true);
          }}
        >
          Next sentence
        </button>
      </div>
      <p role="status">{notice}</p>
      <details>
        <summary>Use your own sentence</summary>
        <label>
          Words in any order
          <textarea maxLength={250} value={custom} onChange={(e) => setCustom(e.target.value)} />
        </label>
        <div className="flex flex-wrap gap-2">
          <button onClick={() => start(custom, -1, false)}>Arrange words</button>
          <button onClick={() => start(custom, -1, true)}>Shuffle for practice</button>
        </div>
        <p>
          Suggest order uses a small vocabulary and simple statement patterns, such as “cats like milk”.
          Custom checks compare with the order you typed. Punctuation stays attached to its word.
        </p>
      </details>
    </>
  );
}

export function Spelling() {
  const [topic, choose] = useState(0);
  const [order, setOrder] = useState([0, 1, 2, 3, 4, 5, 6, 7]);
  const [marks, mark] = useState<boolean[]>([]);
  const [done, finish] = useState(false);
  const [guess, type] = useState("");
  const [audio, announce] = useState("");
  const i = marks.length - Number(done);
  const [word, clue] = sheets[topic].items[order[i]] ?? ["", ""];
  const misses = order.filter((_, j) => marks[j] === false);
  function reset(index: number, items: number[]) {
    choose(index);
    setOrder(items);
    mark([]);
    finish(false);
    type("");
    announce("");
  }
  useEffect(
    () => () => {
      try {
        window.speechSynthesis?.cancel();
      } catch {
        /* Device audio can be restricted. */
      }
    },
    [i, topic],
  );
  function hear() {
    try {
      const speech = window.speechSynthesis;
      const voice = speech.getVoices().find((v) => v.localService && /^en(-|$)/i.test(v.lang));
      if (voice) {
        const u = new SpeechSynthesisUtterance(word);
        u.voice = voice;
        u.lang = voice.lang;
        u.rate = 0.8;
        u.onerror = () => announce("Audio unavailable. Use the clue.");
        speech.cancel();
        speech.speak(u);
        announce("");
        return;
      }
    } catch {}
    announce("No local English voice ready. Try again or use the clue.");
  }
  return (
    <>
      <label>
        Topic
        <select value={topic} onChange={(e) => reset(+e.target.value, mix([0, 1, 2, 3, 4, 5, 6, 7]))}>
          {sheets.map((s, n) => (
            <option key={s.id} value={n}>
              {s.title}
            </option>
          ))}
        </select>
      </label>
      {i < order.length ? (
        <>
          <p className="text-sm font-semibold">
            Word {i + 1} of {order.length} · {marks.filter(Boolean).length} correct
          </p>
          <p className="text-xl font-semibold">{clue}</p>
          <button onClick={hear}>Hear word</button>
          <p role="status">{audio}</p>
          {!done ? (
            <form
              className="space-y-3"
              onSubmit={(e) => {
                e.preventDefault();
                mark([...marks, guess.trim().toLowerCase() === word]);
                finish(true);
              }}
            >
              <label>
                Spell the word
                <input
                  value={guess}
                  autoComplete="off"
                  autoCorrect="off"
                  spellCheck={false}
                  maxLength={40}
                  onChange={(e) => type(e.target.value)}
                />
              </label>
              <div className="flex flex-wrap gap-2">
                <button className="action" disabled={!guess.trim()}>
                  Check spelling
                </button>
                <button
                  type="button"
                  onClick={() => {
                    mark([...marks, false]);
                    finish(true);
                  }}
                >
                  Reveal word
                </button>
              </div>
            </form>
          ) : (
            <>
              <p role="status">
                {marks[i] ? "Correct!" : "The spelling is"} <strong>{word}</strong>
              </p>
              <button
                className="action"
                onClick={() => {
                  finish(false);
                  type("");
                  announce("");
                }}
              >
                {i + 1 === order.length ? "See results" : "Next word"}
              </button>
            </>
          )}
        </>
      ) : (
        <>
          <p role="status" className="text-xl font-bold">
            {marks.filter(Boolean).length} of {order.length} correct
          </p>
          {misses.length > 0 && (
            <>
              <p>Review · {misses.map((n) => sheets[topic].items[n][0]).join(", ")}</p>
              <button onClick={() => reset(topic, mix(misses))}>Retry missed words</button>
            </>
          )}
          <button className="action" onClick={() => reset(topic, mix([0, 1, 2, 3, 4, 5, 6, 7]))}>
            New round
          </button>
        </>
      )}
    </>
  );
}

const example = [
  ["STAR", "A point of light in the night sky"],
  ["UMBRELLA", "A folding cover for rainy days"],
  ["NEST", "A robin builds one"],
];
export function Acrostic() {
  const [secret, set] = useState("SUN");
  const [rows, update] = useState(example);
  const [key, show] = useState(false);
  const letters = [...secret];
  const valid = !!secret && letters.every((c, i) => rows[i]?.[0].startsWith(c) && rows[i]?.[1].trim());
  function edit(i: number, j: number, s: string) {
    const next = rows.slice();
    next[i] = [...(next[i] ?? ["", ""])];
    next[i][j] = s;
    update(next);
    show(false);
  }
  return (
    <>
      <div className="space-y-4 print:hidden">
        <label>
          Secret word · up to 10 letters
          <input
            value={secret}
            maxLength={10}
            onChange={(e) => {
              set(e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase());
              show(false);
            }}
          />
        </label>
        <button
          onClick={() => {
            update([]);
            show(false);
          }}
        >
          Clear clues and answers
        </button>
        {letters.map((c, i) => (
          <fieldset className="grid gap-2 rounded-xl border p-3 sm:grid-cols-3" key={i}>
            <legend className="font-bold">
              Row {i + 1} · {c}
            </legend>
            <label>
              Answer {i + 1}
              <input
                maxLength={14}
                placeholder={c + "…"}
                value={rows[i]?.[0] ?? ""}
                onChange={(e) => edit(i, 0, e.target.value.replace(/[^a-zA-Z]/g, "").toUpperCase())}
              />
            </label>
            <label className="sm:col-span-2">
              Clue {i + 1}
              <input maxLength={75} value={rows[i]?.[1] ?? ""} onChange={(e) => edit(i, 1, e.target.value)} />
            </label>
            {rows[i]?.[0] && !rows[i][0].startsWith(c) && (
              <p className="sm:col-span-3">Start this answer with {c}.</p>
            )}
          </fieldset>
        ))}
        {!valid ? (
          <p role="status">Complete every row with its matching initial and a clue.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            <button onClick={() => show(!key)}>{key ? "Show puzzle" : "Show answer key"}</button>
            <button className="action" onClick={() => window.print()}>
              {key ? "Print key" : "Print puzzle"}
            </button>
          </div>
        )}
      </div>
      {valid && (
        <section className="space-y-3 rounded-xl border p-3 print:border-none">
          <h2 className="text-xl font-bold">WordForge · {key ? "Answer key" : "Secret initials"}</h2>
          <p>
            {key ? "Secret word · " + secret : "Solve the clues. Read the first letters from top to bottom."}
          </p>
          {letters.map((_, i) => (
            <div key={i} className="break-inside-avoid">
              <p>
                {i + 1}. {rows[i][1]}
              </p>
              <div className="flex">
                {[...rows[i][0]].map((c, j) => (
                  <span
                    key={j}
                    className={
                      "grid aspect-square w-8 place-items-center border print:size-7 " +
                      (!j ? "border-2 border-current font-bold" : "")
                    }
                  >
                    {key ? c : ""}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </section>
      )}
    </>
  );
}
