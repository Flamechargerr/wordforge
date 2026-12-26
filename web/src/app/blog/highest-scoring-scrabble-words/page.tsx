import challenge from "@/lib/wordforge/scrabble-challenge.json";
import { ScoreBoard } from "./board";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { calculateScrabbleScore as score } from "@/lib/wordforge/scrabble";

export const metadata = {
  title: "Highest-Scoring Scrabble Letters & 10 Word Examples",
  description:
    "Compare high-value Scrabble tiles, try a two-way play with bonus squares, and download a free five-question scoring challenge with worked answers.",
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
        <p>Want to score a different play? Use the <a className="underline" href="/scrabble-score/#turn-score">Scrabble turn calculator</a> and choose “Try the AX / OX example” to start with this setup.</p>
        <section id="printable-challenge" aria-labelledby="challenge-heading" className="space-y-3 rounded-2xl border bg-card p-4 sm:p-6">
          <h2 id="challenge-heading" className="text-xl font-bold">Free printable Scrabble scoring challenge</h2>
          <p>Try five plays with blanks, bonus squares, crossing words and a seven-tile bonus. Each question starts with a fresh board situation.</p>
          <div className="flex flex-wrap gap-2">
            <a download className="inline-flex min-h-11 items-center rounded-lg border px-3 underline underline-offset-4" href="/worksheets/scrabble-scoring-a4.pdf">Download A4 PDF</a>
            <a download className="inline-flex min-h-11 items-center rounded-lg border px-3 underline underline-offset-4" href="/worksheets/scrabble-scoring-letter.pdf">Download US Letter PDF</a>
          </div>
          <p className="text-sm text-muted-foreground">Two pages: print page 1 to play and keep page 2 for the worked answers. No sign-up needed.</p>
          <ol className="list-decimal space-y-2 pl-5">
            {challenge.map(({ question }, index) => <li key={index}>{question}</li>)}
          </ol>
          <details className="rounded-lg border px-3">
            <summary className="cursor-pointer py-2 font-semibold">Show worked answers</summary>
            <ol className="list-decimal space-y-2 pb-3 pl-5">
              {challenge.map(({ answer, working }, index) => <li key={index}><strong>{answer}.</strong> {working}</li>)}
            </ol>
          </details>
          <p>
            Use the <a className="underline" href="/scrabble-score/">Scrabble Score Checker</a> to check the face value of letters. The <a className="underline" href="/scrabble-score/#turn-score">turn calculator</a> also handles blanks, board bonuses and crossing words.
          </p>
          <p className="text-sm text-muted-foreground">
            Want a word puzzle for game night? <a className="inline-flex min-h-11 items-center rounded font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" href="/store/anagrams/#free-samples">Try a free printable anagram puzzle</a>.
          </p>
        </section>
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
