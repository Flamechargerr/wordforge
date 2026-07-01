import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { WordTile } from "@/components/word-tools/word-tile";
import { AdSlot } from "@/components/word-tools/ad-slot";
import {
  getWordDefinition,
  getWordDefinitionList,
} from "@/lib/wordforge/definitions";
import {
  solveBuild,
  getAnagramsBuild,
  isValidWordBuild,
} from "@/lib/wordforge/build-dictionary";
import { calculateScrabbleScore, calculateWWFScore } from "@/lib/wordforge/scrabble";
import { POPULAR_UNSCRAMBLE_WORDS } from "@/lib/wordforge/build-dictionary";

export function generateStaticParams() {
  // Cloudflare Pages limits total deployment files to 20,000.
  // NextJS exports 2 files per page, so we pre-render 7,500 words to stay safely under the limit.
  return getWordDefinitionList().slice(0, 7500).map((word) => ({ word }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ word: string }>;
}): Promise<Metadata> {
  return params.then(({ word }) => {
    const w = decodeURIComponent(word).toLowerCase();
    const def = getWordDefinition(w);
    const scrabbleScore = calculateScrabbleScore(w);
    const wwfScore = calculateWWFScore(w);
    const firstMeaning = def?.m?.[0];

    return {
      title: `${w.toUpperCase()} — Definition, Scrabble Score & Anagrams | WordForge`,
      description: firstMeaning
        ? `${w.toUpperCase()}: ${firstMeaning[0]} — ${firstMeaning[1].slice(0, 140)}. Scrabble score: ${scrabbleScore} pts. WWF: ${wwfScore} pts. Find anagrams and words from these letters.`
        : `${w.toUpperCase()} definition, Scrabble score (${scrabbleScore} pts), Words With Friends score (${wwfScore} pts), anagrams, and more. Free word reference.`,
      alternates: { canonical: `/words/${w}` },
      robots: { index: true, follow: true },
      openGraph: {
        title: `${w.toUpperCase()} — Definition & Scrabble Score`,
        description: firstMeaning
          ? `${firstMeaning[0]}: ${firstMeaning[1].slice(0, 120)}`
          : `Definition and Scrabble score for ${w.toUpperCase()}.`,
        url: `https://wordforge.in/words/${w}`,
        type: "article",
      },
    };
  });
}

export default async function WordDefinitionPage({
  params,
}: {
  params: Promise<{ word: string }>;
}) {
  const { word: rawWord } = await params;
  const word = decodeURIComponent(rawWord).toLowerCase().replace(/[^a-z]/g, "");
  if (!word) notFound();

  const def = getWordDefinition(word);
  if (!def) notFound();

  const scrabbleScore = calculateScrabbleScore(word);
  const wwfScore = calculateWWFScore(word);
  const anagrams = getAnagramsBuild(word);
  // Compute solver ONCE and reuse — critical for 11K page build performance
  const allWords = solveBuild(word, 2);
  const subAnagrams = allWords.filter((w) => w.word !== word).slice(0, 20);
  const totalWordCount = allWords.length;
  const maxScore = allWords.length > 0 ? Math.max(...allWords.map((w) => w.score)) : scrabbleScore;
  const isValid = isValidWordBuild(word);

  // Related words (share letters)
  const relatedWords = POPULAR_UNSCRAMBLE_WORDS
    .filter((w) => w !== word && w.length >= 3 && w.length <= 8)
    .filter((w) => [...new Set(w)].filter((c) => word.includes(c)).length >= 3)
    .slice(0, 8);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://wordforge.in/" },
      { "@type": "ListItem", position: 2, name: "Dictionary", item: "https://wordforge.in/words" },
      { "@type": "ListItem", position: 3, name: word.toUpperCase(), item: `https://wordforge.in/words/${word}` },
    ],
  };

  const defJsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "DefinedWord",
    name: word,
    url: `https://wordforge.in/words/${word}`,
  };
  if (def.m.length > 0) {
    defJsonLd.definition = def.m.map((m) => ({
      "@type": "Definition",
      partOfSpeech: m[0],
      text: m[1],
    }));
  }

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(defJsonLd) }} />

        {/* Hero */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <Link href="/#browse" className="hover:text-foreground">Dictionary</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground uppercase">{word}</span>
          </nav>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight uppercase">
            {word}
          </h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            {def.m[0] && (
              <span className="text-sm font-medium text-primary bg-primary/10 rounded-full px-3 py-1">
                {def.m[0][0]}
              </span>
            )}
            <span className="text-sm text-muted-foreground">
              {word.length} letter{word.length !== 1 ? "s" : ""}
            </span>
            <span className="text-sm text-muted-foreground">
              Scrabble: <strong className="text-foreground">{scrabbleScore}</strong> pts
            </span>
            <span className="text-sm text-muted-foreground">
              WWF: <strong className="text-foreground">{wwfScore}</strong> pts
            </span>
            {isValid ? (
              <span className="text-xs font-medium text-emerald-600 bg-emerald-500/10 rounded-full px-2 py-0.5">
                ✓ Valid word
              </span>
            ) : (
              <span className="text-xs font-medium text-amber-600 bg-amber-500/10 rounded-full px-2 py-0.5">
                Not in TWL
              </span>
            )}
          </div>
        </section>

        {/* Definitions */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-6">
          <div className="rounded-2xl border border-border bg-card p-6 space-y-5">
            <h2 className="text-xl font-bold">Definitions</h2>
            {def.m.map((meaning, i) => (
              <div key={i} className="border-l-2 border-primary/30 pl-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-primary">
                  {meaning[0]}
                </span>
                <p className="mt-1 text-foreground leading-relaxed">{meaning[1]}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Synonyms & Antonyms */}
        {(def.s.length > 0 || def.a.length > 0) && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {def.s.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Synonyms
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {def.s.map((syn) => (
                      <span key={syn} className="text-sm bg-muted rounded-md px-2 py-1">
                        {syn}
                      </span>
                    ))}
                  </div>
                </div>
              )}
              {def.a.length > 0 && (
                <div className="rounded-2xl border border-border bg-card p-5">
                  <h3 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
                    Antonyms
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {def.a.map((ant) => (
                      <span key={ant} className="text-sm bg-muted rounded-md px-2 py-1">
                        {ant}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </section>
        )}

        <AdSlot slot="word-def-mid" format="horizontal" />

        {/* Anagrams */}
        {anagrams.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
            <h2 className="text-xl font-bold tracking-tight mb-3">
              Anagrams of <span className="uppercase">{word}</span>
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              Words using all the same letters as {word.toUpperCase()}:
            </p>
            <div className="flex flex-wrap gap-2">
              {anagrams.map((a, i) => (
                <Link
                  key={a}
                  href={`/words/${a}`}
                  className="px-3 py-1.5 rounded-md border border-border bg-card text-sm font-medium uppercase hover:border-primary hover:bg-accent transition-colors"
                >
                  {a}
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* Words you can make from these letters */}
        {subAnagrams.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6">
            <h2 className="text-xl font-bold tracking-tight mb-1">
              Words You Can Make from <span className="uppercase">{word}</span>
            </h2>
            <p className="text-sm text-muted-foreground mb-3">
              {subAnagrams.length}+ shorter words from these letters.{" "}
              <Link href={`/unscramble/${word}`} className="text-primary hover:underline">
                See all →
              </Link>
            </p>
            <div className="flex flex-wrap gap-2">
              {subAnagrams.map((entry, i) => (
                <WordTile key={entry.word} word={entry.word} score={entry.score} index={i} size="sm" />
              ))}
            </div>
          </section>
        )}

        {/* SEO content */}
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8">
          <article className="prose prose-slate dark:prose-invert max-w-none">
            <h2>About the Word <span className="uppercase">{word}</span></h2>
            <p>
              <strong className="uppercase">{word}</strong> is a {word.length}-letter English
              word{def.m[0] && (<> that functions as a <strong>{def.m[0][0].toLowerCase()}</strong></>)}.{" "}
              {def.m[0] && (<>It means: {def.m[0][1]} </>)}
              In Scrabble, {word.toUpperCase()} is worth{" "}
              <strong>{scrabbleScore} points</strong> using standard TWL tile values.
              In Words With Friends, it&apos;s worth <strong>{wwfScore} points</strong>.
            </p>
            <p>
              The letters in {word.toUpperCase()} can be rearranged to form{" "}
              <Link href={`/unscramble/${word}`} className="text-primary hover:underline">
                {totalWordCount} total words
              </Link>
              {anagrams.length > 0 && (
                <>, including {anagrams.length} perfect anagram{anagrams.length !== 1 ? "s" : ""}:{" "}
                {anagrams.map((a) => (
                  <Link key={a} href={`/words/${a}`} className="text-primary hover:underline uppercase">
                    {a}
                  </Link>
                )).reduce((acc, el, i) => i === 0 ? [el] : [...acc, ", ", el], []) as React.ReactNode}</>
              )}.
              The highest-scoring word from these letters is worth{" "}
              <strong>{maxScore} points</strong> in Scrabble.
            </p>
            <h3>Word Facts</h3>
            <ul>
              <li><strong>Length:</strong> {word.length} letters</li>
              <li><strong>Scrabble score:</strong> {scrabbleScore} points (TWL)</li>
              <li><strong>Words With Friends score:</strong> {wwfScore} points</li>
              <li><strong>Vowels:</strong> {(word.match(/[aeiou]/g) || []).length}</li>
              <li><strong>Consonants:</strong> {(word.match(/[bcdfghjklmnpqrstvwxyz]/g) || []).length}</li>
              {def.s.length > 0 && <li><strong>Synonyms:</strong> {def.s.slice(0, 5).join(", ")}</li>}
              {def.a.length > 0 && <li><strong>Antonyms:</strong> {def.a.slice(0, 3).join(", ")}</li>}
            </ul>
            <h3>How to Use {word.toUpperCase()} in Word Games</h3>
            <ul>
              <li>
                <strong>Scrabble:</strong> {word.toUpperCase()} scores {scrabbleScore} points. Look for
                bonus squares (Triple Letter, Triple Word) to multiply the score.
              </li>
              <li>
                <strong>Words With Friends:</strong> {word.toUpperCase()} scores {wwfScore} points —
                {" "}{wwfScore > scrabbleScore ? "more" : "less"} than in Scrabble due to different tile values.
              </li>
              <li>
                <strong>Wordle:</strong> If {word.toUpperCase()} has {word.length} letters, it could be a valid
                {" "}Wordle {word.length === 5 ? "answer" : "guess"}.
              </li>
              <li>
                <strong>Anagrams:</strong> Use our{" "}
                <Link href="/anagram-solver" className="text-primary hover:underline">Anagram Solver</Link>{" "}
                to find all anagrams of {word.toUpperCase()}.
              </li>
            </ul>
          </article>
        </section>

        {/* Related words */}
        {relatedWords.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
            <h2 className="text-xl font-bold tracking-tight mb-4">Related Words</h2>
            <div className="flex flex-wrap gap-2">
              {relatedWords.map((w) => (
                <Link
                  key={w}
                  href={`/words/${w}`}
                  className="px-3 py-1.5 rounded-md border border-border bg-card text-sm font-medium hover:border-primary hover:bg-accent transition-colors"
                >
                  {w}
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>
      {getContentFooter()}
    </>
  );
}
