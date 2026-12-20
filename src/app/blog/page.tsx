import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";

export const metadata: Metadata = {
  title: "Word Game Strategy Blog — Scrabble, Wordle & More",
  description:
    "In-depth guides on Scrabble strategy, Wordle starting words, Words With Friends tips, anagram solving, and more. Learn to win at every word game.",
  alternates: { canonical: "/blog" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Word Game Strategy Blog | WordForge",
    description:
      "In-depth guides on Scrabble, Wordle, Words With Friends, anagrams, and word game strategy.",
    url: "https://wordforge.in/blog",
    type: "website",
  },
};

const POSTS = [
  { slug: "q-words-without-u", title: "Playing Q without a U", excerpt: "Study QI, QAT and other short options before your next game. Check your edition for eligibility.", tag: "Scrabble", readTime: "4 min read", date: "2026-07-01" },
  { slug: "rack-workshop", title: "Five drills for your next game night", excerpt: "Try cross-scoring, repeated letters, anagram traps, vocabulary recall and a crossword challenge.", tag: "Practice", readTime: "15 min practice", date: "2026-12-20" },
  {
    slug: "how-to-unscramble-words",
    title: "How to Unscramble Words: A Complete Strategy Guide",
    excerpt:
      "Master the art of anagram solving. Learn how to spot common patterns, use letter frequency to your advantage, and find the longest words from any rack of letters.",
    tag: "Strategy",
    readTime: "8 min read",
    date: "2026-06-15",
  },
  {
    slug: "highest-scoring-scrabble-words",
    title: "The 10 Highest-Scoring Scrabble Words You Should Know",
    excerpt:
      "From OXYPHENBUTAZONE (1,778 points) to MUZJIKS (29 points), these are the words that win games. Memorize them and dominate your next match.",
    tag: "Scrabble",
    readTime: "6 min read",
    date: "2026-06-10",
  },
  {
    slug: "wordle-strategy",
    title: "Wordle Strategy: The Best Starting Words and Why",
    excerpt:
      "Why words like CRANE, SLATE, and ADIEU consistently rank as the best openers. The math behind information-theoretic Wordle solving.",
    tag: "Wordle",
    readTime: "7 min read",
    date: "2026-06-05",
  },
  {
    slug: "two-letter-scrabble-words",
    title: "Two-Letter Scrabble Words and Parallel Plays",
    excerpt:
      "Practice short words and check your game edition. These short words are essential for parallel plays and using tight board spaces.",
    tag: "Reference",
    readTime: "5 min read",
    date: "2026-05-28",
  },
  {
    slug: "words-with-friends-tips",
    title: "Words With Friends: 10 Tips to Win More Games",
    excerpt:
      "From tile management to defense strategy, these WWF tips will transform your game. Learn when to play defense, how to set up bingos, and when to swap tiles.",
    tag: "WWF",
    readTime: "6 min read",
    date: "2026-05-20",
  },
  {
    slug: "scrabble-strategy-guide",
    title: "The Complete Scrabble Strategy Guide: From Beginner to Expert",
    excerpt:
      "Everything you need to know to win at Scrabble: rack management, bingo hunting, defensive play, endgame strategy, and tournament tips.",
    tag: "Scrabble",
    readTime: "12 min read",
    date: "2026-05-15",
  },
];

// Deterministic date formatter — same output on server and client.
// Avoids hydration mismatch from locale-dependent toLocaleDateString.
const MONTHS = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

function formatDate(isoDate: string): string {
  const [year, month, day] = isoDate.split("-").map(Number);
  return `${MONTHS[month - 1]} ${day}, ${year}`;
}

export default function BlogIndex() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Blog</span>
          </nav>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            Word Game Strategy Blog
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            In-depth guides on Scrabble strategy, Wordle starting words, Words With
            Friends tips, anagram solving, and more. Learn to win at every word game.
          </p>
        </section>

        <AdSlot slot="blog-index-top" format="horizontal" />

        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {POSTS.map((post) => (
              <article
                key={post.slug}
                className="rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-sm transition-all flex flex-col"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full px-2 py-0.5">
                    {post.tag}
                  </span>
                  <span className="text-xs text-muted-foreground">{post.readTime}</span>
                </div>
                <h2 className="font-bold text-base mb-2 leading-snug">
                  <a href={`/blog/${post.slug}`} className="hover:text-primary transition-colors">
                    {post.title}
                  </a>
                </h2>
                <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 mb-4 flex-1">
                  {post.excerpt}
                </p>
                <div className="flex items-center justify-between text-xs text-muted-foreground pt-3 border-t border-border">
                  <time dateTime={post.date}>
                    {formatDate(post.date)}
                  </time>
                  <a
                    href={`/blog/${post.slug}`}
                    className="text-primary font-medium hover:underline"
                  >
                    Read →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      </main>
      {getContentFooter()}
    </>
  );
}
