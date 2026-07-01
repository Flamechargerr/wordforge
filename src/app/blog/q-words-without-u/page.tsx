import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";

export const metadata: Metadata = {
  title: "Q Words Without U: The Complete Scrabble Word List",
  description:
    "Every valid Q-without-U word in Scrabble. The complete list of 2-letter, 3-letter, 4-letter, and 5-letter Q-without-U words with definitions, plus strategy tips.",
  alternates: { canonical: "/blog/q-words-without-u" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Q Words Without U: The Complete Scrabble Word List",
    description: "The complete list of valid Q-without-U Scrabble words with definitions and Scrabble scores.",
    url: "https://wordforge.in/blog/q-words-without-u",
    type: "article",
    publishedTime: "2026-07-01",
  },
};

const Q_WORDS = [
  { word: "QI", len: 2, score: 11, def: "Vital life force in Chinese philosophy (pl. QIS)" },
  { word: "QAT", len: 3, score: 12, def: "An East African shrub chewed as a stimulant (pl. QATS)" },
  { word: "QIS", len: 3, score: 12, def: "Plural of QI (vital life force)" },
  { word: "QAID", len: 4, score: 13, def: "A Muslim tribal chief or local judge (pl. QAIDS)" },
  { word: "QATS", len: 4, score: 13, def: "Plural of QAT (stimulant shrub)" },
  { word: "QOPH", len: 4, score: 18, def: "A Hebrew letter (pl. QOPHS)" },
  { word: "QIN", len: 3, score: 12, def: "A Chinese stringed instrument (pl. QINS)" },
  { word: "QINS", len: 4, score: 13, def: "Plural of QIN" },
  { word: "FAQIR", len: 5, score: 17, def: "A Muslim ascetic or monk (pl. FAQIRS)" },
  { word: "QAIDS", len: 5, score: 14, def: "Plural of QAID" },
  { word: "QANAT", len: 5, score: 14, def: "A system of underground irrigation tunnels (pl. QANATS)" },
  { word: "QOPHS", len: 5, score: 19, def: "Plural of QOPH" },
  { word: "TRANQ", len: 5, score: 14, def: "A tranquilizer drug (pl. TRANQS)" },
  { word: "CINQ", len: 4, score: 15, def: "The number five in dice or cards (pl. CINQS)" },
  { word: "CINQS", len: 5, score: 16, def: "Plural of CINQ" },
  { word: "FAQIRS", len: 6, score: 18, def: "Plural of FAQIR" },
  { word: "QANATS", len: 6, score: 15, def: "Plural of QANAT" },
  { word: "TRANQS", len: 6, score: 15, def: "Plural of TRANQ" },
  { word: "BURQA", len: 5, score: 16, def: "An enveloping outer garment worn by some Muslim women (pl. BURQAS)" },
  { word: "BURQAS", len: 6, score: 17, def: "Plural of BURQA" },
  { word: "SHEQEL", len: 6, score: 18, def: "An ancient unit of weight and currency (pl. SHEQALIM or SHEQELS)" },
  { word: "SHEQELS", len: 7, score: 19, def: "Plural of SHEQEL" },
];

export default function QWordsWithoutUPost() {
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
            <span className="text-foreground">Q Words Without U</span>
          </nav>

          <header className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full px-2 py-0.5">Reference</span>
              <span className="text-xs text-muted-foreground">6 min read</span>
              <time className="text-xs text-muted-foreground" dateTime="2026-07-01">July 1, 2026</time>
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-3">
              Q Words Without U: The Complete Scrabble Word List
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Every valid Q-without-U word in the Scrabble Tournament Word List (TWL),
              with definitions. Avoid getting stuck with the Q tile.
            </p>
          </header>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <h2>The Q-Without-U Dilemma in Scrabble</h2>
            <p>
              Drawing the letter <strong>Q</strong> in Scrabble is double-edged. On one hand, it&apos;s worth a massive <strong>10 points</strong>, the highest tile value in the game alongside Z. On the other hand, Q almost always requires a <strong>U</strong> to be playable. If there are no U tiles on your rack or on the board, the Q becomes a dead weight, cluttering your rack and blocking you from getting a Bingo (using all 7 tiles).
            </p>
            <p>
              This is where <strong>Q-without-U words</strong> come to the rescue. By memorizing this handful of words, you can play the Q for huge points even if you don&apos;t have a U.
            </p>

            <h2>The Essential Word: QI</h2>
            <p>
              If you only memorize one word from this article, let it be <strong>QI</strong> (11 points). 
            </p>
            <p>
              QI is a 2-letter word meaning &quot;vital life force&quot; in Chinese philosophy. Because it is only 2 letters, it is incredibly easy to play in tight spaces. More importantly, it can be played in parallel along existing words, scoring the 11 points twice for a total of 22+ points in a single turn! Its plural form, <strong>QIS</strong> (12 points), is also valid.
            </p>

            <h2>Complete List of Q-Without-U Words</h2>
            <p>
              Below is the complete list of valid Q-without-U words in the official Scrabble word list:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 my-6">
            {Q_WORDS.map((item) => (
              <div
                key={item.word}
                className="rounded-lg border border-border bg-card p-3 hover:border-primary/40 transition-colors"
              >
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-sm uppercase tracking-wide text-primary">
                    {item.word}
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground bg-secondary px-2 py-0.5 rounded">
                    {item.score} pts
                  </span>
                </div>
                <div className="text-xs text-muted-foreground leading-relaxed">{item.def}</div>
              </div>
            ))}
          </div>

          <div className="prose prose-slate dark:prose-invert max-w-none">
            <h2>Short Q-Without-U Words (2 to 4 Letters)</h2>
            <p>
              These are the most useful words to keep in your back pocket:
            </p>
            <ul>
              <li><strong>QI</strong> (2 letters, 11 points) — Vital life force.</li>
              <li><strong>QAT</strong> (3 letters, 12 points) — East African stimulant shrub.</li>
              <li><strong>QIS</strong> (3 letters, 12 points) — Plural of QI.</li>
              <li><strong>QIN</strong> (3 letters, 12 points) — Chinese stringed instrument.</li>
              <li><strong>QAID</strong> (4 letters, 13 points) — Muslim tribal chief or local judge.</li>
              <li><strong>QATS</strong> (4 letters, 13 points) — Plural of QAT.</li>
              <li><strong>QOPH</strong> (4 letters, 18 points) — A letter of the Hebrew alphabet.</li>
              <li><strong>QINS</strong> (4 letters, 13 points) — Plural of QIN.</li>
              <li><strong>CINQ</strong> (4 letters, 15 points) — The number five.</li>
            </ul>

            <h2>Five-Letter and Six-Letter Q-Without-U Words</h2>
            <p>
              When you have more room or a longer rack, these words can earn you massive bonuses:
            </p>
            <ul>
              <li><strong>BURQA</strong> (5 letters, 16 points) — A full-body veil.</li>
              <li><strong>FAQIR</strong> (5 letters, 17 points) — A Muslim ascetic.</li>
              <li><strong>QANAT</strong> (5 letters, 14 points) — Underground water system.</li>
              <li><strong>TRANQ</strong> (5 letters, 14 points) — Slang for a tranquilizer.</li>
              <li><strong>SHEQEL</strong> (6 letters, 18 points) — Ancient unit of currency.</li>
            </ul>

            <h2>Strategy: How to Maximize the Q Tile</h2>
            <p>
              Simply knowing these words is only half the battle. Here is how to play them for maximum score:
            </p>
            <ol>
              <li>
                <strong>Look for Parallel Plays</strong>: Try to lay <strong>QI</strong> parallel to a word already on the board. If the word &quot;AT&quot; is horizontal, you can place QI right above it so the Q forms a word with A (QA is not valid, but if you form valid 2-letter words like QI and IT, you score both!).
              </li>
              <li>
                <strong>Target Premium Squares</strong>: The Q is worth 10 points. If you place it on a Double Letter Score (DLS) or Triple Letter Score (TLS) square, you get 20 or 30 points just for that one letter! 
              </li>
              <li>
                <strong>Don&apos;t Hold the Q Too Long</strong>: Keeping the Q on your rack in hopes of drawing a U is a losing strategy. It restricts your letters and costs you points. If you have the Q and can play **QI** or **QAT**, play it immediately to clear your rack.
              </li>
            </ol>

            <h2>Conclusion</h2>
            <p>
              Mastering Q-without-U words is one of the quickest ways to transition from a casual Scrabble player to an advanced competitor. Memorize **QI**, **QIS**, and **QAT** first, and you will never fear drawing the Q tile again. 
            </p>
            <p>
              If you want to practice unscrambling other difficult letters, try our{" "}
              <Link href="/unscramble" className="text-primary hover:underline">Word Unscrambler</Link>{" "}
              or search words by length and starting letter using the{" "}
              <Link href="/word-finder" className="text-primary hover:underline">Word Finder</Link>!
            </p>
          </div>

          <AdSlot slot="blog-mid-content" format="horizontal" />

          <footer className="mt-10 pt-6 border-t border-border">
            <h2 className="text-xl font-bold mb-4">Related Articles</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Link href="/blog/two-letter-scrabble-words" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">Two-Letter Scrabble Words: The Complete List</div>
                <div className="text-xs text-muted-foreground mt-1">5 min read</div>
              </Link>
              <Link href="/blog/highest-scoring-scrabble-words" className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 transition-all">
                <div className="font-semibold text-sm">The 10 Highest-Scoring Scrabble Words</div>
                <div className="text-xs text-muted-foreground mt-1">6 min read</div>
              </Link>
            </div>
          </footer>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
