import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { WordTile } from "@/components/word-tools/word-tile";
import { AdSlot } from "@/components/word-tools/ad-slot";
import {
  solveBuild,
  getAnagramsBuild,
  isValidWordBuild,
  POPULAR_UNSCRAMBLE_WORDS,
} from "@/lib/wordforge/build-dictionary";
import { calculateScrabbleScore, calculateWWFScore } from "@/lib/wordforge/scrabble";

export function generateStaticParams() {
  return POPULAR_UNSCRAMBLE_WORDS.map((word) => ({ word }));
}

export function generateMetadata({ params }: { params: Promise<{ word: string }> }): Promise<Metadata> {
  return params.then(({ word }) => {
    const decoded = decodeURIComponent(word).toLowerCase();
    const results = solveBuild(decoded);
    const anagrams = getAnagramsBuild(decoded);
    const scrabbleScore = calculateScrabbleScore(decoded);
    const count = results.length;
    return {
      title: `Unscramble ${decoded.toUpperCase()} — ${count} Words from ${decoded.toUpperCase()}`,
      description: `Unscramble ${decoded.toUpperCase()} into ${count} ENABLE entries. Find anagrams, Scrabble score (${scrabbleScore} pts), and the longest words from the letters ${decoded.toUpperCase()}. Free, instant, no signup.`,
      alternates: { canonical: `/unscramble/${decoded}/` },
      robots: { index: true, follow: true },
      openGraph: {
        title: `Unscramble ${decoded.toUpperCase()} — ${count} Words Found`,
        description: `Find every word you can make from ${decoded.toUpperCase()}. ${count} words found, Scrabble score ${scrabbleScore} points.`,
        url: `https://wordforge.in/unscramble/${decoded}/`,
        type: "website",
      },
    };
  });
}

export default async function UnscrambleWordPage({
  params,
}: {
  params: Promise<{ word: string }>;
}) {
  const { word: rawWord } = await params;
  const word = decodeURIComponent(rawWord).toLowerCase().replace(/[^a-z]/g, "");
  if (!word || word.length < 2 || word.length > 15) notFound();

  const results = solveBuild(word);
  const anagrams = getAnagramsBuild(word);
  const scrabbleScore = calculateScrabbleScore(word);
  const wwfScore = calculateWWFScore(word);
  const isValid = isValidWordBuild(word);

  const byLength = new Map<number, typeof results>();
  for (const entry of results) {
    const existing = byLength.get(entry.length) ?? [];
    existing.push(entry);
    byLength.set(entry.length, existing);
  }
  const lengths = [...byLength.keys()].sort((a, b) => b - a);
  const longest = results[0];
  const highestScoring = [...results].sort((a, b) => b.score - a.score)[0];

  function distance(other: string) {
    const letters = [...word];
    let extra = 0;
    for (const c of other) {
      const i = letters.indexOf(c);
      if (i < 0) extra++;
      else letters.splice(i, 1);
    }
    return Math.max(extra, letters.length);
  }
  const relatedWords = [...new Set(POPULAR_UNSCRAMBLE_WORDS)]
    .filter((w) => w !== word && w.length >= 3 && w.length <= 8)
    .filter(w => distance(w) <= 2)
    .sort((a,b) => distance(a) - distance(b))
    .slice(0, 12);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://wordforge.in/" },
      { "@type": "ListItem", position: 2, name: "Word Unscrambler", item: "https://wordforge.in/unscramble/" },
      { "@type": "ListItem", position: 3, name: `Unscramble ${word.toUpperCase()}`, item: `https://wordforge.in/unscramble/${word}/` },
    ],
  };

  const faqJsonLd = {
    "@context": "https://schema.org", "@type": "FAQPage",
    mainEntity: [
      { "@type": "Question", name: `How many words can you make from ${word.toUpperCase()}?`, acceptedAnswer: { "@type": "Answer", text: `You can make ${results.length} ENABLE entries from ${word.toUpperCase()}. The longest words have ${longest?.length ?? word.length} letters, and the highest-scoring Scrabble word is ${highestScoring?.word.toUpperCase() ?? word.toUpperCase()} worth ${highestScoring?.score ?? scrabbleScore} points.` } },
      { "@type": "Question", name: `What are the anagrams of ${word.toUpperCase()}?`, acceptedAnswer: { "@type": "Answer", text: anagrams.length > 0 ? `The anagrams of ${word.toUpperCase()} are: ${anagrams.map((a) => a.toUpperCase()).join(", ")}.` : `${word.toUpperCase()} has no perfect anagrams. However, you can make ${results.length} shorter words from its letters.` } },
      { "@type": "Question", name: `What is the Scrabble score of ${word.toUpperCase()}?`, acceptedAnswer: { "@type": "Answer", text: `${word.toUpperCase()} is worth ${scrabbleScore} points in Scrabble and ${wwfScore} points in Words With Friends.` } },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a>
            <span className="mx-1.5">/</span>
            <a href="/unscramble/" className="hover:text-foreground">Unscramble</a>
            <span className="mx-1.5">/</span>
            <span className="text-foreground uppercase">{word}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Unscramble <span className="uppercase text-primary">{word}</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            We found <strong className="text-foreground">{results.length} words</strong> from the letters <strong className="uppercase">{word}</strong>.{" "}
            {anagrams.length > 0 && <>Includes {anagrams.length} anagram{anagrams.length !== 1 ? "s" : ""}. </>}
            Scrabble score: <strong className="text-foreground">{scrabbleScore} pts</strong>. WWF score: <strong className="text-foreground">{wwfScore} pts</strong>.
          </p>
        </section>

        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="rounded-xl border border-border bg-card p-4 text-center"><div className="text-2xl font-extrabold text-primary">{results.length}</div><div className="text-xs text-muted-foreground uppercase tracking-wider">Words Found</div></div>
            <div className="rounded-xl border border-border bg-card p-4 text-center"><div className="text-2xl font-extrabold text-primary">{anagrams.length}</div><div className="text-xs text-muted-foreground uppercase tracking-wider">Anagrams</div></div>
            <div className="rounded-xl border border-border bg-card p-4 text-center"><div className="text-2xl font-extrabold text-primary">{scrabbleScore}</div><div className="text-xs text-muted-foreground uppercase tracking-wider">Scrabble Score</div></div>
            <div className="rounded-xl border border-border bg-card p-4 text-center"><div className="text-2xl font-extrabold text-primary">{longest?.length ?? word.length}</div><div className="text-xs text-muted-foreground uppercase tracking-wider">Max Length</div></div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-8">
          {results.length === 0 ? (
            <div className="rounded-xl border border-dashed border-border p-10 text-center"><p className="text-muted-foreground">No words found from the letters &quot;{word.toUpperCase()}&quot;.</p></div>
          ) : (
            <div className="space-y-6">
              {lengths.map((len) => (
                <div key={len} className="space-y-2">
                  <div className="flex items-center gap-2">
                    <h2 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">{len}-Letter Words</h2>
                    <span className="text-xs bg-muted text-muted-foreground rounded-full px-2 py-0.5">{byLength.get(len)!.length}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {byLength.get(len)!.map((entry, i) => (
                      <WordTile key={entry.word} word={entry.word} score={entry.score} index={i} size="sm" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <AdSlot slot="unscramble-word-mid" format="horizontal" />

        {anagrams.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight mb-4">Anagrams of <span className="uppercase">{word}</span></h2>
            <p className="text-muted-foreground mb-4">These words use <strong>all</strong> the same letters as <strong className="uppercase">{word}</strong>.</p>
            <div className="flex flex-wrap gap-2">
              {anagrams.map((a, i) => (
                <WordTile key={a} word={a} score={calculateScrabbleScore(a)} index={i} />
              ))}
            </div>
          </section>
        )}

        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <article className="prose prose-slate dark:prose-invert max-w-none">
            <h2>About Unscrambling {word.toUpperCase()}</h2>
            <p>The letters <strong className="uppercase">{word}</strong> can be rearranged to form <strong>{results.length} ENABLE entries</strong>. The longest word{longest && longest.length !== word.length ? "s" : ""} you can make {longest && longest.length !== word.length ? (<>is <strong className="uppercase">{longest.word}</strong> ({longest.length} letters)</>) : (<>uses all {word.length} letters</>)}{anagrams.length > 0 && (<> — including {anagrams.length} perfect anagram{anagrams.length !== 1 ? "s" : ""}: {anagrams.map((a) => a.toUpperCase()).join(", ")}</>)}</p>
            <p>In Scrabble, <strong className="uppercase">{word}</strong> {isValid ? "is" : "would be"} worth <strong>{scrabbleScore} points</strong>. In Words With Friends, it&apos;s worth <strong>{wwfScore} points</strong>.</p>
            {highestScoring && highestScoring.word !== word && (
              <p>The highest-scoring word from these letters is <strong className="uppercase">{highestScoring.word}</strong> ({highestScoring.score} Scrabble points).</p>
            )}
            <h3>How to Use These Results</h3>
            <ul>
              <li><strong>Scrabble &amp; WWF:</strong> Click any word to copy it to your clipboard for pasting into your game.</li>
              <li><strong>Crossword clues:</strong> Use the <a href="/word-finder/" className="text-primary hover:underline">Word Finder</a> to filter by position.</li>
              <li><strong>Wordle:</strong> Use our <a href="/wordle-helper/" className="text-primary hover:underline">Wordle Helper</a> with your color feedback.</li>
              <li><strong>Anagram puzzles:</strong> The anagrams above are perfect for newspaper jumble puzzles.</li>
            </ul>
          </article>
        </section>

        {relatedWords.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
            <h2 className="text-xl font-bold tracking-tight mb-4">Related Unscramble Searches</h2>
            <div className="flex flex-wrap gap-2">
              {relatedWords.map((w) => (
                <a key={w} href={`/unscramble/${w}/`} className="px-3 py-1.5 rounded-md border border-border bg-card text-sm font-medium hover:border-primary hover:bg-accent transition-colors">Unscramble {w}</a>
              ))}
            </div>
          </section>
        )}
      </main>
      {getContentFooter()}
    </>
  );
}
