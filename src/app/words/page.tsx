import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { getWordDefinitionList } from "@/lib/wordforge/definitions";

export const metadata: Metadata = {
  title: "Word Dictionary — Browse 11,000+ English Words | WordForge",
  description:
    "Browse our dictionary of 11,000+ English words with definitions, Scrabble scores, anagrams, synonyms, and antonyms. Searchable by letter and length.",
  alternates: { canonical: "/words" },
  robots: { index: true, follow: true },
};

export default function WordsIndexPage() {
  const words = getWordDefinitionList();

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
      <main className="flex-1">
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Dictionary</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Word Dictionary
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            Browse {words.length.toLocaleString()} English words with definitions, Scrabble
            scores, anagrams, synonyms, and antonyms. Click any word for full details.
          </p>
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
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2">
                  {byLetter.get(letter)!.map((w) => (
                    <Link
                      key={w}
                      href={`/words/${w}`}
                      className="rounded-md border border-border bg-card px-3 py-2 text-sm font-medium hover:border-primary hover:bg-accent transition-colors uppercase"
                    >
                      {w}
                    </Link>
                  ))}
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
