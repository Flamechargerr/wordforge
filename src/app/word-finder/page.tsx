import type { Metadata } from "next";
import { WordFinder } from "@/components/word-tools/word-finder";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Word Finder — Search Words by Pattern, Prefix, Suffix",
  description:
    "Free word finder tool. Search 370,000+ English words by starting letter, ending suffix, contained letters, and length. Perfect for crossword clues, Scrabble, and word puzzles. No signup.",
  canonical: "/word-finder",
  keywords: [
    "word finder",
    "find words",
    "word search",
    "crossword solver",
    "words starting with",
    "words ending with",
    "word pattern search",
  ],
});

const FAQS = [
  {
    q: "How is the Word Finder different from the Word Unscrambler?",
    a: "The Unscrambler takes a set of letters and finds every word that can be formed from them. The Word Finder searches the dictionary by pattern — you specify a prefix, suffix, contained letters, and/or length, and it returns all matching words. The Word Finder is ideal for crossword clues where you know some letters but don't have a full rack to unscramble.",
  },
  {
    q: "How do I find words that start with a specific letter?",
    a: "Enter your desired starting letters in the \"Starts with\" field and leave the other fields blank. For example, typing \"re\" returns all words starting with \"re\" — like \"real\", \"reason\", \"recall\", \"reduce\", and thousands more.",
  },
  {
    q: "Can I combine multiple filters?",
    a: "Yes. You can combine \"Starts with\", \"Contains\", \"Ends with\", and length range. For example: starts with \"re\", contains \"ar\", ends with \"ing\", length 5-8 returns words like \"rearing\" and \"rehearing\". All filters are applied simultaneously.",
  },
  {
    q: "How many words can the Word Finder return?",
    a: "Up to 1,000 words per search (adjustable in the Results dropdown). For very broad searches like all 3-letter words, this prevents the page from becoming unusable. For targeted searches with multiple filters, you'll typically get 10-100 results.",
  },
  {
    q: "Is the Word Finder good for crossword puzzles?",
    a: "Yes — it's perfect for crosswords. If a clue is \"_A_I_\" (5 letters with A in position 2 and I in position 4), set Contains to \"a\" and \"i\" separately, set length to 5, and the finder returns every matching word. For longer patterns, combine Starts with and Ends with filters.",
  },
];

export default function WordFinderPage() {
  return (
    <ToolPageLayout
      title="Word Finder"
      eyebrow="Pattern Search Tool"
      description="Search 370,000+ English words by starting letter, ending suffix, contained letters, and length. Perfect for crossword clues, vocabulary building, and word puzzles."
      canonical="/word-finder"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Find Words by Pattern — Free Word Search Tool</h2>
          <p>
            WordForge&apos;s Word Finder is a free online tool for searching the
            English dictionary by pattern. Unlike the unscrambler (which takes a rack
            of letters and finds all possible words), the Word Finder lets you specify
            structural constraints — prefix, suffix, contained letters, and length —
            and returns every word that matches. This makes it the ideal tool for
            crossword puzzles, vocabulary building, spelling games, and any situation
            where you know part of a word but not the whole thing.
          </p>
          <p>
            To use the Word Finder, enter your constraints in the filter fields above.
            You can combine any number of filters: for example, set &quot;Starts
            with&quot; to &quot;re&quot;, &quot;Contains&quot; to &quot;ar&quot;,
            &quot;Ends with&quot; to &quot;ing&quot;, and length to 5–8 letters. The
            finder instantly returns every matching word from our 370,000+ word
            dictionary. Results are sorted alphabetically with their Scrabble scores
            shown for reference.
          </p>

          <h3>Using the Word Finder for Crossword Puzzles</h3>
          <p>
            Crossword clues often give you a partial word with some letters filled in
            and blanks for the rest. For example, the clue &quot;_A_I_&quot; (5 letters
            with A in position 2 and I in position 4) could be &quot;BASIN&quot;,
            &quot;RADIO&quot;, &quot;PAPIL&quot;, or dozens of other words. To solve
            this with the Word Finder:
          </p>
          <ul>
            <li>Set &quot;Contains&quot; to &quot;a&quot;</li>
            <li>Set &quot;Contains&quot; to &quot;i&quot; (each filter takes one letter)</li>
            <li>Set length to 5</li>
            <li>Browse the results for words that fit your clue&apos;s meaning</li>
          </ul>
          <p>
            For longer patterns, combine the &quot;Starts with&quot; and &quot;Ends
            with&quot; filters. If you know a 9-letter word starts with &quot;cross&quot;
            and ends with &quot;d&quot;, set those filters and length 9 — you&apos;ll
            get &quot;crossword&quot; and &quot;crossroad&quot;.
          </p>

          <h3>Using the Word Finder for Vocabulary Building</h3>
          <p>
            If you&apos;re learning English or preparing for a vocabulary test, the
            Word Finder is a goldmine. Browse all words ending in &quot;-tion&quot;
            to learn noun forms of verbs. Look at all 7-letter words starting with
            &quot;pre&quot; to expand your prefix vocabulary. Filter by length to focus
            on 4-6 letter words (the most common in everyday speech) or 8+ letter
            words (for academic writing).
          </p>

          <h3>Using the Word Finder for Scrabble Practice</h3>
          <p>
            Serious Scrabble players memorize word lists. Use the Word Finder to
            generate those lists: all 2-letter words (essential for parallel plays),
            all 3-letter words containing Q (for Q-without-U strategy), all 7-letter
            words starting with common bingo stems like &quot;SATINE&quot; or
            &quot;RETAIN&quot;. Copy the list with one click and study it offline.
          </p>

          <h3>Common Suffixes to Explore</h3>
          <ul>
            <li><strong>-ing</strong> — present participles (running, jumping)</li>
            <li><strong>-ed</strong> — past tense (walked, jumped)</li>
            <li><strong>-tion / -sion</strong> — noun forms (creation, vision)</li>
            <li><strong>-ness</strong> — state of being (happiness, darkness)</li>
            <li><strong>-ment</strong> — noun forms (development, achievement)</li>
            <li><strong>-able / -ible</strong> — adjectives (capable, possible)</li>
            <li><strong>-ous</strong> — adjectives (famous, dangerous)</li>
            <li><strong>-ly</strong> — adverbs (quickly, happily)</li>
            <li><strong>-er / -or</strong> — agent nouns (teacher, actor)</li>
            <li><strong>-ify</strong> — causative verbs (simplify, clarify)</li>
          </ul>
        </>
      }
    >
      <WordFinder />
    </ToolPageLayout>
  );
}
