import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { WordTile } from "@/components/word-tools/word-tile";
import { AdSlot } from "@/components/word-tools/ad-slot";
import {
  getWordDefinition,
  getPublishedDefinitionWords,
} from "@/lib/wordforge/definitions";
import {
  solveBuild,
  getAnagramsBuild,
  isValidWordBuild,
} from "@/lib/wordforge/build-dictionary";
import { calculateScrabbleScore, calculateWWFScore } from "@/lib/wordforge/scrabble";
import { POPULAR_UNSCRAMBLE_WORDS } from "@/lib/wordforge/build-dictionary";

// Short glosses benefit from context, especially words with similar spellings.
const usage = new Map([
  ["abed", "By the time the ferry reached the island, the children were already abed."],
  ["abhor", "I abhor waste, so I use the backs of old score sheets for practice."],
  ["abrade", "Grains of sand trapped under the door can abrade the wooden floor."],
  ["adjoin", "The two classrooms adjoin each other and share a folding wall."],
  ["admix", "Admix a little blue pigment with the yellow to make green."],
  ["adore", "My neighbours adore the little garden behind their flat."],
  ["advisory", "The panel has an advisory role. The council makes the final decision."],
  ["again", "Read the clue again and listen for a second meaning."],
  ["ago", "The last bus left ten minutes ago."],
  ["agog", "The audience was agog as the magician opened the box."],
  ["ajar", "She left the door ajar so the cat could slip through."],
  ["amble", "We had time to amble along the river before lunch."],
  ["annum", "The orchard produces about two tonnes of pears per annum."],
]);

const published = new Set(getPublishedDefinitionWords());
// Index one-letter substitutions once per build worker.
const patterns = new Map<string, string[]>();
const mask = (word: string, i: number) => word.slice(0, i) + "_" + word.slice(i + 1);
for (const word of published) {
  for (let i = 0; i < word.length; i++) {
    const key = mask(word, i);
    const group = patterns.get(key) ?? [];
    group.push(word);
    patterns.set(key, group);
  }
}

const racks = new Set(POPULAR_UNSCRAMBLE_WORDS);
function solveUrl(word: string) {
  return racks.has(word) ? `/unscramble/${word}/` : `/unscramble/#letters=${word}`;
}

export function generateStaticParams() {
  // Cloudflare Pages limits total deployment files to 20,000.
  // NextJS exports 2 files per page, so we pre-render 7,500 words to stay safely under the limit.
  return getPublishedDefinitionWords().map((word) => ({ word }));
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
      title: `${w.toUpperCase()} — Definition, Scrabble Score & Anagrams`,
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
  const shorter = allWords.filter(entry => entry.word.length < word.length);
  const subAnagrams = shorter.slice(0, 20);
  const best = shorter.reduce<typeof shorter[number] | undefined>((top, entry) =>
    !top || entry.score > top.score ? entry : top, undefined);
  const hooks = [..."abcdefghijklmnopqrstuvwxyz"].flatMap(letter => [letter + word, word + letter])
    .filter(isValidWordBuild);

  const isValid = isValidWordBuild(word);

  const neighbors = [...word].flatMap((_, i) =>
    (patterns.get(mask(word, i)) ?? []).filter(other => other !== word && isValidWordBuild(other))
  ).slice(0, 5);

  // Related words (share letters)
  const relatedWords = [...racks]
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
    "@type": "DefinedTerm",
    name: word,
    url: `https://wordforge.in/words/${word}/`,
    description: def.m.map(([part, meaning]) => `${part} — ${meaning}`).join(". "),
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(defJsonLd) }} />

        {/* Hero */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a>
            <span className="mx-1.5">/</span>
            <a href="/words/" className="hover:text-foreground">Dictionary</a>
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
              <span className="text-xs font-medium text-emerald-800 dark:text-emerald-300 bg-emerald-500/10 rounded-full px-2 py-0.5">
                In the WordForge list
              </span>
            ) : (
              <span className="text-xs font-medium text-amber-900 dark:text-amber-300 bg-amber-500/10 rounded-full px-2 py-0.5">
                Outside the solver list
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
            {usage.has(word) && <p><strong>In a sentence</strong> · {usage.get(word)}</p>}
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
                <a
                  key={a}
                  href={published.has(a) ? `/words/${a}/` : solveUrl(a)}
                  className="px-3 py-1.5 rounded-md border border-border bg-card text-sm font-medium uppercase hover:border-primary hover:bg-accent transition-colors"
                >
                  {a}
                </a>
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
              Showing {subAnagrams.length} of {shorter.length} shorter words from these letters.{" "}
              <a href={solveUrl(word)} className="text-primary hover:underline">
                See all →
              </a>
            </p>
            <div className="flex flex-wrap gap-2">
              {subAnagrams.map((entry, i) => (
                <WordTile key={entry.word} word={entry.word} score={entry.score} index={i} size="sm" />
              ))}
            </div>
          </section>
        )}

        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6 space-y-3">
          <h2 className="text-xl font-bold">Play with {word.toUpperCase()}</h2>
          <p>Sorted rack <strong className="font-mono tracking-widest">{[...word].sort().join("").toUpperCase()}</strong>.
            {" "}Count each repeated letter before spending a blank.</p>
          {best && <details className="rounded-xl border p-4">
            <summary className="cursor-pointer font-medium">Can you score {best.score} points using fewer letters?</summary>
            <p className="mt-3">One best play by tile value is <strong>{best.word.toUpperCase()}</strong>.
              {" "}{[...best.word].map(l => calculateScrabbleScore(l)).join(" + ")} = {best.score}. Board bonuses and blanks change the score.</p>
          </details>}
          {hooks.length > 0 && <p>Extend with one tile at either end: <strong>{[...new Set(hooks)].join(", ").toUpperCase()}</strong>.</p>}
          <p className="text-sm text-muted-foreground">These examples use the WordForge list. Check your game dictionary for eligible plays, especially names and abbreviations.</p>
          <a className="text-primary underline" href="/blog/rack-workshop/">Practice tile placement and vocabulary</a>
        </section>

        {neighbors.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-6 space-y-3">
            <h2 className="text-xl font-bold">Change one letter in {word.toUpperCase()}</h2>
            <p>Keep the other letters in place. Use each definition as a clue, then reveal the next word.</p>
            {neighbors.map(other => (
              <details key={other} className="border-b pb-3">
                <summary className="cursor-pointer">{getWordDefinition(other)?.m[0][1]}</summary>
                <a className="mt-2 inline-block font-bold text-primary underline" href={`/words/${other}/`}>
                  {other.toUpperCase()} · {calculateScrabbleScore(other)} base points
                </a>
              </details>
            ))}
          </section>
        )}

        {/* Related words */}
        {relatedWords.length > 0 && (
          <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
            <h2 className="text-xl font-bold tracking-tight mb-4">Related racks</h2>
            <div className="flex flex-wrap gap-2">
              {relatedWords.map((w) => (
                <a
                  key={w}
                  href={solveUrl(w)}
                  className="px-3 py-1.5 rounded-md border border-border bg-card text-sm font-medium hover:border-primary hover:bg-accent transition-colors"
                >
                  {w}
                </a>
              ))}
            </div>
          </section>
        )}
      </main>
      {getContentFooter()}
    </>
  );
}
