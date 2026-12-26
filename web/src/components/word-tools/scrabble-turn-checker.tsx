"use client";

import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PLACEMENTS, scoreScrabbleTurn, type CrossWord, type Placement, type TurnTile } from "@/lib/wordforge/scrabble-turn";

const NEW: TurnTile = { placement: "plain", blank: false };
const LABEL: Record<Placement, string> = {
  existing: "Already on board",
  plain: "New · No bonus",
  DL: "New · Double letter",
  TL: "New · Triple letter",
  DW: "New · Double word",
  TW: "New · Triple word",
};
const selectClass = "min-h-11 w-full rounded-md border border-input bg-background px-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const cleanWord = (value: string) => value.replace(/[^a-z]/gi, "").toUpperCase();
type Entry = CrossWord & { id: number };

export function ScrabbleTurnChecker() {
  const [word, setWord] = useState("");
  const [tiles, setTiles] = useState<TurnTile[]>([]);
  const [crosses, setCrosses] = useState<Entry[]>([]);
  const nextCross = useRef(1);
  const result = scoreScrabbleTurn(word, tiles, crosses);
  const newTiles = tiles.flatMap((tile, index) => tile.placement === "existing" ? [] : [index]);

  function setMainWord(value: string) {
    const next = cleanWord(value);
    setWord(next);
    setTiles(Array.from(next, (letter, index) => letter === word[index] ? tiles[index] ?? NEW : NEW));
  }

  function setTile(index: number, patch: Partial<TurnTile>) {
    setTiles((previous) => previous.map((tile, position) => position === index ? { ...tile, ...patch } : tile));
  }

  function updateCross(id: number, patch: Partial<CrossWord>) {
    setCrosses((previous) => previous.map((cross) => cross.id === id ? { ...cross, ...patch } : cross));
  }

  function loadExample() {
    setWord("AX");
    setTiles([{ placement: "existing", blank: false }, { placement: "DL", blank: false }]);
    setCrosses([{ id: nextCross.current++, word: "OX", mainIndex: 1, crossIndex: 1, blanks: [] }]);
  }

  return (
    <section id="turn-score" aria-labelledby="turn-score-heading" className="scroll-mt-24 space-y-4 border-t border-border pt-6 mt-6">
      <div className="space-y-2">
        <h2 id="turn-score-heading" className="text-xl font-bold">Scrabble turn score</h2>
        <p className="text-sm text-muted-foreground">
          Enter the main word and mark tiles already on the board. Add any words formed across a new tile.
          This adds up an English Scrabble play; it does not validate the board or the words.
        </p>
        <Button variant="outline" className="min-h-11" onClick={loadExample}>Try the AX / OX example</Button>
      </div>

      <label className="block max-w-xs space-y-1 text-sm font-medium">
        <span>Main word</span>
        <Input value={word} onChange={(event) => setMainWord(event.target.value)} maxLength={15} autoComplete="off" spellCheck={false} className="h-11" placeholder="e.g. AX" />
      </label>

      {tiles.length > 0 && (
        <fieldset className="space-y-2">
          <legend className="mb-2 text-sm font-semibold">Main word tiles</legend>
          {tiles.map(({ placement, blank }, index) => (
            <div key={index} className="grid grid-cols-[2rem_minmax(0,1fr)_auto] items-center gap-2 sm:max-w-sm">
              <span className="font-bold" aria-hidden="true">{word[index]}</span>
              <select className={selectClass} value={placement} onChange={(event) => setTile(index, { placement: event.target.value as Placement })} aria-label={`Main tile ${index + 1} ${word[index]} placement`}>
                {PLACEMENTS.map((option) => <option key={option} value={option}>{LABEL[option]}</option>)}
              </select>
              <label className="flex min-h-11 items-center gap-1.5 text-sm">
                <input type="checkbox" checked={blank} onChange={(event) => setTile(index, { blank: event.target.checked })} aria-label={`Main tile ${index + 1} ${word[index]} is a blank`} />
                Blank
              </label>
            </div>
          ))}
        </fieldset>
      )}

      {crosses.map((cross, index) => (
        <fieldset key={cross.id} className="space-y-3 rounded-xl border border-border p-3">
          <legend className="px-1 text-sm font-semibold">Cross word {index + 1}</legend>
          <label className="block max-w-xs space-y-1 text-sm font-medium">
            <span>Cross word</span>
            <Input value={cross.word} onChange={(event) => updateCross(cross.id, { word: cleanWord(event.target.value), crossIndex: -1, blanks: [] })} maxLength={15} autoComplete="off" spellCheck={false} className="h-11" placeholder="e.g. OX" />
          </label>
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="space-y-1 text-sm">
              <span>Shared tile in main word</span>
              <select className={selectClass} value={newTiles.includes(cross.mainIndex) ? cross.mainIndex : -1} onChange={(event) => updateCross(cross.id, { mainIndex: Number(event.target.value) })}>
                <option value={-1}>Choose a new tile</option>
                {newTiles.map((position) => <option key={position} value={position}>{word[position]} · tile {position + 1}</option>)}
              </select>
            </label>
            <label className="space-y-1 text-sm">
              <span>Same tile in cross word</span>
              <select className={selectClass} value={cross.crossIndex} onChange={(event) => {
                const crossIndex = Number(event.target.value);
                updateCross(cross.id, { crossIndex, blanks: cross.blanks.filter((position) => position !== crossIndex) });
              }}>
                <option value={-1}>Choose a matching letter</option>
                {Array.from(cross.word, (letter, position) => <option key={position} value={position}>{letter} · tile {position + 1}</option>)}
              </select>
            </label>
          </div>
          {cross.crossIndex >= 0 && cross.word.length > 1 && (
            <fieldset className="flex flex-wrap gap-x-3">
              <legend className="text-sm text-muted-foreground">Existing blank tiles, if any</legend>
              {Array.from(cross.word, (letter, position) => position === cross.crossIndex ? null : (
                <label key={position} className="flex min-h-11 items-center gap-1.5 text-sm">
                  <input type="checkbox" checked={cross.blanks.includes(position)} onChange={(event) =>
                    updateCross(cross.id, { blanks: event.target.checked ? [...cross.blanks, position] : cross.blanks.filter((entry) => entry !== position) })
                  } aria-label={`Cross word ${index + 1} tile ${position + 1} ${letter} is a blank`} />
                  {letter} ({position + 1})
                </label>
              ))}
            </fieldset>
          )}
          <Button variant="ghost" className="min-h-11" aria-label={`Remove cross word ${index + 1}`} onClick={() => setCrosses((previous) => previous.filter(({ id }) => id !== cross.id))}>Remove cross word</Button>
        </fieldset>
      ))}

      {word.length > 1 && crosses.length < Math.min(newTiles.length, 7) && (
        <Button variant="outline" className="min-h-11" onClick={() => {
          const entry = { id: nextCross.current++, word: "", mainIndex: -1, crossIndex: -1, blanks: [] };
          setCrosses((previous) => [...previous, entry]);
        }}>Add cross word</Button>
      )}

      <div role="status" aria-live="polite" aria-atomic="true">
        {word && ("error" in result ? <p className="text-sm text-muted-foreground">{result.error}</p> : (
          <div className="space-y-2 rounded-xl border border-border bg-muted/30 p-4">
            <p className="text-lg font-bold">Turn total: {result.total} points</p>
            <ul className="space-y-1 text-sm tabular-nums">
              {result.words.map(({ word: playedWord, tileTotal, multiplier, score }, index) => <li key={index}>{playedWord}: {tileTotal} × {multiplier} = {score}</li>)}
              {result.bingo > 0 && <li>Seven-tile bingo: +{result.bingo}</li>}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
