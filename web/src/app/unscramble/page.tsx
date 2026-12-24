import { POPULAR_UNSCRAMBLE_WORDS } from "@/lib/wordforge/build-dictionary";
import type { Metadata } from "next";
import { Solver } from "@/components/word-tools/solver";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Word Unscrambler – Find Words From Letters & Blanks",
  description:
    "Unscramble 2–12 letters with ? for a blank. Filter by prefix, ending or length and switch between Scrabble and Words With Friends tile scores for free.",
  canonical: "/unscramble",
});

const FAQS = [
  {
    q: "How do I unscramble words with this tool?",
    a: "Type your scrambled letters into the search bar. Results use the selected dictionary. Choose Length, Score or A–Z to change their order. Use ? or * as wildcards for blank tiles, and apply filters like prefix, suffix, contains, or minimum length to narrow results.",
  },
  {
    q: "What is the maximum number of letters I can unscramble?",
    a: "Enter 2 to 12 letters, counting each blank as one tile. For an exact rearrangement of a longer word, use the Anagram Solver.",
  },
  {
    q: "Can I use wildcards or blank tiles?",
    a: "Yes. Type ? or * in the input to represent a blank tile. Wildcards match any letter. For example, \"listen?\" finds all words from L, I, S, T, E, N plus one extra letter. Multiple wildcards are supported (up to 12 total characters).",
  },
  {
    q: "Does the unscrambler show Scrabble and Words With Friends scores?",
    a: "Yes. Tiles show the score for your selected game. Toggle between scoring systems using the WWF switch in the Filters panel. The scores differ because WWF uses different tile values (e.g., B is 4 in WWF vs 3 in Scrabble).",
  },
  {
    q: "How fast is the word unscrambler?",
    a: "The solver runs entirely in your browser using a sorted-key algorithm — no server round-trips. The dictionary loads into memory for reuse on this page.",
  },
];

export default function UnscramblePage() {
  return (
    <ToolPageLayout
      title="Word Unscrambler"
      eyebrow="Free Online Tool"
      description="Enter 2–12 letters. Use ? or * for a blank tile. Filter by length or sort by score."
      canonical="/unscramble"
      sampleAfterTool
      faqs={FAQS}
      seoContent={
        <>
          <h2>How to solve a rack with a blank</h2>
          <p>Try <a href="/unscramble/#letters=stone" className="underline">STONE</a> first. For a five-letter clue about musical sounds, look for TONES. For a clue about short messages, the same letters give NOTES. A length filter narrows the list, then the clue decides between anagrams.</p>
          <p>Now replace E with a blank and type <strong>STON?</strong>. Set the minimum to five and the prefix to ST. You can make STONE or STONY. A blank scores zero, so both words total four in Scrabble even though a printed Y usually scores four by itself.</p>
          <h3>Adding to a word on the board</h3>
          <p>If TONE is already on the board and you hold an S, include the board letters in the search. Filter by the prefix TONE to find TONES, or the ending TONE to find STONE. Check the crossing letters before choosing an end. The solver shows tile totals before board bonuses and crosswords.</p>
          <p>For a clue that gives fixed positions, use the <a href="/crossword-solver/" className="underline">crossword solver</a>. A rack blank can move anywhere.</p>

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
            The solver checks your letters in this browser. Opening a dictionary page requests its URL, which includes the word. Read our <a href="/privacy/" className="underline">privacy policy</a> for details.
          </p>
        </>
      }
    >
      <Solver enableRackShare />
      <a href="/practice/" className="mt-4 inline-flex min-h-11 items-center font-semibold text-primary underline">Try the daily word scramble →</a>
      <a href="/word-games/" className="ml-3 inline-flex min-h-11 items-center font-semibold text-primary underline">Race a friend in a 60-second word sprint →</a>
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
