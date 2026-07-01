import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";

export const metadata: Metadata = {
  title: "Two-Letter Scrabble Words: The Complete List",
  description:
    "Every valid 2-letter word in Scrabble (TWL). The complete 107-word list with definitions, plus strategy tips for using short words in parallel plays.",
  alternates: { canonical: "/blog/two-letter-scrabble-words" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Two-Letter Scrabble Words: The Complete List",
    description: "The complete 107-word list of valid 2-letter Scrabble words with definitions.",
    url: "https://wordforge.in/blog/two-letter-scrabble-words",
    type: "article",
    publishedTime: "2026-05-28",
  },
};

const TWO_LETTER_WORDS = [
  ["AA", "Rough, cindery lava"],
  ["AB", "An abdominal muscle"],
  ["AD", "Advertisement"],
  ["AE", "One (Scottish)"],
  ["AG", "Agriculture"],
  ["AH", "An exclamation"],
  ["AI", "A three-toed sloth"],
  ["AL", "An East Indian tree"],
  ["AM", "First person present of be"],
  ["AN", "An indefinite article"],
  ["AR", "The letter R"],
  ["AS", "A conjunction"],
  ["AT", "A preposition"],
  ["AW", "An exclamation"],
  ["AX", "An chopping tool"],
  ["AY", "A vote in the affirmative"],
  ["BA", "The soul in Egyptian mythology"],
  ["BE", "To exist"],
  ["BI", "A bisexual person"],
  ["BO", "A pal; a friend"],
  ["BY", "A preposition"],
  ["DA", "A Burmese title"],
  ["DE", "Of; from (French)"],
  ["DO", "To perform"],
  ["ED", "Education"],
  ["EF", "The letter F"],
  ["EH", "An exclamation"],
  ["EL", "An elevated railway"],
  ["EM", "A type size (em dash)"],
  ["EN", "A type size (en dash)"],
  ["ER", "An exclamation"],
  ["ES", "The letter S"],
  ["ET", "A past tense of eat (dialect)"],
  ["EW", "An exclamation of disgust"],
  ["EX", "A former partner"],
  ["FA", "A musical note"],
  ["FE", "A Hebrew letter"],
  ["GI", "A martial arts uniform"],
  ["GO", "To proceed"],
  ["HA", "An exclamation"],
  ["HE", "A pronoun"],
  ["HI", "A greeting"],
  ["HM", "An exclamation"],
  ["HO", "An exclamation"],
  ["ID", "The unconscious part of the psyche"],
  ["IF", "A conditional conjunction"],
  ["IN", "A preposition"],
  ["IS", "Third person present of be"],
  ["IT", "A pronoun"],
  ["JO", "A sweetheart (Scottish)"],
  ["KA", "The spiritual self (Egyptian)"],
  ["KI", "Life force (Japanese)"],
  ["LA", "A musical note"],
  ["LI", "A Chinese unit of distance"],
  ["LO", "An exclamation"],
  ["MA", "Mother"],
  ["ME", "A pronoun"],
  ["MI", "A musical note"],
  ["MM", "An exclamation of agreement"],
  ["MO", "A moment"],
  ["MU", "A Greek letter"],
  ["MY", "A possessive pronoun"],
  ["NA", "No (Scots)"],
  ["NE", "Born as (French)"],
  ["NO", "A negative"],
  ["NU", "A Greek letter"],
  ["OD", "A hypothetical force"],
  ["OE", "A whirlwind (Scottish)"],
  ["OF", "A preposition"],
  ["OH", "An exclamation"],
  ["OI", "An exclamation (British)"],
  ["OM", "A sacred mantra (Hinduism)"],
  ["ON", "A preposition"],
  ["OP", "A style of art (abbreviation)"],
  ["OR", "A conjunction"],
  ["OS", "An orifice; a bone"],
  ["OW", "An exclamation of pain"],
  ["OX", "A bovine animal"],
  ["OY", "An exclamation (Yiddish)"],
  ["PA", "Father"],
  ["PE", "A Hebrew letter"],
  ["PI", "A Greek letter"],
  ["PO", "A chamber pot"],
  ["QI", "Life force (Chinese)"],
  ["RE", "A musical note"],
  ["SH", "An exclamation for silence"],
  ["SI", "A musical note (seventh)"],
  ["SO", "A conjunction; a musical note"],
  ["TA", "Thank you (British)"],
  ["TE", "A musical note"],
  ["TI", "A musical note"],
  ["TO", "A preposition"],
  ["UG", "An exclamation of disgust"],
  ["UH", "An exclamation"],
  ["UM", "An exclamation of hesitation"],
  ["UN", "One (French)"],
  ["UP", "An adverb; a preposition"],
  ["US", "A pronoun"],
  ["UT", "A musical note (do)"],
  ["WE", "A pronoun"],
  ["WO", "Woe (dialect)"],
  ["XI", "A Greek letter"],
  ["XU", "A Vietnamese unit of currency"],
  ["YA", "You (dialect)"],
  ["YE", "You (archaic)"],
  ["YO", "A greeting"],
  ["ZA", "Pizza (slang)"],
];

export default function TwoLetterWordsPost() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav className="text-xs text-muted-foreground mb-6" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/blog" className="hover:text-foreground">Blog</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Two-Letter Scrabble Words</span>
          </nav>

          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full px-2 py-0.5">Reference</span>
              <span className="text-xs text-muted-foreground">5 min read</span>
              <time className="text-xs text-muted-foreground" dateTime="2026-05-28">May 28, 2026</time>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Two-Letter Scrabble Words: The Complete List
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every valid 2-letter word in the Scrabble Tournament Word List (TWL),
              with definitions. These short words are essential for parallel plays and
              tight board positions.
            </p>
          </header>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <h2>Why 2-Letter Words Matter</h2>
            <p>
              Two-letter words are the unsung heroes of Scrabble. They may be short,
              but they&apos;re the key to high-scoring parallel plays — where you play
              a word alongside an existing word, scoring both the new word and the
              2-letter cross-words you create. Without knowing these words,
              you&apos;ll miss countless scoring opportunities.
            </p>
            <p>
              The official Scrabble Tournament Word List (TWL) contains{" "}
              <strong>107 valid two-letter words</strong>. Most are familiar (IS, IT,
              AT, TO, IN), but some are obscure (QI, ZA, XU, JO). Memorizing all 107
              is the single highest-ROI study task for any Scrabble player.
            </p>

            <h2>The Complete 2-Letter Word List</h2>
            <p>
              Here are all 107 valid 2-letter Scrabble words with brief definitions:
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 my-6">
            {TWO_LETTER_WORDS.map(([word, def]) => (
              <div
                key={word}
                className="rounded-lg border border-border bg-card p-2 hover:border-primary/40 transition-colors"
              >
                <div className="font-bold text-sm uppercase tracking-wide text-primary">
                  {word}
                </div>
                <div className="text-xs text-muted-foreground mt-0.5">{def}</div>
              </div>
            ))}
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <h2>High-Value 2-Letter Words (Memorize These First)</h2>
            <p>
              Most 2-letter words are worth 2-5 points, but some are goldmines because
              they contain high-value letters. Prioritize memorizing these:
            </p>
            <ul>
              <li><strong>QI</strong> — 11 points. The most useful Q-without-U word. A life-saver when you have a Q but no U.</li>
              <li><strong>ZA</strong> — 11 points. Slang for pizza. Combines Z (10) and A (1).</li>
              <li><strong>OX</strong> — 9 points. O + X (8). Easy to remember.</li>
              <li><strong>AX</strong> — 9 points. A + X (8). Common word.</li>
              <li><strong>EX</strong> — 9 points. E + X (8). A former partner.</li>
              <li><strong>JO</strong> — 9 points. J (8) + O. Scottish for sweetheart.</li>
              <li><strong>XI</strong> — 9 points. X (8) + I. Greek letter.</li>
              <li><strong>XU</strong> — 9 points. X (8) + U. Vietnamese currency.</li>
              <li><strong>KI</strong> — 6 points. K (5) + I. Japanese life force.</li>
              <li><strong>KA</strong> — 6 points. K (5) + A. Egyptian spiritual self.</li>
            </ul>

            <h2>Q-Without-U Words</h2>
            <p>
              The most famous Scrabble problem: you draw a Q but no U. Without
              knowing Q-without-U words, the Q becomes a dead tile. The 2-letter
              savior is <strong>QI</strong> (11 points). Memorize it. Other
              Q-without-U words to learn: QAT, QADI, QAID, QOPH, FAQIR, BURQA,
              MBAQANGA, SHEQEL, TRANQ.
            </p>

            <h2>Strategy: Using 2-Letter Words in Parallel Plays</h2>
            <p>
              The real power of 2-letter words is in parallel plays. If the word
              &quot;PLAN&quot; is on the board horizontally, you can play a word
              vertically that crosses through one of its letters. Each 2-letter
              cross-word you create scores too.
            </p>
            <p>
              Example: &quot;PLAN&quot; is on the board. You play &quot;BOAT&quot;
              vertically, with the B above the P, O above the L, A above the A, and T
              above the N. You score BOAT plus the 2-letter cross-words BP, OL, AA, TN
              (assuming these are valid — BP and OL aren&apos;t, but you get the idea).
              This can double or triple your score for that turn.
            </p>

            <h2>How to Memorize the 2-Letter Words</h2>
            <ul>
              <li>
                <strong>Use flashcards.</strong> Create 107 cards with the word on one
                side and definition on the other. Review 10 per day.
              </li>
              <li>
                <strong>Group by first letter.</strong> Learn all A-words first (AA,
                AB, AD, AE, AG, AH, AI, AL, AM, AN, AR, AS, AT, AW, AX, AY), then
                B-words, etc.
              </li>
              <li>
                <strong>Practice with the Word Finder.</strong> Use our{" "}
                <Link href="/word-finder" className="text-primary hover:underline">Word Finder</Link>{" "}
                with length set to 2 to see all 2-letter words.
              </li>
              <li>
                <strong>Play Scrabble.</strong> Every game reinforces your memory.
                After 20 games, you&apos;ll have most of them down.
              </li>
            </ul>

            <h2>Conclusion</h2>
            <p>
              The 107 valid 2-letter Scrabble words are the foundation of intermediate
              and advanced play. Memorize them, and your Scrabble scores will jump by
              50-100 points per game. Use this list as your reference, and practice
              with our{" "}
              <Link href="/word-finder" className="text-primary hover:underline">Word Finder</Link>{" "}
              and{" "}
              <Link href="/unscramble" className="text-primary hover:underline">Word Unscrambler</Link>.
            </p>
          </div>

          <AdSlot slot="blog-mid-content" format="horizontal" />

          <footer className="mt-10 pt-6 border-t border-border">
            <h2 className="text-xl font-bold mb-4">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="/blog/highest-scoring-scrabble-words" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">The 10 Highest-Scoring Scrabble Words</div>
                <div className="text-xs text-muted-foreground mt-1">6 min read</div>
              </Link>
              <Link href="/blog/scrabble-strategy-guide" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">The Complete Scrabble Strategy Guide</div>
                <div className="text-xs text-muted-foreground mt-1">12 min read</div>
              </Link>
            </div>
          </footer>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
