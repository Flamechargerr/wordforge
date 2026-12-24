"use client";
import { useState, useEffect, useRef } from "react";
import { questions, sprintError, sprintRack } from "@/lib/wordforge/games";
import { dateLabel } from "@/lib/wordforge/daily";
import sheets from "@/lib/wordforge/worksheets.json";
import { useRound } from "@/components/games/use-round";
import { Share } from "@/components/games/share";
import { useDictionary } from "@/components/word-tools/use-dictionary";

const button = "min-h-11 rounded-xl border px-4 font-semibold";
const primary = button + " bg-primary text-primary-foreground";
const base = "https://wordforge.in/word-games/";

function Quiz({ day, today }: { day: number; today: number }) {
  const [answers, setAnswers] = useState<string[]>([]);
  const [index, setIndex] = useState(0);
  const quiz = questions(day, sheets);
  const score = answers.filter((a, i) => quiz[i].answer === a).length;
  const question = quiz[index];
  const picked = answers[index];
  return (
    <>
      <p className="text-sm text-muted-foreground">
        {dateLabel(day)} · {index + 1} of 3 · {score} correct
      </p>
      {day !== today && (
        <a href="#quiz" className="inline-flex min-h-11 items-center underline">
          Return to today’s quiz
        </a>
      )}
      <p className="my-4 text-lg font-semibold" aria-live="polite">
        {question.clue}
      </p>
      <div className="flex flex-wrap gap-2">
        {question.choices.map((choice) => (
          <button
            key={choice}
            disabled={!!picked}
            onClick={() => setAnswers([...answers, choice])}
            className={picked && choice === question.answer ? primary : button}
          >
            {choice}
          </button>
        ))}
      </div>
      <p role="status" className="my-3">
        {picked &&
          (picked === question.answer
            ? "Correct!"
            : "You chose " + picked + ". The answer is " + question.answer + ".")}
      </p>
      {picked &&
        (index < 2 ? (
          <button className={primary} onClick={() => setIndex(index + 1)}>
            Next clue
          </button>
        ) : (
          <>
            <p className="text-xl font-bold" role="status">
              Quiz complete · {score}/3
            </p>
            <Share
              url={base + "#day-" + String(day).padStart(5, "0")}
              message={"My WordForge vocabulary score was " + score + "/3. Try these three clues!"}
              card={{ title: "Vocabulary quiz", result: score + " / 3", label: dateLabel(day) }}
            />
            <button
              className={button}
              onClick={() => {
                setIndex(0);
                setAnswers([]);
              }}
            >
              Review the quiz
            </button>
          </>
        ))}
    </>
  );
}

function Sprint({ rack: offered, words, custom }: { rack: string; words: Set<string>; custom: boolean }) {
  // Keep both turns on the same rack even if UTC midnight falls during a game.
  const [pinned, setPinned] = useState("");
  const rack = pinned || offered;
  const [duel, setDuel] = useState(false);
  const [scores, setScores] = useState<string[][]>([]);
  const [end, setEnd] = useState(0);
  const [seconds, setSeconds] = useState(60);
  const [found, setFound] = useState<string[]>([]);
  const [notice, setNotice] = useState("");
  const input = useRef<HTMLInputElement>(null);
  const complete = scores.length === (duel ? 2 : 1);
  const url = base + "#rack-" + rack;
  const player = scores.length + 1;
  const label = !duel
    ? "Solo"
    : scores[0]?.length === scores[1]?.length
      ? "Draw"
      : scores[0]?.length > scores[1]?.length
        ? "Player 1 wins"
        : "Player 2 wins";
  useEffect(() => {
    if (!end) return;
    function tick() {
      const remaining = Math.max(0, Math.ceil((end - Date.now()) / 1000));
      setSeconds(remaining);
      if (!remaining) {
        setScores([...scores, found]);
        setEnd(0);
        setNotice("");
      }
    }
    tick();
    const timer = window.setInterval(tick, 200);
    document.addEventListener("visibilitychange", tick);
    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", tick);
    };
  }, [end, found, scores]);
  const result = duel ? scores.map((s) => s.length).join(" vs ") : scores[0]?.length + (scores[0]?.length === 1 ? " word" : " words");
  return (
    <>
      {(!duel || !scores.length || !!end || complete) && (
        <p role="group" aria-label={"Rack " + rack} className="my-4 flex justify-center gap-1">
          {[...rack].map((c, i) => (
            <span
              key={i}
              className="grid h-11 max-w-11 flex-1 place-items-center rounded-lg border-b-2 border-amber-400 bg-amber-100 font-mono text-xl font-bold text-amber-950"
            >
              {c.toUpperCase()}
            </span>
          ))}
        </p>
      )}
      {end ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (Date.now() >= end) return;
            const word = input.current!.value.toLowerCase().trim();
            const error = sprintError(word, rack, found, words);
            if (!error) setFound([...found, word]);
            setNotice(error || word.toUpperCase() + " counted!");
            input.current!.select();
            input.current!.focus();
          }}
        >
          <p className="mb-2 font-bold tabular-nums">
            {duel && "Player " + player + " · "}
            {seconds}s · {found.length} {found.length === 1 ? "word" : "words"}
          </p>
          <div className="flex gap-2">
            <input
              ref={input}
              autoFocus
              className="min-h-12 min-w-0 flex-1 rounded-xl border bg-background px-3"
              autoComplete="off"
              spellCheck={false}
              maxLength={8}
              aria-label="Sprint word"
            />
            <button className={primary}>Add</button>
          </div>
          <p role="status" className="my-3">
            {notice}
          </p>
          <p className="mb-3 break-words">{found.join(" · ")}</p>
          <button
            className={button}
            type="button"
            onClick={() => {
              setScores([...scores, found]);
              setEnd(0);
              setNotice("");
            }}
          >
            Finish turn
          </button>
        </form>
      ) : complete ? (
        <>
          <h3 role="status" className="my-3 text-xl font-bold">
            {label} · {result}
          </h3>
          {scores.map((words, i) => (
            <p key={i} className="my-2 break-words">
              {duel && "Player " + (i + 1) + " · "}
              {words.join(", ") || "No words entered"}
            </p>
          ))}
          <button
            className={primary}
            onClick={() => {
              setScores([]);
              setPinned("");
            }}
          >
            Play again
          </button>
          <Share
            url={url}
            message={"WordForge sprint · " + result + ". How many can you make in one minute?"}
            card={{ title: "Word sprint", result, label: rack.toUpperCase() + " · 60 seconds" }}
          />
        </>
      ) : (
        <>
          {!scores.length ? (
            <label className="mb-2 flex min-h-11 items-center gap-3">
              <input
                className="size-5"
                type="checkbox"
                checked={duel}
                onChange={(e) => setDuel(e.target.checked)}
              />
              Two players · pass this device
            </label>
          ) : (
            <p role="status" className="my-4 font-bold">
              Hand the device to player 2. Both scores appear after this turn.
            </p>
          )}
          <button
            className={primary}
            onClick={() => {
              setPinned(rack);
              setFound([]);
              setSeconds(60);
              setEnd(Date.now() + 60000);
            }}
          >
            {duel ? "Start player " + player : "Start 60 seconds"}
          </button>
          {!scores.length && (
            <>
              <Share message="Try my one-minute WordForge rack!" url={url} />
              <details>
                <summary className="min-h-11 cursor-pointer py-3 font-semibold">Create a custom rack</summary>
                <p className="mb-3 text-sm">
                  Enter a 6–8 letter ENABLE word. Its sorted letters go into the link. Leave out names or
                  private details.
                </p>
                <form
                  className="flex flex-wrap gap-2"
                  onSubmit={(e) => {
                    e.preventDefault();
                    const word = String(new FormData(e.currentTarget).get("word")).toLowerCase().trim();
                    if (!/^[a-z]{6,8}$/.test(word) || !words.has(word)) {
                      setNotice("Choose a 6–8 letter word from the ENABLE list.");
                      return;
                    }
                    setNotice("Rack ready to share.");
                    location.hash = "rack-" + [...word].sort().join("");
                  }}
                >
                  <input
                    name="word"
                    aria-label="Custom word"
                    required
                    maxLength={8}
                    className="min-h-11 w-32 flex-1 rounded-xl border bg-background px-3"
                  />
                  <button className={button}>Use rack</button>
                </form>
                <p role="status">{notice}</p>
              </details>
              {custom && (
                <a className="inline-flex min-h-11 items-center underline" href="#sprint">
                  Return to today’s rack
                </a>
              )}
            </>
          )}
        </>
      )}
    </>
  );
}

export function Games() {
  const round = useRound();
  const { dictionary, error } = useDictionary();
  const requested = round ? sprintRack(round.hash, round.today) : "";
  const custom =
    !!round?.hash.startsWith("#rack-") &&
    !!dictionary?.index.has(requested) &&
    /^#rack-[a-z]{6,8}$/.test(round.hash);
  const rack = round && !custom ? sprintRack("", round.today) : requested;
  const quizFirst = round?.hash.startsWith("#day-");
  return (
    <div className="flex flex-col gap-5">
      <section id="sprint" className="rounded-3xl border bg-card p-4 shadow-sm sm:p-6">
        <h2 className="text-2xl font-bold">60-second word sprint</h2>
        <p className="mt-2 text-muted-foreground">
          Find as many different ENABLE words as you can. Use at least three letters. Each tile can appear
          once per word. Each word earns one point.
        </p>
        {dictionary && round?.hash.startsWith("#rack-") && !custom && (
          <p role="status">Unknown rack. Showing today’s letters.</p>
        )}
        {round && dictionary ? (
          <Sprint key={custom ? rack : "daily"} words={dictionary.wordSet} rack={rack} custom={custom} />
        ) : (
          <p className="mt-4">
            {error ? "Couldn’t load the word list. Try the quiz below." : "Loading rack…"}
          </p>
        )}
      </section>
      <section
        id="quiz"
        className={(quizFirst ? "order-first " : "") + "rounded-3xl border bg-card p-4 shadow-sm sm:p-6"}
      >
        <h2 className="text-2xl font-bold">Daily vocabulary quiz</h2>
        <p className="my-2 text-muted-foreground">
          Choose the word that best fits each clue. Take your time.
        </p>
        {round && <Quiz day={round.day} today={round.today} key={round.day} />}
        <a
          className="mt-2 inline-flex min-h-11 items-center font-semibold text-primary underline"
          href="/worksheets/"
        >
          Print the full vocabulary worksheets
        </a>
      </section>
    </div>
  );
}
