import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";

export const metadata: Metadata = {
  title: "The 10 Highest-Scoring Scrabble Words You Should Know",
  description:
    "From OXYPHENBUTAZONE (1,778 points) to MUZJIKS (29 points), discover the highest-scoring Scrabble words ever played. Learn when to use them and how to set up bonus-square plays.",
  alternates: { canonical: "/blog/highest-scoring-scrabble-words" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "The 10 Highest-Scoring Scrabble Words You Should Know",
    description:
      "Discover the highest-scoring Scrabble words ever played and learn how to use them.",
    url: "https://wordforge.in/blog/highest-scoring-scrabble-words",
    type: "article",
    publishedTime: "2026-06-10",
  },
};

export default function HighestScoringPost() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav className="text-xs text-muted-foreground mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-foreground">Blog</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Highest-Scoring Scrabble Words</span>
          </nav>

          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full px-2 py-0.5">Scrabble</span>
              <span className="text-xs text-muted-foreground">6 min read</span>
              <time className="text-xs text-muted-foreground" dateTime="2026-06-10">June 10, 2026</time>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              The 10 Highest-Scoring Scrabble Words You Should Know
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              From OXYPHENBUTAZONE (1,778 points) to MUZJIKS (29 points), these are
              the words that win games. Memorize them and dominate your next match.
            </p>
          </header>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <h2>The Holy Grail of Scrabble: 1,778 Points</h2>
            <p>
              The highest single-turn score ever recorded in Scrabble is{" "}
              <strong>1,778 points</strong>, achieved by Karl Khoshnaw in 1982 for
              the word <strong>OXYPHENBUTAZONE</strong>. This 15-letter word — a
              non-steroidal anti-inflammatory drug — was played across three Triple
              Word Score squares, with high-value letters landing on Double Letter
              and Triple Letter bonuses. The math: base score of 72 points × 27 (three
              triple-word multipliers) = 1,944, minus some adjustment for tile
              placement = 1,778.
            </p>
            <p>
              You will probably never play OXYPHENBUTAZONE in a real game. But the
              words below are realistic targets — high-value plays that any serious
              Scrabble player should know and recognize.
            </p>

            <h2>1. OXYPHENBUTAZONE — 1,778 Points (Theoretical Max)</h2>
            <p>
              <strong>Base score: 72 points</strong>. With three Triple Word bonuses
              and strategic Double Letter placements, this becomes the legendary 1,778.
              The word itself is a pharmaceutical term for an anti-inflammatory drug.
              You&apos;ll never play it — but it&apos;s the benchmark.
            </p>

            <h2>2. BENZOXYCAMPHOR — 1,742 Points (Theoretical Max)</h2>
            <p>
              <strong>Base score: 49 points</strong>. Another theoretical maximum,
              this 15-letter chemistry term can theoretically score 1,742 points with
              optimal bonus square placement. Realistically unplayable, but a great
              aspirational word.
            </p>

            <h2>3. QUIXOTRY — 365 Points</h2>
            <p>
              <strong>Base score: 82 points</strong>. Played by Michael Cresta in
              2007, this 8-letter word (meaning &quot;quixotic behavior or
              ideas&quot;) scored 365 points in a real tournament game. Cresta used
              the Q (10 pts) and X (8 pts) on bonus squares to maximize the score.
              This is the highest single-turn score ever recorded in a sanctioned
              Scrabble tournament.
            </p>

            <h2>4. MUZJIKS — 29 Points Base (79 with Bingo)</h2>
            <p>
              <strong>Base score: 29 points</strong> (M=3, U=1, Z=10, J=8, I=1, K=5, S=1).
              With the 50-point bingo bonus, that&apos;s 79 points. MUZJIKS is a
              Russian-derived word meaning &quot;Russian peasants&quot; — it&apos;s
              one of the highest-scoring 7-letter bingos you can play. The combination
              of Z, J, and K in one word is rare and powerful.
            </p>

            <h2>5. CAZIQUE — 28 Points Base (78 with Bingo)</h2>
            <p>
              <strong>Base score: 28 points</strong> (C=3, A=1, Z=10, I=1, Q=10, U=1, E=1).
              With bingo bonus: 78 points. A cazique is a West Indian bird or a
              native chief. The Q and Z in the same word make it a Scrabble
              player&apos;s dream.
            </p>

            <h2>6. JAZZ — 29 Points</h2>
            <p>
              <strong>Base score: 29 points</strong> (J=8, A=1, Z=10, Z=10). Just
              4 letters, but worth 29 base points — that&apos;s more than most 7-letter
              words. The two Z&apos;s and one J are the secret. If you can land any of
              these on Triple Letter squares, the score multiplies fast.
            </p>

            <h2>7. QUIZZIFY — 41 Points</h2>
            <p>
              <strong>Base score: 41 points</strong> (Q=10, U=1, I=1, Z=10, Z=10, I=1, F=4, Y=4).
              With two Z&apos;s and a Q, this 8-letter word is a points monster. Hard
              to play (you need both blank tiles or two Z&apos;s), but when you do, the
              payoff is huge.
            </p>

            <h2>8. MAXIMIZE — 28 Points Base (78 with Bingo)</h2>
            <p>
              <strong>Base score: 28 points</strong> (M=3, A=1, X=8, I=1, M=3, I=1, Z=10, E=1).
              With bingo: 78 points. The X and Z combo makes this a strong bingo
              candidate. As a bonus, MAXIMIZE is a common English word, so you&apos;ll
              recognize it instantly when your rack allows it.
            </p>

            <h2>9. KAYAKED — 22 Points Base (72 with Bingo)</h2>
            <p>
              <strong>Base score: 22 points</strong> (K=5, A=1, Y=4, A=1, K=5, E=1, D=2).
              With bingo: 72 points. Two K&apos;s in one 7-letter word is unusual —
              KAYAKED is one of the few ways to use both K tiles efficiently.
            </p>

            <h2>10. ZENANA — 15 Points Base (65 with Bingo)</h2>
            <p>
              <strong>Base score: 15 points</strong> (Z=10, E=1, N=1, A=1, N=1, A=1).
              With bingo: 65 points. A Persian-derived word meaning the women&apos;s
              quarters in a house. With the Z alone giving you 10 points, even without
              the bingo, this is a solid play.
            </p>

            <h2>How to Set Up High-Scoring Plays</h2>
            <p>
              Knowing the words isn&apos;t enough — you need to set them up. Here are
              the techniques top Scrabble players use:
            </p>
            <ul>
              <li>
                <strong>Save high-value letters for bonus squares.</strong> Don&apos;t
                waste a Q on a regular square. Wait for a Triple Letter or Double Word
                square.
              </li>
              <li>
                <strong>Use parallel plays.</strong> Play a word parallel to an
                existing word to score both the new word and the 2-letter cross-words
                you create.
              </li>
              <li>
                <strong>Set up bingos.</strong> If you have 6 of the 7 letters needed
                for a bingo, hold them and play a low-value word while waiting for the
                7th tile.
              </li>
              <li>
                <strong>Don&apos;t hoard blanks.</strong> A blank is worth 0 points
                but enables bingos. Use it when it unlocks a 7-letter word.
              </li>
              <li>
                <strong>Track your opponent&apos;s tiles.</strong> If you know which
                high-value letters are still in the bag, you can plan your endgame
                accordingly.
              </li>
            </ul>

            <h2>Practice with the Word Unscrambler</h2>
            <p>
              The best way to learn these words is to practice spotting them. Use our{" "}
              <Link href="/unscramble" className="text-primary hover:underline">Word Unscrambler</Link>{" "}
              with example racks like &quot;MUZJKIS&quot; or &quot;CAZIQUE&quot; and
              see how many high-value words you can identify before checking the
              results. With practice, you&apos;ll start recognizing these patterns
              instantly in real games.
            </p>
            <p>
              Also check out our{" "}
              <Link href="/scrabble-score" className="text-primary hover:underline">Scrabble Score Checker</Link>{" "}
              to verify scores for any word, and our{" "}
              <Link href="/blog/two-letter-scrabble-words" className="text-primary hover:underline">Two-Letter Scrabble Words</Link>{" "}
              guide for the essential short-word list.
            </p>
          </div>

          <AdSlot slot="blog-mid-content" format="horizontal" />

          <footer className="mt-10 pt-6 border-t border-border">
            <h2 className="text-xl font-bold mb-4">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="/blog/two-letter-scrabble-words" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">Two-Letter Scrabble Words: The Complete List</div>
                <div className="text-xs text-muted-foreground mt-1">5 min read</div>
              </Link>
              <Link href="/blog/how-to-unscramble-words" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">How to Unscramble Words: A Strategy Guide</div>
                <div className="text-xs text-muted-foreground mt-1">8 min read</div>
              </Link>
              <Link href="/blog/scrabble-strategy-guide" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">The Complete Scrabble Strategy Guide</div>
                <div className="text-xs text-muted-foreground mt-1">12 min read</div>
              </Link>
              <Link href="/blog/wordle-strategy" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">Wordle Strategy: The Best Starting Words</div>
                <div className="text-xs text-muted-foreground mt-1">7 min read</div>
              </Link>
            </div>
          </footer>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
