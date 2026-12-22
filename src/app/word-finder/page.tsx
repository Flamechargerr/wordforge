import type { Metadata } from "next";
import { WordFinder } from "@/components/word-tools/word-finder";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Prefix and Suffix Finder – Search Words by Length",
  description:
    "Find words that start with a prefix, end with a suffix or contain a letter sequence. Combine filters and choose a word length to narrow your list.",
  canonical: "/word-finder",
});

const FAQS = [
  {
    q: "How is the Word Finder different from the Word Unscrambler?",
    a: "The Unscrambler takes a set of letters and finds every word that can be formed from them. The Word Finder searches the dictionary by pattern — you specify a prefix, suffix, contained letters, and/or length, and it lists matches up to your selected limit. The Word Finder is ideal for crossword clues where you know some letters but don't have a full rack to unscramble.",
  },
  {
    q: "How do I find words that start with a specific letter?",
    a: "Enter your desired starting letters in the \"Starts with\" field and leave the other fields blank. For example, typing \"re\" finds words starting with \"re\" — like \"real\", \"reason\", \"recall\", \"reduce\", and thousands more.",
  },
  {
    q: "Can I combine multiple filters?",
    a: "Yes. You can combine \"Starts with\", \"Contains\", \"Ends with\", and length range. For example: starts with \"re\", contains \"ar\", ends with \"ing\", length 5-9 returns words like \"rearing\" and \"rehearing\". All filters are applied simultaneously.",
  },
  {
    q: "How many words can the Word Finder return?",
    a: "Up to 1,000 words per search (adjustable in the Results dropdown). For very broad searches like all 3-letter words, this prevents the page from becoming unusable. For targeted searches with multiple filters, you'll typically get 10-100 results.",
  },
  {
    q: "Is the Word Finder good for crossword puzzles?",
    a: "For fixed positions, use the Crossword Solver with _A_I_. Here, Contains searches for consecutive letters, so AI matches TRAIN but misses RADIO.",
  },
];

export default function WordFinderPage() {
  return (
    <ToolPageLayout
      title="Prefix and Suffix Word Finder"
      eyebrow="Pattern Search Tool"
      description="Search 172,823 English words by starting letter, ending suffix, contained letters, and length. Perfect for crossword clues, vocabulary building, and word puzzles."
      canonical="/word-finder"
      faqs={FAQS}
      seoContent={
        <>
          <h2>How to combine a prefix, suffix and length</h2>
          <p>Try <strong>RE</strong> in Starts with and <strong>ING</strong> in Ends with. Set both length fields to seven. READING and REARING both fit. Add <strong>AD</strong> under Contains to keep READING and rule out REARING.</p>
          <p>For a broader search, clear the length restriction but keep the prefix and suffix. Results appear alphabetically. If you hit the result limit, narrow the search or raise the limit to see more matches.</p>
          <p>Compare <a href="/words-ending-with/ing/">words ending in ING</a> with <a href="/words-ending-with/ness/">words ending in NESS</a>. These filters match spelling. For example, SING ends in ING even though removing those letters leaves no base verb. For practice with meaning, print the <a href="/worksheets/#affixes">affix worksheet</a>.</p>
          <h3>When the crossword gives you exact positions</h3>
          <p>Use the <a href="/crossword-solver/">Crossword Solver</a> for <code>_A_I_</code>. The clue “wash bowl” points to BASIN. “Broadcast receiver” points to RADIO. Both have A second and I fourth.</p>
          <p>Contains searches for adjacent letters. Entering AI would find TRAIN and miss both BASIN and RADIO. Each underscore in a crossword pattern holds exactly one square open.</p>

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
            build lists for practice. Try three-letter words containing Q or seven-letter
            words starting with common bingo stems like &quot;SATINE&quot; or
            &quot;RETAIN&quot;. Use Copy shown to save the displayed matches in your notes.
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
      <a className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline" href="/tools/word-pattern-generator/">Find words with matching letter patterns →</a>
    </ToolPageLayout>
  );
}
