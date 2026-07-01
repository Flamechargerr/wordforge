import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { WordTile } from "@/components/word-tools/word-tile";
import { AdSlot } from "@/components/word-tools/ad-slot";
import {
  getWordsEndingWithBuild,
  loadBuildDictionary,
} from "@/lib/wordforge/build-dictionary";
import { calculateScrabbleScore } from "@/lib/wordforge/scrabble";

const SUFFIXES = [
  "ing", "ed", "ly", "er", "est", "tion", "sion", "ness", "ment", "able",
  "ible", "ous", "ious", "al", "ial", "ic", "ive", "ful", "less", "y",
  "ize", "ise", "ify", "ate", "ity", "ist", "ism", "ant", "ent", "ure",
];

export function generateStaticParams() {
  return SUFFIXES.map((suffix) => ({ suffix }));
}

export function generateMetadata({
  params,
}: {
  params: Promise<{ suffix: string }>;
}): Promise<Metadata> {
  return params.then(({ suffix }) => {
    const s = suffix.toLowerCase();
    const dict = loadBuildDictionary();
    const count = dict.wordList.filter((w) => w.endsWith(s) && w.length > s.length).length;
    return {
      title: `Words Ending with -${s} — ${count.toLocaleString()} Words | WordForge`,
      description: `Find all English words ending with -${s}. ${count.toLocaleString()} words listed with Scrabble scores. Perfect for crossword clues, vocabulary, and word games.`,
      alternates: { canonical: `/words-ending-with/${s}` },
      robots: { index: true, follow: true },
      openGraph: {
        title: `Words Ending with -${s} — ${count.toLocaleString()} Words`,
        description: `Browse ${count.toLocaleString()} English words ending with -${s} and their Scrabble scores.`,
        url: `https://wordforge.in/words-ending-with/${s}`,
        type: "website",
      },
    };
  });
}

export default async function WordsEndingWithPage({
  params,
}: {
  params: Promise<{ suffix: string }>;
}) {
  const { suffix: rawSuffix } = await params;
  const suffix = rawSuffix.toLowerCase();

  if (!SUFFIXES.includes(suffix)) notFound();

  const dict = loadBuildDictionary();
  const totalCount = dict.wordList.filter((w) => w.endsWith(suffix) && w.length > suffix.length).length;
  const words = getWordsEndingWithBuild(suffix, 200);

  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 sm:pt-14 pb-6">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Words Ending with -{suffix}</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Words Ending with <span className="text-primary">-{suffix}</span>
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            There are <strong className="text-foreground">{totalCount.toLocaleString()}</strong> English
            words ending with <strong>-{suffix}</strong> in our dictionary. Below are the first 200,
            sorted alphabetically with Scrabble scores.
          </p>
        </section>

        {/* Suffix navigation */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-6">
          <div className="flex flex-wrap gap-1.5">
            {SUFFIXES.map((s) => (
              <Link
                key={s}
                href={`/words-ending-with/${s}`}
                className={`px-3 h-8 rounded-md border text-sm font-medium flex items-center transition-colors ${
                  s === suffix
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-card border-border hover:bg-accent"
                }`}
              >
                -{s}
              </Link>
            ))}
          </div>
        </section>

        <AdSlot slot="words-ending-top" format="horizontal" />

        {/* Words */}
        <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 pb-8">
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
        </section>

        {/* SEO content */}
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
          <article className="prose prose-slate dark:prose-invert max-w-none">
            <h2>Words That End with -{suffix}</h2>
            <p>
              Looking for words that end with <strong>-{suffix}</strong>? Our dictionary contains{" "}
              <strong>{totalCount.toLocaleString()}</strong> English words ending with this suffix.
              The suffix <strong>-{suffix}</strong> is commonly used in English to form:
            </p>
            <SuffixExplanation suffix={suffix} />
            <p>
              Each word above shows its Scrabble tile score. Click any word to copy it to your
              clipboard. For more advanced filtering, use our{" "}
              <Link href="/word-finder" className="text-primary hover:underline">Word Finder</Link> tool.
            </p>
          </article>
        </section>
      </main>
      {getContentFooter()}
    </>
  );
}

function SuffixExplanation({ suffix }: { suffix: string }) {
  const explanations: Record<string, string[]> = {
    ing: ["Present participles of verbs (running, jumping, thinking)", "Gerunds (noun forms of verbs: swimming is fun)"],
    ed: ["Past tense of regular verbs (walked, jumped, talked)", "Past participles (has walked, had jumped)"],
    ly: ["Adverbs formed from adjectives (quickly → quickly, happy → happily)"],
    er: ["Comparative adjectives (bigger, faster, stronger)", "Agent nouns — one who does (teacher, runner, baker)"],
    est: ["Superlative adjectives (biggest, fastest, strongest)"],
    tion: ["Noun forms of verbs (create → creation, act → action)"],
    sion: ["Noun forms of verbs (comprehend → comprehension, decide → decision)"],
    ness: ["State of being (happy → happiness, dark → darkness)"],
    ment: ["Noun forms of verbs (develop → development, achieve → achievement)"],
    able: ["Adjectives meaning 'capable of' (capable, readable, enjoyable)"],
    ible: ["Adjectives meaning 'capable of' (visible, possible, incredible)"],
    ous: ["Adjectives meaning 'full of' (famous, dangerous, poisonous)"],
    ious: ["Adjectives meaning 'full of' (glorious, furious, curious)"],
    al: ["Adjectives relating to (natural, national, personal)"],
    ial: ["Adjectives relating to (social, industrial, partial)"],
    ic: ["Adjectives relating to (atomic, magnetic, organic)"],
    ive: ["Adjectives meaning 'tending to' (active, creative, effective)"],
    ful: ["Adjectives meaning 'full of' (beautiful, helpful, wonderful)"],
    less: ["Adjectives meaning 'without' (hopeless, useless, endless)"],
    y: ["Adjectives from nouns (rain → rainy, sun → sunny)"],
    ize: ["Verbs meaning 'to make' (modernize, realize, organize)"],
    ise: ["British spelling of -ize (modernise, realise, organise)"],
    ify: ["Verbs meaning 'to make' (simplify, clarify, amplify)"],
    ate: ["Verbs (create, celebrate, activate)", "Adjectives (fortunate, desperate)"],
    ity: ["Noun forms of adjectives (active → activity, real → reality)"],
    ist: ["Nouns meaning 'one who' (artist, scientist, tourist)"],
    ism: ["Nouns for beliefs/practices (capitalism, tourism, feminism)"],
    ant: ["Adjectives/Nouns (significant, assistant, brilliant)"],
    ent: ["Adjectives/Nouns (different, student, independent)"],
    ure: ["Noun forms (failure, pleasure, nature)"],
  };

  const items = explanations[suffix] || ["Various grammatical forms"];
  return (
    <ul>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}
