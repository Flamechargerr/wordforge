import type { Metadata } from "next";
import { JumbleSolver } from "@/components/word-tools/jumble-solver";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Jumble Solver — Unjumble Letters for Newspaper Puzzles",
  description:
    "Unjumble 2–12 letters, compare full words and shorter matches, and learn how to use circled letters to solve a final phrase.",
  canonical: "/jumble-solver",
});

const FAQS = [
  {
    q: "What is a jumble puzzle?",
    a: "Jumble is a daily word puzzle that appears in newspapers and online. Each puzzle has 4-5 scrambled words that you must unscramble, plus a final phrase or cartoon caption that uses circled letters from those words. It was created in 1954 and is syndicated in 600+ newspapers.",
  },
  {
    q: "How is the Jumble Solver different from the Word Unscrambler?",
    a: "Both start with the ENABLE list. Jumble opens with examples and length sorting. Use the Word Unscrambler for filters, a second word list or Words With Friends scoring.",
  },
  {
    q: "How do I solve the final jumble phrase?",
    a: "Collect the letters from the circled squares of each solved word. Use the answer spaces to choose a word length. Try one word, cross off its letters and rearrange the remaining tiles for the next word.",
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
      description="Enter 2–12 scrambled letters. Check the longest matches first, then use the clue to choose your answer."
      canonical="/jumble-solver"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Unjumble a phrase one word at a time</h2>
          <p>Try the clue “a frozen dessert” with the letters <strong>ECRIAMCE</strong> and spaces for a three-letter word followed by five letters. There are two Cs and two Es, so keep both pairs in the rack.</p>
          <p>One three-letter option is ICE. Cross off I, C and E and you have A, E, M, C and R left for CREAM. The phrase ICE CREAM fits the clue. For a single word that must use every letter, try the <a href="/anagram-solver/">anagram solver</a>.</p>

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
              <strong>Check the caption.</strong> Read the whole phrase aloud. A pun may sound like a familiar expression even when a word is spelled differently.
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
      <a href="/practice/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline">Play three daily word scrambles with clues →</a>
    </ToolPageLayout>
  );
}
