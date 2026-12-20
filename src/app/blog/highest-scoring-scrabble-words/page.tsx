import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { calculateScrabbleScore as score } from "@/lib/wordforge/scrabble";

export const metadata = {
  title: "Ten high-scoring Scrabble words explained",
  description: "Check ten letter sums, work through a premium-square example and see how a single blank changes a high-scoring Scrabble play.",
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
  ["OXYPHENBUTAZONE", "This spans the board. A spectacular hypothetical layout is different from a recorded play."],
  ["BENZOXYCAMPHOR", "Fourteen letters make this a counting exercise. Check long specialist words against your edition."],
  ["AX", "Just two tiles can score in two directions. Try the position below."],
];

export default function Scores() {
  return <><SiteHeader/><main id="main-content" className="mx-auto max-w-2xl p-6 space-y-6 leading-7">
    <h1 className="font-bold text-3xl">{metadata.title}</h1>
    <p>Start by adding the printed numbers. These examples count every letter at face value, even when the bag lacks a second copy. Check your game dictionary separately.</p>
    {examples.map(([word,note]) => <section key={word}>
      <h2 className="font-bold">{word} · {word.length} letters · {score(word)} points</h2>
      <p className="text-sm text-muted-foreground">{[...word].map(score).join(" + ")}</p>
      <p>{note}</p>
    </section>)}
    <h2 className="font-bold text-xl">Try a two-way X</h2>
    <p>Find an empty double-letter square with an A immediately to its left and an O immediately above. Assume no other letters touch it along either line. Place X. Across, AX scores 1 + 16. Down, OX scores another 1 + 16. The same tile earns 34 points in one turn.</p>
    <p>Now try a blank as X. Both lines score just one point each. On later turns the premium is spent. A hook extends an existing word by one letter. A bingo uses all seven rack tiles and adds 50 after scoring all the words.</p>
    <a className="underline" href="/scrabble-score/">Check another letter sum</a>
  </main>{getContentFooter()}</>;
}
