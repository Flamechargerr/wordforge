import { getContentFooter } from "@/components/word-tools/content-footer";
import { upiId, upiLink } from "@/lib/wordforge/upi";
import { ToolRecommendation } from "@/components/printables/tool-recommendation";
import { MakerLinks } from "@/components/printables/shop";
import { SiteHeader } from "@/components/word-tools/site-header";
import { Solver } from "@/components/word-tools/solver";
import { WordFinder } from "@/components/word-tools/word-finder";
import { AnagramSolver } from "@/components/word-tools/anagram-solver";
import { WordleHelper } from "@/components/word-tools/wordle-helper";
import { ScrabbleChecker } from "@/components/word-tools/scrabble-checker";
import { BrowseSection } from "@/components/word-tools/browse-section";

import { SeoContentSection } from "@/components/word-tools/seo-content";
import { AdSlot } from "@/components/word-tools/ad-slot";

import { WordOfDay } from "@/components/word-tools/word-of-day";
import {
  Zap,
  Trophy,
  BookOpen,
  Shield,
  Heart,
  Sparkles,
  ArrowRight,
  ChevronRight,
} from "lucide-react";

const TOOLS = [
  { id: "unscrambler", label: "Unscrambler", desc: "Find every word from your letters" },
  { id: "word-finder", label: "Word Finder", desc: "Search by prefix, suffix, contains, length" },
  { id: "anagram", label: "Anagrams", desc: "Perfect anagram matches only" },
  { id: "wordle", label: "Wordle Helper", desc: "Live 5-letter word filtering" },
  { id: "scrabble", label: "Scrabble Score", desc: "Tile scores for Scrabble & WWF" },
  { id: "crossword", href: "/crossword-solver/", label: "Crossword Solver", desc: "Find words from letter patterns" },
  { id: "word-counter", href: "/word-counter/", label: "Word Counter", desc: "Count words, characters, reading time" },
  { id: "jumble", href: "/jumble-solver/", label: "Jumble Solver", desc: "Unjumble newspaper puzzles" },
];

// Visible questions and FAQPage markup use the same answers.
const FAQS = [
  {
    q: "How do I unscramble letters?",
    a: "Enter 2–12 tiles in the rack. Choose Length to see the longest matches first, Score for the highest base tile totals or A–Z to check a spelling.",
  },
  {
    q: "How do I use a blank tile?",
    a: "Enter ? or * for each blank. With ?AT you can make CAT, BAT or HAT. The blank scores zero, so each of those plays scores two before board bonuses.",
  },
  {
    q: "What if I need to use every letter?",
    a: "Choose Anagrams. For example, LISTEN can become SILENT or TINSEL. The rack solver also finds shorter words such as LENT.",
  },
  {
    q: "How do I find words with a prefix or suffix?",
    a: "In Word Finder, enter RE under Starts with and ING under Ends with. Set both lengths to seven to find words such as READING. Contains looks for a single unbroken sequence.",
  },
  {
    q: "Can WordForge help me solve crossword puzzles?",
    a: "Yes. Use the Crossword Solver and enter known letters in position, with _ for blanks. For example, _A_I_ finds five-letter words with A second and I fourth.",
  },
  {
    q: "Which dictionary does WordForge use?",
    a: "The default ENABLE list has 172,823 entries. The rack solver also offers Extended English with 359,039 entries, including names and abbreviations. For tournament play, check the list specified by your event.",
  },
  {
    q: "Can I compare Scrabble and Words With Friends scores?",
    a: "Open Filters and switch on WWF scoring to change the tile values. The solver shows one scoring system at a time. Check your board for bonus squares and crossing words.",
  },
  {
    q: "Is WordForge free?",
    a: "All online tools, daily puzzles, sample sheets and puzzle makers are free without an account. Ready-made printable packs are optional purchases.",
  },
  {
    q: "Can I play offline?",
    a: "Open the homepage, Word Unscrambler or Practice online first and let it finish loading. These pages can reopen offline if your browser keeps the cached files. Other pages and new downloads need a connection.",
  },
  {
    q: "What does WordForge save?",
    a: "Rack searches run in your browser. Daily Scramble saves progress and scores locally. To erase them, open Practice, expand Score history & saved data and choose Clear game history. See Privacy for details about cookies and advertising.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Hero />
        <ToolSections />
        <section className="mx-auto max-w-4xl px-4 py-5">
          <h2 className="text-2xl font-bold mb-3">Make a puzzle to print</h2>
          <MakerLinks />
          <a className="mr-5 mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline" href="/worksheets/">Free vocabulary worksheets with answers →</a>
          <a className="mr-5 mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline" href="/word-ladder/#printable-ladders">Print six free word ladders</a>
          <a href="/store/" className="mt-4 inline-block font-semibold text-primary underline">Browse printable packs and free samples →</a>
        </section>
        <ToolRecommendation canonical="/" />
        <div className="mx-auto max-w-3xl px-4 pt-5 sm:px-6 lg:px-8 print:hidden">
          <details className="rounded-xl border border-border bg-card px-4 text-sm">
            <summary className="cursor-pointer py-4 font-semibold text-primary focus-visible:outline-2">
              Enjoyed the free tools? Leave an optional UPI tip
            </summary>
            <div className="flex flex-col items-start gap-4 pb-5 sm:flex-row sm:items-center">
              <img src="/support-upi.png" width="180" height="180" loading="lazy" alt="Scan to tip WordForge via UPI" />
              <div className="space-y-3">
                <p>Choose any amount for a one-time tip. All tools stay free. This does not buy a printable pack or start a subscription.</p>
                <p>Check the recipient in your UPI app before paying. Only proceed if it matches Anamay Tripathy at <strong className="break-all">{upiId}</strong>.</p>
                <a className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2" href={upiLink("WordForge tip")}>Choose amount in UPI app</a>
              </div>
            </div>
          </details>
        </div>
        <AdSlot slot="after-tools" format="horizontal" />
        <FeaturesSection />
        <HowItWorks />

        <SeoContentSection />
        <WordOfDay />
        <BrowseWordsSection />
        <a className="block mx-auto max-w-4xl p-6 text-primary underline font-semibold" href="/blog/rack-workshop/">Five hands-on drills for word game night →</a>
        <BlogTeaser />
        <FaqSection />
        <AdSlot slot="above-footer" format="horizontal" />
      </main>
      {getContentFooter()}
    </>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent dark:from-emerald-500/10" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 h-72 w-[800px] bg-gradient-to-r from-emerald-500/10 to-cyan-500/10 blur-3xl rounded-full" />
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-5 sm:pt-10 pb-4">
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground mb-3">
            <Sparkles className="h-3 w-3 text-primary" />
            <span>172,823 entries · Free tools · No login</span>
          </div>
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-extrabold tracking-tight">
            Word <span className="gradient-text">Unscrambler</span> &amp; Word Finder
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Enter 2–12 tiles. Use ? for a blank.
          </p>
        </div>

        <div className="hidden sm:flex sm:flex-wrap justify-center gap-2 mb-3">
          {TOOLS.map((t) => (
            <a
              key={t.id}
              href={t.href ?? `#${t.id}`}
              className="group inline-flex min-h-11 justify-center items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary hover:bg-accent transition-colors"
            >
              {t.label}
              <ChevronRight className="h-3.5 w-3.5 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

function ToolSections() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 flex flex-col gap-12 sm:gap-20 pb-8">
      <ToolSection
        id="unscrambler"
        eyebrow="Rack solver"
        title="Word Unscrambler"
        description="Type your scrambled letters and see matching words from your chosen list. Use ? or * for wildcards. Filter by prefix, suffix, contains, or length."
      >
        <Solver autoFocus={false} />
      </ToolSection>

      <div className="-mt-10 sm:-mt-14">
        <details className="sm:hidden">
          <summary className="min-h-11 cursor-pointer py-3 font-semibold">More word tools</summary>
          <div className="grid grid-cols-2 gap-2">{TOOLS.slice(1).map(t =>
            <a key={t.id} className="flex min-h-11 items-center justify-center rounded-xl border text-center text-sm" href={t.href ?? `#${t.id}`}>{t.label}</a>)}</div>
        </details>
        <a className="inline-flex min-h-11 items-center font-semibold text-primary underline" href="/tools/">Explore 10 free tools for writing and puzzles →</a>
        <nav aria-label="Practice puzzles" className="mx-auto grid max-w-4xl gap-2 py-2 sm:grid-cols-2">
          <a href="/practice/" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-950 px-6 py-5 text-white hover:bg-emerald-900">
            <span><strong className="block text-xl">Daily word scramble</strong>Three clues a day. Share a score with friends.</span>
            <span className="rounded-full bg-lime-200 px-4 py-2 font-semibold text-emerald-950">Play free →</span>
          </a>
          <a href="/word-ladder/" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-lime-100 px-6 py-5 text-emerald-950 hover:bg-lime-200">
            <span><strong className="block text-xl">Daily word ladder</strong>Change one letter at a time to reach the target.</span>
            <span className="rounded-full bg-emerald-950 px-4 py-2 font-semibold text-white">Climb today’s ladder →</span>
          </a>
        </nav>
      </div>
      <ToolSection
        id="word-finder"
        eyebrow="Pattern Search"
        title="Word Finder"
        description="Find words that match a pattern. Filter by starting letter, ending, contained letters, and length — without needing an input rack."
      >
        <WordFinder />
      </ToolSection>

      <ToolSection
        id="anagram"
        eyebrow="Perfect Anagrams"
        title="Anagram Solver"
        description="Find words that use exactly the same letters as your input — perfect for crossword clues, anagram puzzles, and wordplay."
      >
        <AnagramSolver />
      </ToolSection>

      <ToolSection
        id="wordle"
        eyebrow="5-Letter Word Hints"
        title="Wordle Helper"
        description="Enter your guesses with their colors. WordForge shows every 5-letter word that still fits, plus the best next guesses for maximum elimination."
      >
        <WordleHelper />
      </ToolSection>

      <ToolSection
        id="scrabble"
        eyebrow="Tile Calculator"
        title="Scrabble Score Checker"
        description="Type any word to see its Scrabble and Words With Friends tile value, plus a visual breakdown of each letter's score."
      >
        <ScrabbleChecker />
      </ToolSection>
    </div>
  );
}

function ToolSection({
  id,
  eyebrow,
  title,
  description,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-20">
      <div className={id === "unscrambler" ? "sr-only" : "mb-6"}>
        <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">{eyebrow}</div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
        <p className="mt-2 text-muted-foreground max-w-2xl leading-relaxed">{description}</p>
      </div>
      <div className="rounded-2xl border border-border bg-card/60 p-4 sm:p-6 shadow-sm">
        {children}
      </div>
    </section>
  );
}

function FeaturesSection() {
  const features = [
    {
      icon: Zap,
      title: "Lightning Fast",
      desc: "Words appear in real-time as you type — no search button, no server round-trip.",
    },
    {
      icon: Trophy,
      title: "Dual Scoring",
      desc: "Switch between Scrabble and Words With Friends scores to compare base tile values.",
    },
    {
      icon: BookOpen,
      title: "172,823 Words",
      desc: "ENABLE is a game vocabulary for practice. Check your edition for tournament eligibility.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      desc: "Rack searches run locally. Read our privacy policy for advertising details.",
    },
    {
      icon: Heart,
      title: "Truly Free",
      desc: "Online tools are free without signup. Printable packs are sold separately.",
    },
    {
      icon: Sparkles,
      title: "Five Tools In One",
      desc: "Unscrambler, Word Finder, Anagram Solver, Wordle Helper, and Scrabble Score Checker — all in one tab.",
    },
  ];

  return (
    <section id="features" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Why WordForge?</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          Built by people who actually play word games. No bloat, no dark patterns, no slow load times.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="rounded-2xl border border-border bg-card p-6 hover:border-primary/40 transition-colors"
            style={{ animationDelay: `${i * 50}ms` }}
          >
            <div className="h-11 w-11 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-4">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="font-bold text-base mb-1.5">{f.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      n: "1",
      title: "Type your letters",
      desc: "Enter up to 12 scrambled letters into the unscrambler. Add ? or * for blank tiles (wildcards).",
    },
    {
      n: "2",
      title: "Browse & filter results",
      desc: "Words appear instantly, grouped by length. Filter by prefix, suffix, contains, or minimum length. Sort by length, score, or alphabetically.",
    },
    {
      n: "3",
      title: "Copy & play",
      desc: "Click any word tile to copy it to your clipboard. Paste it directly into Scrabble, Words With Friends, or your puzzle of choice.",
    },
  ];

  return (
    <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">How to Use WordForge</h2>
        <p className="mt-3 text-muted-foreground">Three steps to find your next great word.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        {steps.map((s, i) => (
          <div key={s.n} className="relative">
            <div className="flex items-center gap-3 mb-3">
              <span className="h-9 w-9 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-sm">
                {s.n}
              </span>
              {i < steps.length - 1 && (
                <ArrowRight className="hidden sm:block h-4 w-4 text-muted-foreground/40 absolute -right-3 top-2.5" />
              )}
            </div>
            <h3 className="font-bold text-lg mb-1.5">{s.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function BrowseWordsSection() {
  return (
    <section id="browse" className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Browse the Dictionary</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          Explore 172,823 English words by starting letter, ending suffix, or length. Useful for crossword clues, vocabulary building, and word games.
        </p>
      </div>
      <div className="rounded-2xl border border-border bg-card/60 p-4 sm:p-6">
        <BrowseSection />
      </div>
    </section>
  );
}

function BlogTeaser() {
  const posts = [
    {
      slug: "how-to-unscramble-words",
      title: "How to Unscramble Words: A Complete Strategy Guide",
      desc: "Master the art of anagram solving. Learn how to spot common patterns, use letter frequency to your advantage, and find the longest words from any rack.",
      tag: "Strategy",
    },
    {
      slug: "highest-scoring-scrabble-words",
      title: "Ten high-scoring Scrabble words explained",
      desc: "Check ten letter sums and try a two-way X on a premium square.",
      tag: "Scrabble",
    },
    {
      slug: "wordle-strategy",
      title: "Wordle Strategy: The Best Starting Words and Why",
      desc: "Why words like CRANE, SLATE, and ADIEU consistently rank as the best openers. The math behind information-theoretic Wordle solving.",
      tag: "Wordle",
    },
    {
      slug: "two-letter-scrabble-words",
      title: "Two-Letter Scrabble Words and Parallel Plays",
      desc: "Practice short words and check your game edition. These short words are essential for parallel plays and using tight board spaces.",
      tag: "Reference",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Word Game Strategy</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          Guides, tips, and reference articles to help you win at Scrabble, Words With Friends, Wordle, and more.{" "}
          <a href="/blog/" className="text-primary underline">View all articles →</a>
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {posts.map((p) => (
          <a
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="block rounded-2xl border border-border bg-card p-5 hover:border-primary/40 hover:shadow-sm transition-all"
          >
            <span className="inline-block text-xs font-semibold uppercase tracking-wider text-primary bg-primary/10 rounded-full px-2 py-0.5 mb-3">
              {p.tag}
            </span>
            <h3 className="font-bold text-base mb-2 leading-snug">{p.title}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">{p.desc}</p>
            <span className="text-xs text-primary font-medium mt-3 inline-block">Read more →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

function FaqSection() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section id="faq" className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Frequently Asked Questions</h2>
        <p className="mt-3 text-muted-foreground">Quick answers about solving, scoring and saving your progress.</p>
      </div>
      <div className="space-y-3">
        {FAQS.map((f) => (
          <details
            key={f.q}
            className="group rounded-xl border border-border bg-card px-5 py-4 [&_summary]:list-none"
          >
            <summary className="flex items-center justify-between gap-4 min-h-11 cursor-pointer font-semibold">
              {f.q}
              <ChevronRight className="h-4 w-4 text-muted-foreground group-open:rotate-90 transition-transform flex-shrink-0" />
            </summary>
            <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
