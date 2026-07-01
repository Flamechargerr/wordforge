import type { Metadata } from "next";
import { ScrabbleChecker } from "@/components/word-tools/scrabble-checker";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Scrabble Score Checker — Calculate Tile Values Free",
  description:
    "Free Scrabble score calculator. Type any word to see its Scrabble (TWL) and Words With Friends tile value, with visual breakdown of each letter's score. Check word validity instantly. No signup.",
  canonical: "/scrabble-score",
  keywords: [
    "scrabble score",
    "scrabble calculator",
    "scrabble tile values",
    "words with friends score",
    "scrabble points",
    "tile calculator",
  ],
});

const FAQS = [
  {
    q: "What are the Scrabble tile values?",
    a: "Standard Scrabble (TWL) tile values: A=1, B=3, C=3, D=2, E=1, F=4, G=2, H=4, I=1, J=8, K=5, L=1, M=3, N=1, O=1, P=3, Q=10, R=1, S=1, T=1, U=1, V=4, W=4, X=8, Y=4, Z=10. Blanks are worth 0. The highest-scoring single tiles are Q and Z (10 points each).",
  },
  {
    q: "What are the Words With Friends tile values?",
    a: "WWF uses different values: A=1, B=4, C=4, D=2, E=1, F=4, G=3, H=3, I=1, J=10, K=5, L=2, M=4, N=2, O=1, P=4, Q=10, R=1, S=1, T=1, U=2, V=5, W=4, X=8, Y=4, Z=10. Notable differences: B is 4 (vs 3 in Scrabble), C is 4 (vs 3), H is 3 (vs 4), M is 4 (vs 3), P is 4 (vs 3).",
  },
  {
    q: "Does the Scrabble score include bonus squares?",
    a: "No — this calculator shows the base tile value only. In actual Scrabble, bonus squares (Double Letter, Triple Letter, Double Word, Triple Word) multiply the score. For a real game, you'd need to add those bonuses manually based on where you placed the word on the board.",
  },
  {
    q: "What's the highest-scoring Scrabble word?",
    a: "The theoretical maximum is OXYPHENBUTAZONE for 1,778 points (achieved in 1982 by Karl Khoshnaw). Realistic high scores include MUZJIKS (29 base points), CAZIQUE (28), and JEEZ (20). With bonus squares, 7-letter bingos can score 100+ points easily.",
  },
  {
    q: "How does the bingo bonus work?",
    a: "In Scrabble, if you use all 7 tiles from your rack in one turn, you earn a 50-point bonus on top of the word's regular score. In Words With Friends, the bonus is 35 points. This is why finding 7-letter words (bingos) is so valuable — they can double or triple your score for that turn.",
  },
];

export default function ScrabbleScorePage() {
  return (
    <ToolPageLayout
      title="Scrabble Score Checker"
      eyebrow="Tile Value Calculator"
      description="Type any word to instantly see its Scrabble (TWL) and Words With Friends tile value, with a visual breakdown of each letter's score and word validity check."
      canonical="/scrabble-score"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Free Scrabble Score Calculator — Check Tile Values Instantly</h2>
          <p>
            WordForge&apos;s Scrabble Score Checker is a free online tool that
            calculates the tile value of any word for both standard Scrabble (TWL) and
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

          <h3>Scrabble Tile Values (TWL — Tournament Word List)</h3>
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
            <li><strong>3 points</strong> — G, H</li>
            <li><strong>4 points</strong> — B, C, F, M, P, W, Y</li>
            <li><strong>5 points</strong> — K, V</li>
            <li><strong>8 points</strong> — X</li>
            <li><strong>10 points</strong> — J, Q, Z</li>
          </ul>
          <p>
            Key differences from Scrabble: B is worth 4 (vs 3), C is 4 (vs 3), H is 3
            (vs 4), M is 4 (vs 3), P is 4 (vs 3), and WWF only has 104 tiles total.
          </p>

          <h3>Highest-Scoring Scrabble Words</h3>
          <p>Some of the highest base-value Scrabble words (without bonus squares):</p>
          <ul>
            <li><strong>OXYPHENBUTAZONE</strong> — 1,778 points (theoretical max with bonuses)</li>
            <li><strong>QUIXOTRY</strong> — 82 points base, 365 with bonuses</li>
            <li><strong>BENZOXYCAMPHOR</strong> — 1,742 points (theoretical max)</li>
            <li><strong>CAZIQUE</strong> — 28 points base</li>
            <li><strong>MUZJIKS</strong> — 29 points base (7 letters, bingo eligible)</li>
            <li><strong>JAZZ</strong> — 29 points (two Z&apos;s + J)</li>
            <li><strong>QUIZZIFY</strong> — 41 points base</li>
            <li><strong>MAXIMIZE</strong> — 28 points base</li>
          </ul>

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
              <strong>Memorize 2-letter words.</strong> The 107 valid 2-letter words
              (AA, AE, AI, OE, QI, ZA, etc.) are essential for parallel plays.
            </li>
            <li>
              <strong>Go for bingos.</strong> 7-letter words earn +50 points. Practice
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
    </ToolPageLayout>
  );
}
