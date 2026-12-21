"use client";

import { useSyncExternalStore, useState } from "react";

// Different cycle lengths vary the combinations without a server or stored profile.
const levels = [
  ["KITE|Flies on a string","DRUM|Hit it to keep the beat","MOON|Earth’s natural satellite","FORK|Has prongs for eating","BELL|Rings at the end of class","WOLF|Wild cousin of a dog","MINT|Herb used in toothpaste","RAIN|Falls from clouds in drops","SOCK|Goes between foot and shoe","BOOK|A story between covers","FISH|Swims with fins","LION|Big cat with a mane","BOAT|Small vessel on water","WIND|Moving air","CAKE|Birthday dessert","SAND|Tiny grains on a beach","LEAF|Grows on a branch"],
  ["TIGER|Striped big cat","CLOUD|May bring rain","BRUSH|Tool for painting","LIGHT|What a lamp gives off","APPLE|Fruit with a core","STONE|Small piece of rock","PIANO|Instrument with black and white keys","CLOCK|Tells the time","RIVER|Flows toward a sea or lake","HONEY|Sweet food made by bees","TRAIN|Runs on rails","SPOON|Use it for soup","WHEEL|A bicycle has two","CHAIR|Seat with a back","SHEEP|Farm animal with wool","PEACH|Fuzzy fruit with a stone","STORM|Wild weather","GRAPE|Fruit that becomes a raisin","FLAME|Bright part of a fire"],
  ["LANTERN|Portable light with a handle","PLANET|A world orbiting a star","WINDOW|Glass opening in a wall","GUITAR|Six-string instrument","BASKET|Woven container","ORANGE|Fruit and color","PENCIL|Writes with graphite","GARDEN|A place to grow flowers","MAGNET|Attracts iron","CASTLE|Fortified home with towers","PILLOW|Rest your head on it","CANDLE|Wax with a wick","TUNNEL|Passage through a hill","BRIDGE|Crosses a gap","NEEDLE|Sewing tool with an eye","BUTTON|Fastens a shirt","FOREST|A large area of trees","ROCKET|Carries a satellite into space","CAMERA|Takes photographs","KETTLE|Boils water for tea","SPIDER|Eight-legged web maker","PARROT|Bird that can mimic speech","HELMET|Protects a cyclist’s head"],
];

function round(day: number) {
  return levels.map(level => {
    const [answer, clue] = level[day % level.length].split("|");
    const rack = [...answer];
    let seed = day;
    for (let i = rack.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [rack[i], rack[j]] = [rack[j], rack[i]];
    }
    if (rack.join("") === answer) rack.push(rack.shift()!);
    return { answer, clue, letters: rack.join(" ") };
  });
}

function subscribe(refresh: () => void) {
  window.addEventListener("hashchange", refresh);
  return () => window.removeEventListener("hashchange", refresh);
}

function currentRound() {
  const today = Math.floor(Date.now() / 86400000);
  const number = Number(location.hash.match(/^#day-(\d{5})$/)?.[1]);
  return number > 0 && number <= today ? number : today;
}

export function Daily() {
  const day = useSyncExternalStore(subscribe, currentRound, () => 0);
  return day ? <Game key={day} day={day} /> : <p className="min-h-80">Enable JavaScript for the daily game or try the five printable puzzles below.</p>;
}

function Game({day}: {day: number}) {
  const [index, setIndex] = useState(0);
  const [results, setResults] = useState<boolean[]>([]);
  const [message, setMessage] = useState("");
  const [share, setShare] = useState("");
  const puzzles = round(day);
  const puzzle = puzzles[index];
  const finished = index === puzzles.length;
  const score = results.filter(Boolean).length;
  const url = "https://wordforge.in/practice/#day-" + day;
  const text = finished
    ? `I solved ${score}/3 in WordForge’s daily scramble ${results.map(ok => ok ? "🟩" : "⬜").join("")}. Try the same round! ${url}`
    : `Can you solve these three scrambled words? ${url}`;
  const button = "min-h-11 rounded-lg px-4 font-semibold bg-primary text-primary-foreground";
  function mark(correct: boolean) {
    setResults([...results, correct]);
    setMessage(correct ? "Correct!" : "Answer revealed.");
  }
  return <div className="mt-3 space-y-4">
    <p className="text-sm text-muted-foreground">{new Date(day * 86400000).toISOString().slice(0,10)} · New round at midnight UTC</p>
    {finished ? <p role="status" className="text-xl font-bold">You solved {score} of 3 without revealing the answer.</p> :
      <section key={index} className="space-y-3">
        <h3 className="font-semibold">Word {index+1} of 3</h3>
        <p className="font-mono text-xl font-bold text-primary">{puzzle.letters}</p>
        <p>{puzzle.clue}</p>
        {results.length === index ? <form onSubmit={event => {
          event.preventDefault();
          const guess = String(new FormData(event.currentTarget).get("guess")).trim().toUpperCase();
          if (guess === puzzle.answer) mark(true);
          else setMessage("Try again. Use each letter once to match the clue.");
        }}>
          <input className="mb-3 min-h-11 w-full rounded-lg border bg-background px-3" name="guess" aria-label="Your answer" autoComplete="off" required maxLength={20}/>
          <button className={button}>Check</button>
          <button className="min-h-11 px-3 underline" type="button" onClick={()=>mark(false)}>Show solution</button>
        </form> : <>
          <strong className="block">{puzzle.answer}</strong>
          <button className={button} onClick={()=>{setIndex(index+1);setMessage("");setShare("")}}>{index===2?"See score":"Next word"}</button>
        </>}
        <p role="status">{message}</p>
      </section>}
    <button className="min-h-11 font-semibold text-primary underline" onClick={async()=>{
      try {await navigator.clipboard.writeText(text); setShare("Copied!")}
      catch {setShare(text)}
    }}>{finished ? "Copy score and challenge link" : "Copy link to challenge a friend"}</button>
    <p className="break-words" role="status">{share}</p>
  </div>;
}
