import { ScoreBoard } from "./board";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { calculateScrabbleScore as score } from "@/lib/wordforge/scrabble";

export const metadata = {
  title: "Highest-Scoring Scrabble Letters & 10 Word Examples",
  description:
    "Compare Q, Z, J and X, try a two-way play with adjustable premium squares and see why OXYPHENBUTAZONE needs more than a seven-tile rack.",
  alternates: { canonical: "/blog/highest-scoring-scrabble-words/" },
};

const examples = [
  ["CAZIQUE", "The Q and Z alone contribute 20. Cover the Q with a blank and you lose ten."],
  ["QUIXOTRY", "Eight letters need at least one letter already on the board."],
  ["JAZZ", "There is only one Z tile. With a blank for the second Z the total falls to 19."],
  ["KAYAKED", "A second K also needs a blank in a standard English set."],
  ["QUIZZIFY", "Another double Z. Check both the tile supply and the space available."],
  ["MAXIMIZE", "If one letter is already down, placing the remaining seven can earn a bingo."],
  ["MUZJIKS", "The J and Z are valuable even before the seven-tile bonus."],
  [
    "OXYPHENBUTAZONE",
    "This spans the board. A spectacular hypothetical layout is different from a recorded play.",
  ],
  [
    "BENZOXYCAMPHOR",
    "Fourteen letters make this a counting exercise. Check long specialist words against your edition.",
  ],
  ["AX", "Just two tiles can score in two directions. Try the position above."],
];

export default function Scores() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto max-w-2xl p-6 space-y-6 leading-7">
        <h1 className="font-bold text-3xl">{metadata.title}</h1>
        <h2 className="text-xl font-bold">Which letters score the most?</h2>
        <p>
          Q and Z are worth 10 points each in English Scrabble. J and X follow at 8, then K at 5. A
          lower-value tile can win the turn if it makes two words. Try changing the square under X below.
        </p>
        <ScoreBoard />
        <h2 className="text-xl font-bold">Ten examples from AX to OXYPHENBUTAZONE</h2>
        <p>
          Start by adding the printed numbers. These examples count every letter at face value, even when the
          bag lacks a second copy. Check your game dictionary separately.
        </p>
        {examples.map(([word, note]) => (
          <section key={word}>
            <h3 className="font-bold">
              {word} · {word.length} letters · {score(word)} points
            </h3>
            <p className="text-sm text-muted-foreground">{[...word].map(score).join(" + ")}</p>
            <p>{note}</p>
          </section>
        ))}
        <h2 className="text-xl font-bold">Why OXYPHENBUTAZONE needs a prepared board</h2>
        <p>
          Its 15 letters fill a row or column on a standard board. With at most seven tiles to place, at least
          eight letters must already be in position. The printed values add to {score("OXYPHENBUTAZONE")}. A
          turn total also depends on the exact layout, newly covered bonuses and valid crossing words. A
          hypothetical maximum is different from a recorded play.
        </p>
        <p>
          For a more practical exercise, try{" "}
          <a className="underline" href="/blog/two-letter-scrabble-words/">
            two-letter parallel plays
          </a>{" "}
          or{" "}
          <a className="underline" href="/blog/q-words-without-u/">
            ways to use Q without U
          </a>
          .
        </p>
        <a className="underline" href="/scrabble-score/">
          Check another letter sum
        </a>
      </main>
      {getContentFooter()}
    </>
  );
}
