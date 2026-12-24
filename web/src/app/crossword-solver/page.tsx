import type { Metadata } from "next";
import { CrosswordSolver } from "@/components/word-tools/crossword-solver";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Crossword Solver — Find Words from Letter Patterns",
  description:
    "Find crossword answers by letter position. Enter one underscore for each unknown square and compare up to 300 matches from the ENABLE list.",
  canonical: "/crossword-solver",
});

const FAQS = [
  {
    q: "How does the crossword solver work?",
    a: "Enter your pattern using letters for known positions and underscores (_) for unknown letters. For example, \"c___s\" finds all 5-letter words starting with C and ending with S. The solver shows up to 300 matches from the 172,823-entry ENABLE list.",
  },
  {
    q: "What do I type for blank squares in a crossword?",
    a: "Use the underscore character (_) for each blank square. For example, if your crossword clue is 5 letters with A in position 2 and I in position 4, type \"_a_i_\". The solver returns all 5-letter words matching that pattern.",
  },
  {
    q: "Can I solve crossword clues where I know some letters but not their positions?",
    a: "Use Word Finder if you know a sequence such as ING but are unsure where it belongs. For separate letters, use crossing clues to place them first. Contains treats ING as three adjacent letters.",
  },
  {
    q: "How many crossword answers can the solver return?",
    a: "Up to 300 words per search. For most crossword patterns (3-5 known letters), you'll get 5-50 results — small enough to scan visually for the answer that fits your clue's meaning.",
  },
  {
    q: "Does the crossword solver work for cryptic crosswords?",
    a: "Yes. Cryptic crosswords often have anagram clues and letter-pattern clues. For anagram clues, use our Anagram Solver. For pattern clues (e.g., \"_A_I_\" for a 5-letter word), use this Crossword Solver.",
  },
];

export default function CrosswordSolverPage() {
  return (
    <ToolPageLayout
      title="Crossword Solver"
      eyebrow="Pattern Matching Tool"
      description="Enter your crossword pattern — letters for known positions, underscores (_) for blanks. See up to 300 matching words."
      canonical="/crossword-solver"
      faqs={FAQS}
      seoContent={
        <>
          <h2>How one crossing changes a five-letter answer</h2>
          <p>Suppose the clue is “a small house” and your crossings give <code>_A_I_</code>. BASIN, RADIO and CABIN all fit the letters. A C at the start narrows the pattern to <code>CA_I_</code>. CABIN fits the clue too.</p>
          <p>Each underscore stands for one square. If nothing fits, check the answer length and replace the least certain crossing with an underscore. The list covers English game words and may omit names and phrases.</p>

          <h3>How to Use the Crossword Solver</h3>
          <ol>
            <li>
              <strong>Count the letters</strong> in your crossword answer. If it&apos;s 5
              letters, your pattern will have 5 characters.
            </li>
            <li>
              <strong>Fill in known letters</strong> at their correct positions. If the clue
              shows C as the first letter, start your pattern with C.
            </li>
            <li>
              <strong>Use underscores for blanks.</strong> Each underscore represents one
              unknown letter. For example, <code className="bg-muted px-1.5 py-0.5 rounded">s_a_e</code>{" "}
              represents a 5-letter word with S, A, E at positions 1, 3, 5.
            </li>
            <li>
              <strong>Browse the results.</strong> The solver shows up to 300 matches sorted
              alphabetically with Scrabble scores. Look for the word that fits your
              clue&apos;s meaning.
            </li>
            <li>
              <strong>Click to copy.</strong> Click any word tile to copy it to your clipboard
              for pasting into your crossword.
            </li>
          </ol>

          <h3>Crossword Solving Strategy</h3>
          <p>
            Crosswords are easier when you use the solver strategically:
          </p>
          <ul>
            <li>
              <strong>Fill in the easy clues first.</strong> Start with the clues you know,
              then use the resulting letters as patterns for harder clues.
            </li>
            <li>
              <strong>Watch for plurals.</strong> If the clue ends with &quot;S&quot; (e.g.,
              &quot;Apple varieties&quot;), your answer likely ends in S. Use that in your pattern.
            </li>
            <li>
              <strong>Check the clue tense.</strong> Past-tense clues (&quot;Walked&quot;)
              usually have answers ending in -ED. Present-participle clues (&quot;Walking&quot;)
              usually end in -ING.
            </li>
            <li>
              <strong>Use crossings.</strong> The most powerful technique: solve intersecting
              clues to reveal letters for the clue you&apos;re stuck on. Each crossing letter
              narrows the possibilities exponentially.
            </li>
            <li>
              <strong>Consider the theme.</strong> Many crosswords have themes (e.g., movie
              titles, food, geography). If the theme is music, a five-letter answer matching <code>P_A__</code> could be PIANO.
            </li>
          </ul>

          <h3>Types of Crosswords This Solver Handles</h3>
          <ul>
            <li>
              <strong>American-style crosswords</strong> — Standard grid with black squares,
              straightforward clues. Use the pattern solver directly.
            </li>
            <li>
              <strong>British cryptic crosswords</strong> — Clues contain both a definition
              and wordplay. For the letter-pattern part of a cryptic clue, use this solver.
              For anagram clues, use our{" "}
              <a href="/anagram-solver" className="text-primary hover:underline">Anagram Solver</a>.
            </li>
            <li>
              <strong>Codeword puzzles</strong> — Each letter is assigned a number; you
              decode the grid. Once you know a few letters, use this solver to fill in the
              rest.
            </li>
            <li>
              <strong>Fill-in crosswords</strong> — No clues, just a word list to fit into
              the grid. Use this solver to find words of the right length and pattern.
            </li>
          </ul>

          <h3>When the Solver Returns Too Many Results</h3>
          <p>
            If your pattern is too short or has too few known letters (e.g.,{" "}
            <code className="bg-muted px-1.5 py-0.5 rounded">__a__</code>), you might get 100+
            results. To narrow down:
          </p>
          <ul>
            <li>Add more known letters from crossing words</li>
            <li>Use the clue&apos;s meaning to scan the list manually</li>
            <li>Switch to our{" "}
              <a href="/word-finder" className="text-primary hover:underline">Word Finder</a>{" "}
              to add additional constraints (contains, starts with, ends with)
            </li>
          </ul>
        </>
      }
    >
      <CrosswordSolver />
      <a className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline" href="/tools/missing-letter-finder/">Fill missing letters with spare tiles →</a>
    </ToolPageLayout>
  );
}
