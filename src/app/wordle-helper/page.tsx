import type { Metadata } from "next";
import { WordleHelper } from "@/components/word-tools/wordle-helper";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Wordle Helper — Solve Wordle Faster with Live Hints",
  description:
    "Free Wordle helper. Enter your guesses with green/yellow/gray colors and instantly see every possible 5-letter word that fits. Ranked best next guesses for maximum elimination. No signup.",
  canonical: "/wordle-helper",
  keywords: [
    "wordle helper",
    "wordle solver",
    "wordle hints",
    "wordle finder",
    "wordle answer",
    "5 letter words",
    "wordle cheat",
  ],
});

const FAQS = [
  {
    q: "How does the Wordle Helper work?",
    a: "Enter your Wordle guess into the 5 letter boxes, then click each letter to cycle its color: Gray (not in the word), Yellow (in the word but wrong position), Green (correct position). WordForge instantly filters all 5-letter English words to show only those matching your constraints. The \"Best Next Guesses\" section ranks words by how many letters they would eliminate.",
  },
  {
    q: "What are the best Wordle starting words?",
    a: "The best starting words maximize letter elimination by including common letters (E, A, R, I, O, T, N, S, L) without repeating letters. Popular data-backed choices include CRANE, SLATE, ADIEU, RAISE, TRACE, AUDIO, and STARE. CRANE is often cited as optimal because it covers the 5 most common letters.",
  },
  {
    q: "How does the Best Next Guess ranking work?",
    a: "After each guess, WordForge computes letter frequency across all remaining candidate words. The \"best\" next guess is the word that, if used, would eliminate the most candidates — even if it's not the answer. This is based on information theory: each guess should maximize entropy (uncertainty reduction).",
  },
  {
    q: "Can I use the Wordle Helper to cheat?",
    a: "Technically yes, but we don't recommend it for the daily Wordle — it ruins the fun. The Helper is most useful for: (1) learning optimal strategy, (2) solving Wordle variants like Quordle or Octordle, (3) getting unstuck after a bad start, and (4) analyzing your game after the fact to see what you missed.",
  },
  {
    q: "Why are there so many possible answers?",
    a: "English has roughly 12,000 5-letter words. After your first guess with 2-3 greens or yellows, the candidate list typically drops to 50-500. After your second guess, it's usually 5-20. The Helper shows all candidates so you can pick the most likely one based on common English usage patterns.",
  },
];

export default function WordleHelperPage() {
  return (
    <ToolPageLayout
      title="Wordle Helper"
      eyebrow="5-Letter Word Solver"
      description="Enter your Wordle guesses with their colors and instantly see every possible 5-letter answer. Includes ranked best-next-guess suggestions for maximum elimination."
      canonical="/wordle-helper"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Free Wordle Helper — Solve Wordle in Fewer Guesses</h2>
          <p>
            WordForge&apos;s Wordle Helper is a free online tool that helps you solve
            Wordle puzzles faster. Enter your guesses, mark each letter with its
            color feedback (green, yellow, or gray), and the helper instantly filters
            all 5-letter English words down to only those that still match. It also
            suggests the best next guesses — words that would eliminate the most
            remaining candidates based on letter frequency analysis.
          </p>
          <p>
            Whether you&apos;re stuck on Wordle #1247, playing Wordle Unlimited, or
            tackling variants like Quordle and Octordle, this tool helps you make
            smarter guesses and solve in fewer tries. The average player solves Wordle
            in 4 guesses; with the helper, you can consistently solve in 3.
          </p>

          <h3>How to Use the Wordle Helper</h3>
          <ol>
            <li>
              <strong>Enter your guess.</strong> Type the 5 letters of your Wordle
              guess into the 5 input boxes. (You can also use the example guesses
              provided.)
            </li>
            <li>
              <strong>Mark the colors.</strong> Click each colored tile above the
              inputs to cycle through: Gray (letter not in word), Green (correct
              letter, correct position), Yellow (correct letter, wrong position).
            </li>
            <li>
              <strong>Browse candidates.</strong> The Possible Answers section shows
              every 5-letter word that still matches your constraints.
            </li>
            <li>
              <strong>Check best next guesses.</strong> The Best Next Guesses section
              ranks words by elimination power — try one of these for your next guess.
            </li>
            <li>
              <strong>Add more guesses.</strong> After each Wordle guess, click
              &quot;Add another guess&quot; and repeat. The candidate list narrows
              quickly.
            </li>
          </ol>

          <h3>The Math Behind Wordle Strategy</h3>
          <p>
            Wordle has 12,972 possible 5-letter words (per the official word list), of
            which 2,309 are valid answers. Each guess provides information through
            color feedback:
          </p>
          <ul>
            <li><strong>Green</strong> — confirms a letter and its position (most information)</li>
            <li><strong>Yellow</strong> — confirms a letter is in the word but not at that position</li>
            <li><strong>Gray</strong> — eliminates a letter entirely</li>
          </ul>
          <p>
            Information-theoretically, the best starting word is the one that, on
            average across all possible answers, splits the candidate set most evenly.
            Words like CRANE, SLATE, and ADIEU are popular because they contain the
            most common English letters (E, A, R, I, O, T, N, S, L) without repeats.
          </p>

          <h3>Best Wordle Starting Words (Ranked)</h3>
          <p>Based on letter frequency in the Wordle answer list:</p>
          <ol>
            <li><strong>CRANE</strong> — covers C, R, A, N, E (all common)</li>
            <li><strong>SLATE</strong> — covers S, L, A, T, E</li>
            <li><strong>ADIEU</strong> — covers 4 vowels (A, I, E, U)</li>
            <li><strong>RAISE</strong> — covers R, A, I, S, E</li>
            <li><strong>TRACE</strong> — covers T, R, A, C, E</li>
            <li><strong>AUDIO</strong> — covers all 5 vowels including the rare U and O</li>
            <li><strong>STARE</strong> — covers S, T, A, R, E</li>
            <li><strong>IRATE</strong> — covers I, R, A, T, E</li>
          </ol>
          <p>
            Avoid starting with words that repeat letters (like &quot;EERIE&quot; or
            &quot;SILLS&quot;) — they waste information. Also avoid rare letters (Q, Z,
            J, X) in your first guess.
          </p>

          <h3>Hard Mode Strategy</h3>
          <p>
            In Wordle Hard Mode, you must use any revealed greens and yellows in
            subsequent guesses. This makes the helper even more valuable — you need
            to find words that fit specific letter positions while still eliminating
            candidates. Use the Word Finder tool in combination: set the position
            constraints (greens) and required letters (yellows) to brainstorm valid
            hard-mode guesses.
          </p>
        </>
      }
    >
      <WordleHelper />
    </ToolPageLayout>
  );
}
