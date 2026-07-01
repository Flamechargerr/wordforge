import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata: Metadata = {
  title: "About WordForge — Free Word Unscrambler & Anagram Solver",
  description:
    "Learn about WordForge — a fast, free, privacy-first word unscrambler and anagram solver. Built for Scrabble players, Words With Friends users, Wordle fans, and crossword enthusiasts.",
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
};

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          About WordForge
        </h1>
        <p className="text-muted-foreground mb-8">
          The fastest, cleanest word unscrambler on the internet.
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <h2 className="text-xl font-semibold mt-8 mb-3">Our Mission</h2>
          <p>
            WordForge was built with a single goal: to be the fastest, most beautiful
            word unscrambler on the internet. We were tired of bloated word tool
            websites cluttered with pop-ups, autoplaying videos, and sluggish server
            requests. So we built something better — a tool that runs entirely in your
            browser, returns results in under 100 milliseconds, and respects your
            privacy.
          </p>
          <p>
            Whether you&apos;re playing Scrabble, Words With Friends, Wordle, or solving
            an anagram puzzle in the Sunday newspaper, WordForge helps you find every
            valid word from your letters instantly. No more slow page reloads, no more
            awkward mobile interfaces, no more paywalls.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">How It Works</h2>
          <p>
            WordForge uses a sorted-key (signature) algorithm. Every word in our
            370,000+ word dictionary is pre-indexed by its letters sorted alphabetically
            — so &quot;listen&quot;, &quot;silent&quot;, and &quot;tinsel&quot; all share
            the signature &quot;eilnst&quot;. When you type letters, we generate every
            possible subset of your input via bitmask iteration, look up each
            subset&apos;s signature in O(1) time, and return all matches. The whole
            solver runs in your browser — no server round-trips, no tracking, no delay.
          </p>
          <p>
            The dictionary is loaded once (about 2.3 MB gzipped) and cached for your
            entire session. After the first load, the solver works even without an
            internet connection.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Five Tools In One</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Word Unscrambler</strong> — Find every valid word from your
              scrambled letters. Supports wildcards (? or *), filters (prefix, suffix,
              contains, length), and sorting by length, score, or alphabetically.
            </li>
            <li>
              <strong>Word Finder</strong> — Search the dictionary by pattern (prefix,
              suffix, contains, length) without needing a letter rack. Perfect for
              crossword clues and word puzzles.
            </li>
            <li>
              <strong>Anagram Solver</strong> — Find words that use exactly the same
              letters as your input. Perfect for anagram puzzles and wordplay.
            </li>
            <li>
              <strong>Wordle Helper</strong> — Enter your guesses with their color
              states and we filter all valid 5-letter words live, plus rank the best
              next guesses for maximum letter elimination.
            </li>
            <li>
              <strong>Scrabble Score Checker</strong> — Type any word to see its
              Scrabble (TWL) and Words With Friends tile value, with a visual breakdown
              of each letter&apos;s score.
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">Privacy First</h2>
          <p>
            Your letters never leave your device. WordForge does not send your inputs to
            any server — the entire solver runs client-side in your browser. We do not
            use invasive tracking pixels, fingerprinting, or sell your data to third
            parties. See our{" "}
            <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>{" "}
            for full details.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">The Dictionary</h2>
          <p>
            WordForge&apos;s dictionary contains 359,039 unique English words sourced
            from the public-domain{" "}
            <a
              href="https://github.com/dwyl/english-words"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              english-words
            </a>{" "}
            list. This includes Scrabble-valid words, common vocabulary, and proper
            nouns. The dictionary is in the public domain.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Contact</h2>
          <p>
            Have feedback, found a bug, or want to request a feature? Visit our{" "}
            <a href="/contact" className="text-primary hover:underline">contact page</a>.
            We read every message.
          </p>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
