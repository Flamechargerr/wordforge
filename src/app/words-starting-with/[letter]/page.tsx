import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { WordTile } from "@/components/word-tools/word-tile";
import { AdSlot } from "@/components/word-tools/ad-slot";
import {
  getWordsStartingWithBuild,
  loadBuildDictionary,
} from "@/lib/wordforge/build-dictionary";
import { calculateScrabbleScore } from "@/lib/wordforge/scrabble";

export function generateStaticParams() {
  return "abcdefghijklmnopqrstuvwxyz".split("").map((letter) => ({ letter }));
}

export function generateMetadata({ params }: { params: Promise<{ letter: string }> }): Promise<Metadata> {
  return params.then(({ letter }) => {
    const l = letter.toLowerCase();
    const dict = loadBuildDictionary();
    const count = dict.wordList.filter((w) => w.startsWith(l)).length;
    return {
      title: `Words Starting with ${l.toUpperCase()} — ${count.toLocaleString()} Words | WordForge`,
      description: `Browse all English words starting with the letter ${l.toUpperCase()}. ${count.toLocaleString()} words listed alphabetically with Scrabble scores. Free word list for Scrabble, WWF, and crossword puzzles.`,
      alternates: { canonical: `/words-starting-with/${l}` },
      robots: { index: true, follow: true },
      openGraph: {
        title: `Words Starting with ${l.toUpperCase()} — ${count.toLocaleString()} Words`,
        description: `Browse all English words starting with ${l.toUpperCase()}. ${count.toLocaleString()} words with Scrabble scores.`,
        url: `https://wordforge.in/words-starting-with/${l}`,
        type: "website",
      },
    };
  });
}

export default async function WordsStartingWithPage({
  params,
}: {
  params: Promise<{ letter: string }>;
}) {
  const { letter: rawLetter } = await params;
  const letter = rawLetter.toLowerCase();

  if (!/^[a-z]$/.test(letter)) notFound();

  const dict = loadBuildDictionary();
  const totalCount = dict.wordList.filter((w) => w.startsWith(letter)).length;
  const words = getWordsStartingWithBuild(letter, 200);
  const scrabbleScore = calculateScrabbleScore(letter);

  // Group by length
  const byLength = new Map<number, string[]>();
  for (const w of words) {
    const existing = byLength.get(w.length) ?? [];
    existing.push(w);
    byLength.set(w.length, existing);
  }
  const lengths = [...byLength.keys()].sort((a, b) => a - b);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://wordforge.in/" },
      { "@type": "ListItem", position: 2, name: "Words Starting With", item: `https://wordforge.in/words-starting-with/${letter}` },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Words Starting with {letter.toUpperCase()}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Words Starting with <span className="text-primary">{letter.toUpperCase()}</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            There are <strong className="text-foreground">{totalCount.toLocaleString()}</strong> English
            words starting with the letter <strong className="uppercase">{letter}</strong> in our
            dictionary. Below are the first 200, sorted alphabetically. In Scrabble, the letter{" "}
            <strong className="uppercase">{letter}</strong> is worth{" "}
            <strong className="text-foreground">{scrabbleScore} point{scrabbleScore !== 1 ? "s" : ""}</strong>.
          </p>
        </section>

        {/* Letter navigation */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-6">
          <div className="flex flex-wrap gap-1.5">
            {"abcdefghijklmnopqrstuvwxyz".split("").map((l) => (
              <Link
                key={l}
                href={`/words-starting-with/${l}`}
                className={`h-9 w-9 rounded-md border font-bold text-sm uppercase flex items-center justify-center transition-colors ${
                  l === letter
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:bg-accent"
                }`}
              >
                {l}
              </Link>
            ))}
          </div>
        </section>

        <AdSlot slot="words-starting-top" format="horizontal" />

        {/* Words grouped by length */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-8">
          <div className="space-y-6">
            {lengths.map((len) => (
              <div key={len} className="space-y-2">
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">
                    {len}-Letter Words Starting with {letter.toUpperCase()}
                  </h2>
                  <span className="text-xs bg-muted text-muted-foreground rounded-full px-2 py-0.5">
                    {byLength.get(len)!.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {byLength.get(len)!.map((w, i) => (
                    <WordTile key={w} word={w} score={calculateScrabbleScore(w)} index={i} size="sm" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SEO content */}
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
          <article className="prose prose-slate dark:prose-invert max-w-none">
            <h2>Words That Start with {letter.toUpperCase()}</h2>
            <p>
              Looking for words that start with the letter <strong className="uppercase">{letter}</strong>?
              Our dictionary contains <strong>{totalCount.toLocaleString()}</strong> English words
              beginning with <strong className="uppercase">{letter}</strong>, from short 2-letter
              words to long 15-letter words. Whether you&apos;re playing Scrabble, Words With Friends,
              solving a crossword puzzle, or building your vocabulary, this comprehensive word list
              has you covered.
            </p>
            <p>
              In Scrabble, the letter <strong className="uppercase">{letter}</strong> has a tile value
              of <strong>{scrabbleScore} point{scrabbleScore !== 1 ? "s" : ""}</strong>. Common
              words starting with <strong className="uppercase">{letter}</strong> can help you score
              big — especially if you can place them on bonus squares (Double Letter, Triple Letter,
              Double Word, or Triple Word).
            </p>
            <h3>Tips for Using Words Starting with {letter.toUpperCase()}</h3>
            <ul>
              <li><strong>Scrabble:</strong> Use these words for parallel plays alongside existing words on the board.</li>
              <li><strong>Crosswords:</strong> If a clue asks for a word starting with {letter.toUpperCase()}, browse this list filtered by length.</li>
              <li><strong>Vocabulary:</strong> Learn new words by browsing 5-7 letter words — these are the most useful in everyday communication.</li>
              <li><strong>Word games:</strong> Memorize 2-3 letter words for tight board positions and parallel plays.</li>
            </ul>
            <p>
              Want to find words starting with a different pattern? Use our{" "}
              <Link href="/word-finder" className="text-primary hover:underline">Word Finder</Link> tool
              to search by prefix, suffix, contained letters, and length.
            </p>
          </article>
        </section>
      </main>
      {getContentFooter()}
    </>
  );
}
