import type { Metadata } from "next";
import { JumbleSolver } from "@/components/word-tools/jumble-solver";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Jumble Solver — Unjumble Letters for Newspaper Puzzles",
  description:
    "Free jumble solver for newspaper and online jumble puzzles. Type the scrambled letters and instantly find every valid word. Includes daily jumble examples and strategy tips. No signup.",
  canonical: "/jumble-solver",
  keywords: [
    "jumble solver",
    "jumble answers",
    "unjumble letters",
    "jumble puzzle solver",
    "daily jumble",
    "jumble cheat",
    "word jumble solver",
  ],
});

const FAQS = [
  {
    q: "What is a jumble puzzle?",
    a: "Jumble is a daily word puzzle that appears in newspapers and online. Each puzzle has 4-5 scrambled words that you must unscramble, plus a final phrase or cartoon caption that uses circled letters from those words. It was created in 1954 and is syndicated in 600+ newspapers.",
  },
  {
    q: "How is the Jumble Solver different from the Word Unscrambler?",
    a: "Functionally, they're the same tool. The Jumble Solver is pre-configured for typical jumble puzzle inputs (4-7 letters, uppercase display, sorted by length). Both use the same sorted-key algorithm against the same 370,000+ word dictionary. Use whichever you prefer.",
  },
  {
    q: "How do I solve the final jumble phrase?",
    a: "After unscrambling the 4-5 base words, look at the circled letters (usually 1-2 per word). Combine those circled letters and try to form the final phrase — typically 6-10 letters. Use the Word Finder tool: set the length to the target phrase length and Contains to the circled letters.",
  },
  {
    q: "Why are my jumbled letters returning so many results?",
    a: "Most jumble words are 4-7 letters. A 5-letter jumble typically has 30-80 valid sub-anagrams. Look at the top of the results (sorted by length) — the longest words are usually the intended answer. Also consider the puzzle's theme: if the cartoon shows a baseball scene, look for baseball-related words.",
  },
  {
    q: "Can the Jumble Solver help with Word Jumble Champion and Jumble Crosswords?",
    a: "Yes. The solver works for any word jumble variant — daily newspaper Jumble, Jumble Crosswords (also called Jumble Word Roundup), Word Jumble Champion, and online jumble games. Just type the scrambled letters and browse the results.",
  },
];

export default function JumbleSolverPage() {
  return (
    <ToolPageLayout
      title="Jumble Solver"
      eyebrow="Newspaper Puzzle Solver"
      description="Type the scrambled letters from your daily jumble puzzle and instantly find every valid word. Solves newspaper jumbles, online jumble games, and jumble crosswords."
      canonical="/jumble-solver"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Free Jumble Solver — Unjumble Letters for Daily Puzzles</h2>
          <p>
            WordForge&apos;s Jumble Solver is a free online tool for solving newspaper
            jumble puzzles and other word jumble games. Type the scrambled letters from
            today&apos;s puzzle into the search bar above, and the solver instantly
            returns every valid English word that can be formed from those letters —
            sorted by length so the intended answer is usually at the top.
          </p>
          <p>
            The Jumble has been a daily newspaper staple since 1954, syndicated in over
            600 newspapers worldwide. Each puzzle contains 4-5 scrambled words plus a
            final cartoon caption that uses circled letters from those words. This
            solver handles the first part — unscrambling the individual words. For the
            final phrase, combine the circled letters and use our{" "}
            <a href="/word-finder" className="text-primary hover:underline">Word Finder</a>{" "}
            to brainstorm possible answers.
          </p>

          <h3>How to Solve a Jumble Puzzle</h3>
          <ol>
            <li>
              <strong>Unscramble each word.</strong> Type the scrambled letters into
              the Jumble Solver. Look at the top results (sorted by length) — the
              longest word that matches the puzzle&apos;s theme is usually the answer.
            </li>
            <li>
              <strong>Note the circled letters.</strong> Each solved word has 1-2
              letters circled in the original scrambled version. Write these down.
            </li>
            <li>
              <strong>Combine circled letters.</strong> You&apos;ll have 6-12 letters
              total. Rearrange them to form the final phrase that matches the cartoon
              caption.
            </li>
            <li>
              <strong>Use the Word Finder if stuck.</strong> If you can&apos;t spot the
              final phrase, use the{" "}
              <a href="/word-finder" className="text-primary hover:underline">Word Finder</a>{" "}
              with Contains set to your circled letters and length matching the
              expected phrase length.
            </li>
          </ol>

          <h3>Jumble Solving Strategy</h3>
          <ul>
            <li>
              <strong>Look for common prefixes and suffixes.</strong> Jumble words
              often start with RE-, UN-, IN-, or end with -ING, -ED, -TION. Spot these
              first to anchor the word.
            </li>
            <li>
              <strong>Identify vowels.</strong> English words need vowels. Count the
              vowels in your jumble — a 5-letter word with 3 vowels is likely a
              simple word like &quot;audio&quot; or &quot;house&quot;.
            </li>
            <li>
              <strong>Watch for double letters.</strong> If your jumble has two of the
              same letter (e.g., two S&apos;s), the answer probably uses both — look
              for words like &quot;class&quot;, &quot;pass&quot;, &quot;less&quot;.
            </li>
            <li>
              <strong>Consider the theme.</strong> The cartoon gives context. A
              baseball-themed cartoon probably has baseball words in the answer.
            </li>
            <li>
              <strong>Try the longest words first.</strong> The solver sorts by length
              by default. The intended answer is usually the longest valid word, or
              the longest word that fits the theme.
            </li>
          </ul>

          <h3>Variations of Jumble Puzzles</h3>
          <p>The Jumble Solver works for all jumble variants:</p>
          <ul>
            <li>
              <strong>Daily Newspaper Jumble</strong> — 4-5 scrambled words + cartoon
              caption. The original, syndicated since 1954.
            </li>
            <li>
              <strong>Jumble Crosswords (Word Roundup)</strong> — A crossword-style
              grid where clues are jumbled words instead of definitions.
            </li>
            <li>
              <strong>Jumble Word Search</strong> — Find the unscrambled words hidden
              in a letter grid.
            </li>
            <li>
              <strong>Word Jumble Champion</strong> — An online variant with
              competitive scoring.
            </li>
            <li>
              <strong>Texas Jumble / Hollywood Jumble</strong> — Themed variants with
              regional or entertainment-themed words.
            </li>
          </ul>
        </>
      }
    >
      <JumbleSolver />
    </ToolPageLayout>
  );
}
