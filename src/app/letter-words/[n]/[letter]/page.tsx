import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { WordTile } from "@/components/word-tools/word-tile";
import { AdSlot } from "@/components/word-tools/ad-slot";
import {
  getWordsByLengthAndLetterBuild,
  loadBuildDictionary,
} from "@/lib/wordforge/build-dictionary";
import { calculateScrabbleScore } from "@/lib/wordforge/scrabble";

const LENGTHS = [2, 3, 4, 5, 6, 7, 8];
const LETTERS = "abcdefghijklmnopqrstuvwxyz".split("");

export function generateStaticParams() {
  const params: { n: string; letter: string }[] = [];
  for (const n of LENGTHS) {
    for (const letter of LETTERS) {
      params.push({ n: String(n), letter });
    }
  }
  return params;
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ n: string; letter: string }>;
}): Promise<Metadata> {
  return params.then(({ n, letter }) => {
    const num = Number(n);
    const l = letter.toLowerCase();
    const dict = loadBuildDictionary();
    const count = dict.wordList.filter((w) => w.length === num && w[0] === l).length;
    return {
      title: `${num}-Letter Words Starting with ${l.toUpperCase()} — ${count} Words | WordForge`,
      description: `Find all ${num}-letter English words starting with ${l.toUpperCase()}. ${count} words listed with Scrabble scores. Perfect for Wordle, Scrabble, WWF, and crossword puzzles.`,
      alternates: { canonical: `/letter-words/${num}/${l}` },
      robots: { index: true, follow: true },
      openGraph: {
        title: `${num}-Letter Words Starting with ${l.toUpperCase()} — ${count} Words`,
        description: `Browse ${count} ${num}-letter words starting with ${l.toUpperCase()} with Scrabble scores.`,
        url: `https://wordforge.in/letter-words/${num}/${l}`,
        type: "website",
      },
    };
  });
}

export default async function LetterWordsPage({
  params,
}: {
  params: Promise<{ n: string; letter: string }>;
}) {
  const { n: rawN, letter: rawLetter } = await params;
  const n = Number(rawN);
  const letter = rawLetter.toLowerCase();

  if (!LENGTHS.includes(n) || !/^[a-z]$/.test(letter)) notFound();

  const dict = loadBuildDictionary();
  const totalCount = dict.wordList.filter((w) => w.length === n && w[0] === letter).length;
  const words = getWordsByLengthAndLetterBuild(n, letter, 200);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">{n}-Letter Words Starting with {letter.toUpperCase()}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {n}-Letter Words Starting with <span className="text-primary">{letter.toUpperCase()}</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            There are <strong className="text-foreground">{totalCount.toLocaleString()}</strong> {n}-letter
            English words starting with <strong className="uppercase">{letter}</strong> in our dictionary.
            {n === 5 && (
              <> These are especially useful for <strong>Wordle</strong> — use our{" "}
              <Link href="/wordle-helper" className="text-primary hover:underline">Wordle Helper</Link> for live hints.</>
            )}
          </p>
        </section>

        {/* Length + letter navigation */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-6 space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-muted-foreground">Length:</span>
            {LENGTHS.map((len) => (
              <Link
                key={len}
                href={`/letter-words/${len}/${letter}`}
                className={`h-8 w-8 rounded-md border font-bold text-sm flex items-center justify-center transition-colors ${
                  len === n ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-accent"
                }`}
              >
                {len}
              </Link>
            ))}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {LETTERS.map((l) => (
              <Link
                key={l}
                href={`/letter-words/${n}/${l}`}
                className={`h-8 w-8 rounded-md border font-bold text-sm uppercase flex items-center justify-center transition-colors ${
                  l === letter ? "bg-primary text-primary-foreground border-primary" : "bg-card border-border hover:bg-accent"
                }`}
              >
                {l}
              </Link>
            ))}
          </div>
        </section>

        <AdSlot slot="letter-words-top" format="horizontal" />

        {/* Words */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-8">
          {words.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-10 text-center">
              <p className="text-muted-foreground">No {n}-letter words starting with {letter.toUpperCase()} found.</p>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center gap-2 mb-2">
                <span className="text-xs bg-muted text-muted-foreground rounded-full px-2 py-0.5">
                  Showing {words.length} of {totalCount.toLocaleString()}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {words.map((w, i) => (
                  <WordTile key={w} word={w} score={calculateScrabbleScore(w)} index={i} size="sm" />
                ))}
              </div>
            </div>
          )}
        </section>

        {/* SEO content */}
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
          <article className="prose prose-slate dark:prose-invert max-w-none">
            <h2>{n}-Letter Words Starting with {letter.toUpperCase()}</h2>
            <p>
              Our dictionary contains <strong>{totalCount.toLocaleString()}</strong> English words
              that are exactly {n} letters long and start with the letter{" "}
              <strong className="uppercase">{letter}</strong>. These words are useful for:
            </p>
            <ul>
              {n === 2 && <li><strong>Scrabble parallel plays</strong> — 2-letter words are essential for tight board positions</li>}
              {n === 5 && <li><strong>Wordle</strong> — 5-letter words are the core of the daily Wordle puzzle</li>}
              <li><strong>Crossword puzzles</strong> — filter by exact length to match your clue</li>
              <li><strong>Scrabble &amp; WWF</strong> — find the highest-scoring {n}-letter word from your rack</li>
              <li><strong>Vocabulary building</strong> — {n}-letter words are common in everyday English</li>
            </ul>
            <p>
              Each word above shows its Scrabble tile score. Click any word to copy it to your clipboard.
              For more advanced filtering (by suffix, contains, or length range), use our{" "}
              <Link href="/word-finder" className="text-primary hover:underline">Word Finder</Link> tool.
            </p>
          </article>
        </section>
      </main>
      {getContentFooter()}
    </>
  );
}
