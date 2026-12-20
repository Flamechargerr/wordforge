import { POPULAR_UNSCRAMBLE_WORDS } from "@/lib/wordforge/build-dictionary";
import type { Metadata } from "next";
import { Solver } from "@/components/word-tools/solver";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Word Unscrambler — Unscramble Letters into Words Free",
  description:
    "Free word unscrambler. Type scrambled letters and instantly find every valid English word for Scrabble, Words With Friends, and Wordle. Supports wildcards, filters, and 359,000+ words. No signup.",
  canonical: "/unscramble",
  keywords: [
    "word unscrambler",
    "unscramble words",
    "unscramble letters",
    "letter unscrambler",
    "word descrambler",
    "scramble solver",
    "unscramble",
  ],
});

const FAQS = [
  {
    q: "How do I unscramble words with this tool?",
    a: "Type your scrambled letters into the search bar. WordForge instantly displays every valid English word that can be formed from those letters, sorted by length and Scrabble score. Use ? or * as wildcards for blank tiles, and apply filters like prefix, suffix, contains, or minimum length to narrow results.",
  },
  {
    q: "What is the maximum number of letters I can unscramble?",
    a: "You can enter up to 15 letters. For inputs longer than 12, the solver truncates to 12 for performance (clearly indicated in the results). Most Scrabble racks have 7 tiles, and Words With Friends racks have 7, so 12 is more than enough for typical use.",
  },
  {
    q: "Can I use wildcards or blank tiles?",
    a: "Yes. Type ? or * in the input to represent a blank tile. Wildcards match any letter. For example, \"listen?\" finds all words from L, I, S, T, E, N plus one extra letter. Multiple wildcards are supported (up to 15 total characters).",
  },
  {
    q: "Does the unscrambler show Scrabble and Words With Friends scores?",
    a: "Yes. Every result shows both the standard Scrabble (TWL) tile score and the Words With Friends tile score. Toggle between scoring systems using the WWF switch in the Filters panel. The scores differ because WWF uses different tile values (e.g., B is 4 in WWF vs 3 in Scrabble).",
  },
  {
    q: "How fast is the word unscrambler?",
    a: "The solver runs entirely in your browser using a sorted-key algorithm — no server round-trips. The dictionary is loaded once (~2.3 MB gzipped) and cached for your session.",
  },
];

export default function UnscramblePage() {
  return (
    <ToolPageLayout
      title="Word Unscrambler"
      eyebrow="Free Online Tool"
      description="Type your scrambled letters and instantly find every valid English word you can make. Perfect for Scrabble, Words With Friends, Wordle, and anagram puzzles."
      canonical="/unscramble"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Free Word Unscrambler — Unscramble Letters Instantly</h2>
          <p>
            WordForge&apos;s word unscrambler is a free online tool that takes a set of
            scrambled letters and finds every valid English word that can be formed
            from them. Whether you&apos;re stuck on a Scrabble rack with seven awkward
            tiles, trying to find the perfect play in Words With Friends, or working
            through an anagram puzzle in a crossword, this solver returns instant
            results from a dictionary of over 359,000 words — all without a page
            reload, signup, or paywall.
          </p>
          <p>
            To use the unscrambler, simply type your letters into the search bar
            above. Results appear in real-time as you type, grouped by word length so
            you can spot the longest, highest-scoring plays at a glance. Use{" "}
            <strong>?</strong> or <strong>*</strong> as wildcards to represent blank
            tiles, and apply filters like &quot;starts with&quot;,
            &quot;ends with&quot;, &quot;contains&quot;, and minimum word length to
            narrow down the matches. Every word is displayed with both its official
            Scrabble (TWL) tile score and its Words With Friends tile score, so you
            always know which word is worth the most points.
          </p>

          <h3>How the Word Unscrambler Algorithm Works</h3>
          <p>
            WordForge uses a sorted-key (signature) algorithm. Every word in our
            359,000+ word dictionary is pre-indexed by its letters sorted
            alphabetically — so &quot;listen&quot;, &quot;silent&quot;, and
            &quot;tinsel&quot; all share the signature &quot;eilnst&quot;. When you
            type letters, we generate every possible subset of your input via bitmask
            iteration, look up each subset&apos;s signature in O(1) time, and return
            all matches. The whole solver runs in your browser.
          </p>
          <p>
            Sorting the letters groups anagrams together. A blank can stand for many different letters, so searches with blanks take more work.
          </p>

          <h3>Using the Unscrambler for Scrabble</h3>
          <p>
            Scrabble players use this tool to find the highest-scoring word from
            their rack of seven tiles. By sorting results by score, you can instantly
            identify the play that earns the most points. Look for words that include
            high-value letters like Q (10 pts), Z (10 pts), J (8 pts), X (8 pts), and
            K (5 pts). If you can use all seven tiles in one turn, you earn a 50-point
            bonus — known as a &quot;bingo&quot;.
          </p>
          <p>
            The unscrambler is also useful for finding hook words — short words you
            can extend by adding one letter to an existing word on the board. For
            example, if &quot;WORD&quot; is already played, you can search for words
            that start with &quot;word&quot; to find extensions like
            &quot;wording&quot;, &quot;wordy&quot;, or &quot;wordsmith&quot;.
          </p>

          <h3>Using the Unscrambler for Words With Friends</h3>
          <p>
            Words With Friends uses slightly different tile values than Scrabble. Notable
            differences: B is 4 in WWF vs 3 in Scrabble, C is 4 vs 3, G is 3 vs 2, H is
            3 vs 4, M is 4 vs 3, P is 4 vs 3. WWF also awards 35 bonus points for using
            all tiles (vs Scrabble&apos;s 50). Toggle the WWF mode in the filters panel
            to see WWF-specific scores for every word.
          </p>

          <h3>Tips for Getting the Best Results</h3>
          <ul>
            <li>
              <strong>Use wildcards strategically.</strong> If you have a blank tile
              in Scrabble, represent it with ? to find words that use any extra
              letter.
            </li>
            <li>
              <strong>Filter by length.</strong> If you only want 5+ letter words,
              set the minimum length to 5 to declutter the results.
            </li>
            <li>
              <strong>Sort by score, not length.</strong> Sometimes a shorter word
              with high-value letters (like QI or ZA) outscores a longer word with
              common letters.
            </li>
            <li>
              <strong>Look for bingos.</strong> If you have 7 tiles, look at the
              7-letter words first — they earn a 50-point bonus in Scrabble.
            </li>
            <li>
              <strong>Copy with one click.</strong> Click any word tile to copy it
              to your clipboard for pasting into your game.
            </li>
          </ul>

          <h3>Privacy and Speed</h3>
          <p>
            Unlike most word unscrambler websites, WordForge runs entirely in your
            browser. Your letters are never transmitted to a server, never logged, and
            never used for advertising profiling. The dictionary is loaded once (about
            2.3 MB gzipped) and cached for your session — after the first load, the
            solver works even without an internet connection. There&apos;s no account
            to create, no email to verify, and no premium tier to unlock.
          </p>
        </>
      }
    >
      <Solver />
      <details className="mt-6 rounded-xl border p-4">
        <summary className="font-semibold cursor-pointer">Browse practice racks by spelling</summary>
        <div className="word-directory">
          {[...new Set(POPULAR_UNSCRAMBLE_WORDS)].sort().map(rack =>
            <a key={rack} href={`/unscramble/${rack}/`}>{rack}</a>)}
        </div>
      </details>
    </ToolPageLayout>
  );
}
