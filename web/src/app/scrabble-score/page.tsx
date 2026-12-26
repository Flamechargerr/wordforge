import type { Metadata } from "next";
import { ScrabbleChecker } from "@/components/word-tools/scrabble-checker";
import { ScrabbleTurnChecker } from "@/components/word-tools/scrabble-turn-checker";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Scrabble Score Calculator — Tiles & Turn Bonuses",
  description:
    "Calculate Scrabble tile values or score a full turn with blanks, bonus squares, crossing words and a seven-tile bingo. Includes Words With Friends base scores.",
  canonical: "/scrabble-score",
});

const FAQS = [
  {
    q: "What are the Scrabble tile values?",
    a: "Standard Scrabble tile values: A=1, B=3, C=3, D=2, E=1, F=4, G=2, H=4, I=1, J=8, K=5, L=1, M=3, N=1, O=1, P=3, Q=10, R=1, S=1, T=1, U=1, V=4, W=4, X=8, Y=4, Z=10. Blanks are worth 0. The highest-scoring single tiles are Q and Z (10 points each).",
  },
  {
    q: "What are the Words With Friends tile values?",
    a: "WWF uses different values: A=1, B=4, C=4, D=2, E=1, F=4, G=3, H=3, I=1, J=10, K=5, L=2, M=4, N=2, O=1, P=4, Q=10, R=1, S=1, T=1, U=2, V=5, W=4, X=8, Y=3, Z=10. Notable differences: B is 4 (vs 3 in Scrabble), C is 4 (vs 3), H is 3 (vs 4), M is 4 (vs 3), P is 4 (vs 3).",
  },
  {
    q: "Does the Scrabble score include bonus squares?",
    a: "The base calculator shows face values only. Use Scrabble turn score to apply double or triple letter and word bonuses, blanks, and crossing words. A bonus square counts only when you place a tile on it.",
  },
  {
    q: "What's the highest-scoring Scrabble word?",
    a: "CAZIQUE has a face value of 27. The board, blanks and crossing words determine the full score.",
  },
  {
    q: "How does the bingo bonus work?",
    a: "In Scrabble, place exactly 7 tiles in one turn to earn 50 extra points after scoring the words. An existing tile does not count toward the seven. The turn calculator is Scrabble-only; Words With Friends uses a different bonus.",
  },
];

export default function ScrabbleScorePage() {
  return (
    <ToolPageLayout
      title="Scrabble Score Checker"
      eyebrow="Tile Value Calculator"
      description="Check base tile values for Scrabble or Words With Friends, or score a full Scrabble turn with blanks, bonus squares and crossing words."
      canonical="/scrabble-score"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Free Scrabble Score Calculator — Tile Values and Turn Scores</h2>
          <p>
            WordForge&apos;s Scrabble Score Checker is a free online tool that
            calculates the tile value of any word for both standard Scrabble and
            Words With Friends. Type a word and instantly see its total score, a
            visual breakdown of each letter&apos;s value, and whether the word exists
            in our dictionary. This is useful for Scrabble players verifying scores,
            Words With Friends players comparing strategies, and word game
            enthusiasts studying high-value words.
          </p>
          <p>
            Toggle between Scrabble and WWF scoring using the buttons above the input.
            The scores differ because the two games use different tile value
            distributions. The tool also color-codes tiles by value: pink for Q/Z (10
            points), orange for J/X (8 points), amber for K (5 points), and so on —
            making it easy to spot high-value letters at a glance.
          </p>

          <p>For board bonuses, use <a href="#turn-score">Scrabble turn score</a>. Mark newly placed tiles and the squares they land on, then enter any crossing words. The shared tile carries its bonus into both words, and existing tiles never earn the square again. See the <a href="https://instructions.hasbro.com/en-us/instruction/Scrabble-Game">official Scrabble instructions</a>.</p>

          <h3>Scrabble Tile Values</h3>
          <p>The standard Scrabble tile values used in North American tournaments:</p>
          <ul>
            <li><strong>1 point</strong> — A, E, I, O, U, L, N, S, T, R (most common letters)</li>
            <li><strong>2 points</strong> — D, G</li>
            <li><strong>3 points</strong> — B, C, M, P</li>
            <li><strong>4 points</strong> — F, H, V, W, Y</li>
            <li><strong>5 points</strong> — K</li>
            <li><strong>8 points</strong> — J, X</li>
            <li><strong>10 points</strong> — Q, Z</li>
            <li><strong>0 points</strong> — Blank tiles (wildcards)</li>
          </ul>
          <p>
            There are 100 tiles total in a Scrabble set: 98 letter tiles and 2 blanks.
            The most common tiles are E (12 copies), A (9), I (9), O (8), N (6), R (6),
            and T (6).
          </p>

          <h3>Words With Friends Tile Values</h3>
          <p>
            WWF uses a slightly different distribution that makes more letters valuable:
          </p>
          <ul>
            <li><strong>1 point</strong> — A, E, I, O, R, S, T</li>
            <li><strong>2 points</strong> — D, L, N, U</li>
            <li><strong>3 points</strong> — G, H, Y</li>
            <li><strong>4 points</strong> — B, C, F, M, P, W</li>
            <li><strong>5 points</strong> — K, V</li>
            <li><strong>8 points</strong> — X</li>
            <li><strong>10 points</strong> — J, Q, Z</li>
          </ul>
          <p>
            Key differences from Scrabble: B is worth 4 (vs 3), C is 4 (vs 3), H is 3
            (vs 4), M is 4 (vs 3), P is 4 (vs 3), and WWF only has 104 tiles total.
          </p>

          <p><a href="/blog/highest-scoring-scrabble-words/">Work through ten tile sums and a two-way X play</a>, or try the <a href="/blog/highest-scoring-scrabble-words/#printable-challenge">free printable scoring challenge</a>.</p>

          <h3>Strategy: Maximizing Your Scrabble Score</h3>
          <ul>
            <li>
              <strong>Save high-value letters for bonus squares.</strong> Don&apos;t
              waste a Q on a regular square — wait for a Triple Letter or Double Word
              square.
            </li>
            <li>
              <strong>Learn Q-without-U words.</strong> QI, QAT, QADIS, QAID, QOPH,
              FAQIR, BURQA, MBAQANGA — these let you play Q when you have no U.
            </li>
            <li>
              <strong>Memorize 2-letter words.</strong> Short words
              (AA, AE, AI, OE, QI, ZA, etc.) are essential for parallel plays.
            </li>
            <li>
              <strong>Go for bingos.</strong> Placing all seven rack tiles earns +50 points. Practice
              spotting them with common stems like SATINE, RETAIN, TISANE.
            </li>
            <li>
              <strong>Don&apos;t hoard blanks.</strong> A blank is worth 0 points but
              enables bingos. Use it strategically, not just to get rid of bad letters.
            </li>
          </ul>
        </>
      }
    >
      <ScrabbleChecker />
      <ScrabbleTurnChecker />
    </ToolPageLayout>
  );
}
