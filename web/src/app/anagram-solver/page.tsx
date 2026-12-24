import type { Metadata } from "next";
import { AnagramSolver } from "@/components/word-tools/anagram-solver";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Anagram Solver — Find Anagrams of Any Word",
  description:
    "Free anagram solver. Type any word and instantly find every perfect anagram. Ideal for crossword clues, word games, cryptic puzzles, and wordplay. 172,823 word dictionary. No signup.",
  canonical: "/anagram-solver",
});

const FAQS = [
  {
    q: "What is an anagram?",
    a: "An anagram is a word formed by rearranging all the letters of another word, using each letter exactly once. For example, \"listen\" and \"silent\" are anagrams because they both use L, I, S, T, E, N. Anagrams are popular in word games, crossword puzzles, and cryptic clues.",
  },
  {
    q: "What's the difference between an anagram and an unscrambled word?",
    a: "An anagram uses ALL the letters of the input exactly once. An unscrambled word (or sub-anagram) uses a SUBSET of the input letters. From \"listen\", the anagrams are ENLIST, INLETS, SILENT, SLINTE, TINSEL — only words that use all 6 letters. The unscrambler also returns shorter words like LIST, IN, TEN, which are sub-anagrams.",
  },
  {
    q: "Can the anagram solver handle multi-word inputs?",
    a: "Yes. Type \"debit card\" (with a space) and the solver treats it as DEBITCARD, finding anagrams like \"bad credit\". Spaces and non-alphabetic characters are stripped automatically. This is useful for anagram puzzles where the input is a phrase.",
  },
  {
    q: "What are some famous anagrams?",
    a: "Classic examples: \"listen\" → \"silent\", \"astronomer\" → \"moon starer\", \"dormitory\" → \"dirty room\", \"the eyes\" → \"they see\", \"election results\" → \"lies — let's recount\", \"slot machines\" → \"cash lost in me\", \"Snooze Alarms\" → \"Alas! No More Zs\".",
  },
  {
    q: "Why doesn't my word have any anagrams?",
    a: "Most English words don't have perfect anagrams. A word like \"happy\" has no perfect anagram in our dictionary. The more letters a word has, the less likely it has an anagram (because the letter combination becomes more unique). Try the Word Unscrambler instead — it finds sub-anagrams (shorter words from the same letters).",
  },
];

export default function AnagramSolverPage() {
  return (
    <ToolPageLayout
      title="Anagram Solver"
      eyebrow="Perfect Anagram Finder"
      description="Type any word and instantly find every perfect anagram — words that use exactly the same letters. Ideal for crossword clues, word games, and cryptic puzzles."
      canonical="/anagram-solver"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Free Anagram Solver — Find Anagrams of Any Word</h2>
          <p>
            WordForge&apos;s Anagram Solver is a free online tool that finds every
            perfect anagram of a word or phrase. An anagram is a word formed by
            rearranging all the letters of another word, using each letter exactly
            once — so &quot;listen&quot; and &quot;silent&quot; are anagrams because
            they both use L, I, S, T, E, N. This tool is perfect for crossword clues,
            word games, cryptic puzzles, and anyone who loves wordplay.
          </p>
          <p>
            To use the Anagram Solver, simply type a word into the search bar above.
            The solver instantly returns every perfect anagram from our 172,823 word
            dictionary. For multi-word inputs like &quot;debit card&quot;, the solver
            treats it as &quot;DEBITCARD&quot; and finds anagrams like &quot;bad
            credit&quot;. Each result shows the word and its Scrabble tile score.
          </p>

          <h3>How the Anagram Solver Works</h3>
          <p>
            Every word in our dictionary is pre-indexed by its sorted-letter
            signature. For example, &quot;listen&quot;, &quot;silent&quot;,
            &quot;enlist&quot;, and &quot;tinsel&quot; all share the signature
            &quot;eilnst&quot; (the letters E, I, L, N, S, T sorted alphabetically).
            When you type a word, we compute its signature and instantly return all
            other words with the same signature. This lookup is O(1) — essentially
            instant, regardless of dictionary size.
          </p>

          <h3>Famous Anagrams to Try</h3>
          <p>Here are some classic anagrams you can test in the solver:</p>
          <ul>
            <li><strong>listen</strong> → silent, enlist, inlets, tinsel, slinte</li>
            <li><strong>astronomer</strong> → moon starer</li>
            <li><strong>dormitory</strong> → dirty room</li>
            <li><strong>the eyes</strong> → they see</li>
            <li><strong>debit card</strong> → bad credit</li>
            <li><strong>slot machines</strong> → cash lost in me</li>
            <li><strong>election results</strong> → lies — let&apos;s recount</li>
            <li><strong>Clint Eastwood</strong> → old west action</li>
            <li><strong>William Shakespeare</strong> → I am a weakish speller</li>
          </ul>

          <h3>Using Anagrams in Word Games</h3>
          <p>
            Anagram solving is a core skill in many word games:
          </p>
          <ul>
            <li>
              <strong>Scrabble and Words With Friends</strong>: The ability to spot
              anagrams of your rack helps you find bingos (using all 7 tiles for a
              50-point bonus).
            </li>
            <li>
              <strong>Cryptic crosswords</strong>: Many cryptic clues contain
              anagram indicators like &quot;scrambled&quot;, &quot;mixed&quot;,
              &quot;broken&quot;, or &quot;odd&quot;. The letters to be anagrammed
              are usually given directly in the clue.
            </li>
            <li>
              <strong>Jumble puzzles</strong>: Newspaper jumble puzzles require you
              to unscramble 4-5 anagrams, then use the circled letters to solve a
              final phrase.
            </li>
            <li>
              <strong>Bananagrams, Anagrams (the card game)</strong>: Speed at
              spotting anagrams directly translates to winning.
            </li>
          </ul>

          <h3>Anagram vs. Unscramble — When to Use Which</h3>
          <p>
            The Anagram Solver finds only <strong>perfect anagrams</strong> — words
            using ALL the same letters as your input. The{" "}
            <a href="/unscramble" className="text-primary hover:underline">
              Word Unscrambler
            </a>{" "}
            finds <strong>sub-anagrams</strong> — any word that can be formed from a
            SUBSET of your letters. From &quot;listen&quot;:
          </p>
          <ul>
            <li>Anagrams (all 6 letters): silent, enlist, inlets, tinsel, slinte</li>
            <li>Sub-anagrams (fewer letters): list, line, lint, ties, nest, tens, sent, tin, tie, net, lie, lit, sin, sit, its, ten, etc.</li>
          </ul>
          <p>
            For Scrabble and Words With Friends, use the Unscrambler (more results).
            For crossword clues and anagram puzzles, use the Anagram Solver (stricter
            matches).
          </p>
        </>
      }
    >
      <AnagramSolver />
      <a href="/practice/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline">Play three daily word scrambles with clues →</a>
    </ToolPageLayout>
  );
}
