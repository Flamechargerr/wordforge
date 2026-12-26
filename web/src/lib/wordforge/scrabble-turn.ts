import { SCRABBLE_TILE_VALUES } from "./types";

export const PLACEMENTS = ["existing", "plain", "DL", "TL", "DW", "TW"] as const;
export type Placement = (typeof PLACEMENTS)[number];

export type TurnTile = { placement: Placement; blank: boolean };
export type CrossWord = {
  word: string;
  /** Zero-based indexes of this play's shared tile in each word. */
  mainIndex: number;
  crossIndex: number;
  /** Blank letters already on the board, excluding the shared tile. */
  blanks: readonly number[];
};
type TurnWordScore = { word: string; tileTotal: number; multiplier: number; score: number };
type TurnScore =
  | { error: string }
  | { words: TurnWordScore[]; bingo: number; total: number; tilesPlaced: number };

const EXISTING: TurnTile = { placement: "existing", blank: false };
const WORD = /^[A-Z]{2,15}$/;

function scoreWord(word: string, tiles: readonly TurnTile[]): TurnWordScore {
  let tileTotal = 0;
  let multiplier = 1;

  tiles.forEach(({ placement, blank }, index) => {
    const points = blank ? 0 : SCRABBLE_TILE_VALUES[word[index].toLowerCase()];
    tileTotal += points * (placement === "DL" ? 2 : placement === "TL" ? 3 : 1);
    multiplier *= placement === "DW" ? 2 : placement === "TW" ? 3 : 1;
  });

  return { word, tileTotal, multiplier, score: tileTotal * multiplier };
}

/** Scores an entered play, not board placement or dictionary legality. */
export function scoreScrabbleTurn(mainWord: string, tiles: readonly TurnTile[], crosses: readonly CrossWord[]): TurnScore {
  const word = mainWord.trim().toUpperCase();
  if (!WORD.test(word) || tiles.length !== word.length) return { error: "Enter a main word of 2–15 letters." };
  const tilesPlaced = tiles.filter(({ placement }) => placement !== "existing").length;
  if (tilesPlaced < 1 || tilesPlaced > 7) return { error: "Mark 1–7 tiles as newly placed." };

  const words = [scoreWord(word, tiles)];
  const crossed = new Set<number>();
  for (const cross of crosses) {
    const formed = cross.word.trim().toUpperCase();
    const shared = tiles[cross.mainIndex];
    if (!WORD.test(formed) || !shared || shared.placement === "existing" || formed[cross.crossIndex] !== word[cross.mainIndex]) {
      return { error: "For each cross word, match one of its letters to the same newly placed letter in the main word." };
    }
    if (crossed.has(cross.mainIndex)) return { error: "Add at most one cross word for each newly placed tile." };
    crossed.add(cross.mainIndex);
    const oldBlanks = new Set(cross.blanks);
    words.push(scoreWord(formed, Array.from(formed, (_, index) =>
      index === cross.crossIndex ? shared : { ...EXISTING, blank: oldBlanks.has(index) },
    )));
  }

  const bingo = tilesPlaced === 7 ? 50 : 0;
  return { words, bingo, total: words.reduce((sum, entry) => sum + entry.score, bingo), tilesPlaced };
}
