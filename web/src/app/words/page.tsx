import { DefinitionLookup } from "@/components/word-tools/definition-lookup";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { getPublishedDefinitionWords } from "@/lib/wordforge/definitions";

export const metadata: Metadata = {
  title: "Word Dictionary — Browse 7,500 English Words",
  description:
    "Browse our dictionary of 7,500 English words with definitions, Scrabble scores, anagrams, synonyms, and antonyms. Browse by initial letter.",
  alternates: { canonical: "/words" },
  robots: { index: true, follow: true },
};

export default function WordsIndexPage() {
  const words = getPublishedDefinitionWords();

  // Group by first letter
  const byLetter = new Map<string, string[]>();
  for (const w of words) {
    const letter = w[0];
    const existing = byLetter.get(letter) ?? [];
    existing.push(w);
    byLetter.set(letter, existing);
  }
  const letters = [...byLetter.keys()].sort();

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Dictionary</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Word Dictionary
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Browse {words.length.toLocaleString()} entries from A to NAVEL with definitions, Scrabble
            scores, anagrams, synonyms, and antonyms. Click any word for full details.
          </p>
          <DefinitionLookup />
        </section>

        {/* Letter navigation */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-6">
          <div className="sticky top-14 z-10 bg-background/80 backdrop-blur-md py-3 border-b border-border">
            <div className="flex flex-wrap gap-1.5">
              {letters.map((l) => (
                <a
                  key={l}
                  href={`#${l}`}
                  className="h-8 w-8 rounded-md border border-border bg-card font-bold text-sm uppercase flex items-center justify-center hover:bg-accent transition-colors"
                >
                  {l}
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Words by letter */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="space-y-10">
            {letters.map((letter) => (
              <div key={letter} id={letter} className="scroll-mt-28">
                <h2 className="text-2xl font-bold mb-3">
                  Words Starting with {letter.toUpperCase()}
                  <span className="text-sm font-normal text-muted-foreground ml-2">
                    ({byLetter.get(letter)!.length.toLocaleString()} words)
                  </span>
                </h2>
                <div className="word-directory">
                  {byLetter.get(letter)!.map(w => <a key={w} href={`/words/${w}/`}>{w}</a>)}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
      {getContentFooter()}
    </>
  );
}
