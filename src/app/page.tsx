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
  { id: "crossword", label: "Crossword Solver", desc: "Find words from letter patterns" },
  { id: "word-counter", label: "Word Counter", desc: "Count words, characters, reading time" },
  { id: "jumble", label: "Jumble Solver", desc: "Unjumble newspaper puzzles" },
];

// Expanded FAQ — covers People Also Ask questions for long-tail SEO.
// Each Q&A is also rendered as JSON-LD FAQPage schema in the FAQ section.
const FAQS = [
  {
    q: "How do I unscramble words?",
    a: "Type your scrambled letters into the search bar at the top of this page. WordForge will instantly display every valid English word that can be formed from those letters, sorted by length and Scrabble score. You can use ? or * as wildcards for blank tiles, and apply filters like prefix, suffix, contains, or minimum length to narrow the results.",
  },
  {
    q: "What is a word unscrambler?",
    a: "A word unscrambler is a tool that takes a set of scrambled letters and finds every valid dictionary word that can be formed from those letters. It is commonly used by Scrabble players, Words With Friends users, crossword solvers, and puzzle enthusiasts to find words they may have missed and to identify the highest-scoring plays.",
  },
  {
    q: "How does WordForge unscramble words so fast?",
    a: "WordForge uses a sorted-key (signature) algorithm. Every word in our 370,000+ word dictionary is pre-indexed by its letters sorted alphabetically — so \"listen\", \"silent\", and \"tinsel\" all share the signature \"eilnst\". When you type letters, we generate every possible subset of your input (via bitmask iteration), look up each subset's signature in O(1) time, and return all matches. The whole thing runs in your browser in under 100 milliseconds, even for 12-letter inputs.",
  },
  {
    q: "Is WordForge free? Do I need to sign up?",
    a: "WordForge is 100% free with no signup, no paywall, and no account required. The entire solver runs client-side in your browser — your inputs never leave your device. We may display ads to keep the site free, but we never use invasive pop-ups, autoplaying videos, or full-screen overlays that disrupt your experience.",
  },
  {
    q: "Can I use WordForge for Scrabble and Words With Friends?",
    a: "Yes. Every result shows both the standard Scrabble (TWL) tile score and the Words With Friends tile score. Toggle between scoring systems using the WWF switch in the Filters panel. The scores differ because Words With Friends assigns different tile values (e.g., B is 4 in WWF vs 3 in Scrabble, H is 3 vs 4). For official tournament play, always verify words against your event's official word list.",
  },
  {
    q: "How do wildcards work in the unscrambler?",
    a: "Type ? or * in the input to represent a blank tile (wildcard). Wildcards can match any letter. For example, \"listen?\" will find all words that can be made from L, I, S, T, E, N plus one extra letter. You can use multiple wildcards (up to 15 total input characters). Wildcards are especially useful in Scrabble and Words With Friends when you have blank tiles in your rack.",
  },
  {
    q: "How many words does the WordForge dictionary contain?",
    a: "WordForge's dictionary contains 359,039 unique English words sourced from the public-domain english-words list. This includes Scrabble-valid words, common vocabulary, and proper nouns. The dictionary is loaded once (~2.3 MB gzipped) and cached for your entire session, so subsequent searches are instant.",
  },
  {
    q: "How does the Wordle Helper work?",
    a: "Enter your guesses and tap each letter to cycle through Gray (absent), Green (correct position), and Yellow (wrong position). WordForge filters all 5-letter words in real-time to show only candidates that match your constraints. The \"Best Next Guesses\" section ranks words by how many letters they would eliminate, helping you solve Wordle in fewer tries.",
  },
  {
    q: "What are the best Wordle starting words?",
    a: "The best Wordle starting words maximize letter elimination by including common letters (E, A, R, I, O, T, N, S, L) without repeating letters. Popular choices include CRANE, SLATE, ADIEU, RAISE, TRACE, and AUDIO. WordForge's Wordle Helper ranks words by letter frequency in the remaining candidate set, so it always suggests the optimal next guess based on your current constraints.",
  },
  {
    q: "What is an anagram?",
    a: "An anagram is a word formed by rearranging all the letters of another word, using each letter exactly once. For example, \"listen\" and \"silent\" are anagrams of each other. Anagrams are popular in word games, crossword puzzles, and cryptic clues. WordForge's anagram solver finds every perfect anagram of your input — words using exactly the same letters, no more, no less.",
  },
  {
    q: "How do I find words that start with a specific letter?",
    a: "Use the Word Finder tool below the unscrambler. Enter your desired starting letters in the \"Starts with\" field and click Search. You can combine filters — for example, words starting with \"re\", containing \"ar\", ending with \"ing\", and between 5 and 8 letters long. You can also browse all words starting with each letter of the alphabet in the Browse the Dictionary section.",
  },
  {
    q: "Does WordForge work offline?",
    a: "After the initial load, yes. The dictionary is cached in your browser's memory, so you can use the solver even without an internet connection (until you clear your browser cache or close the tab, depending on your browser's storage settings). This makes WordForge useful even when you're playing Scrabble or Wordle on a plane, in a subway, or anywhere without WiFi.",
  },
  {
    q: "Can I use WordForge on mobile?",
    a: "Absolutely. WordForge is designed mobile-first with large touch targets, a responsive layout, and no horizontal scrolling. Add it to your home screen for an app-like experience. The site works in any modern mobile browser including Chrome, Safari, Firefox, and Samsung Internet.",
  },
  {
    q: "What are the Scrabble tile values?",
    a: "Standard Scrabble (TWL) tile values are: A=1, B=3, C=3, D=2, E=1, F=4, G=2, H=4, I=1, J=8, K=5, L=1, M=3, N=1, O=1, P=3, Q=10, R=1, S=1, T=1, U=1, V=4, W=4, X=8, Y=4, Z=10. The highest-scoring single tiles are Q and Z (10 points each). Use the Scrabble Score Checker tool to see the total value of any word.",
  },
  {
    q: "Is using a word unscrambler cheating?",
    a: "It depends on the context. In casual play with friends, using a word unscrambler is generally considered unsporting if you don't disclose it. In tournament Scrabble or competitive Words With Friends, external aids are strictly prohibited. However, word unscramblers are excellent learning tools — use them to study patterns, expand your vocabulary, and review games after they're over to find plays you missed.",
  },
  {
    q: "What is the difference between an anagram and an unscrambled word?",
    a: "An anagram uses ALL the letters of the input exactly once — for example, \"listen\" and \"silent\" are anagrams because they both use L, I, S, T, E, N. An unscrambled word (or sub-anagram) uses a SUBSET of the input letters — so from \"listen\" you can also form \"list\", \"in\", \"ten\", and other shorter words. WordForge's Unscrambler finds all sub-anagrams, while the Anagram Solver finds only perfect anagrams that use every letter.",
  },
  {
    q: "How many 2-letter words are valid in Scrabble?",
    a: "The official Scrabble Tournament Word List (TWL) contains 107 valid two-letter words, including AA, AB, AD, AE, AG, AH, AI, AL, AM, AN, AR, AS, AT, AW, AX, AY, BA, BE, BI, BO, BY, DA, DE, DO, ED, EF, EH, EL, EM, EN, ER, ES, ET, EW, EX, FA, FE, GI, GO, HA, HE, HI, HM, HO, ID, IF, IN, IS, IT, JO, KA, KI, LA, LI, LO, MA, ME, MI, MM, MO, MU, MY, NA, NE, NO, NU, OD, OE, OF, OH, OI, OM, ON, OP, OR, OS, OW, OX, OY, PA, PE, PI, PO, QI, RE, SH, SI, SO, TA, TE, TI, TO, UG, UH, UM, UN, UP, US, UT, WE, WO, XI, XU, YA, YE, YO, ZA. These short words are essential for parallel plays and tight board positions.",
  },
  {
    q: "What are the highest-scoring Scrabble words?",
    a: "The theoretical maximum in Scrabble is OXYPHENBUTAZONE for 1,778 points (achieved in a single game in 1982). Realistic high-scoring plays include MUZJIKS (29 pts), CAZIQUE (28 pts), QUIXOTRY (82 pts with bonuses), and BENZOXYCAMPHOR (1,742 pts). For everyday play, focus on bingo words (7-letter words using all your tiles) that include high-value letters like Q, Z, J, X, and K. WordForge sorts results by score so you can always spot the highest-value play from your rack.",
  },
  {
    q: "Can WordForge help me solve crossword puzzles?",
    a: "Yes. Use the Word Finder tool and enter the letters you know as filters. For example, if a crossword clue is \"_A_I_\" (5 letters, with A in position 2 and I in position 4), set \"Contains\" to \"a\" and \"i\" separately, set the length to 5, and WordForge returns every matching word. For longer patterns, use the \"Starts with\" and \"Ends with\" filters to narrow further. This works for cryptic crosswords, American-style crosswords, and British cryptic clues alike.",
  },
  {
    q: "What dictionary does WordForge use? Is it the official Scrabble dictionary?",
    a: "WordForge uses the public-domain english-words list (359,039 words) which is broader than the official Scrabble TWL (Tournament Word List). This means WordForge may include words not valid in tournament Scrabble, and may miss some TWL-only words. For casual play, online Scrabble, and Words With Friends, our dictionary is more than sufficient. For official tournament play, always verify against the TWL or CSW (Collins Scrabble Words) list published by your tournament organizer.",
  },
  {
    q: "How do I find 5-letter words for Wordle?",
    a: "Use the Word Finder tool with the length set to 5 (and optionally set a starting letter or contains filter). WordForge returns all 5-letter words in our dictionary — useful for brainstorming Wordle guesses. For active Wordle games with color feedback, use the Wordle Helper tool instead: type your guess, click each letter to mark it green/yellow/gray, and WordForge filters down to only the remaining candidates, ranked by elimination power.",
  },
  {
    q: "What is a bingo in Scrabble?",
    a: "A bingo (also called a \"hook\") is when you use all 7 tiles in your rack in a single turn, earning a 50-point bonus on top of the word's regular score. Bingos are how top Scrabble players rack up 400+ point games. Common bingo stems (6-letter combinations that easily take a 7th letter for a bingo) include SATINE, SATIRE, TISANE, and RETAIN. Use WordForge to find every 7-letter word from your rack to spot bingos instantly.",
  },
  {
    q: "Why does WordForge show different scores for Scrabble vs Words With Friends?",
    a: "Words With Friends uses a different tile value distribution than Scrabble. Notable differences: B is 4 in WWF vs 3 in Scrabble, C is 4 vs 3, F is 4 vs 4 (same), G is 3 vs 2, H is 3 vs 4, K is 5 vs 5 (same), M is 4 vs 3, P is 4 vs 3, W is 4 vs 4 (same), Y is 4 vs 4 (same). WWF also awards 35 bonus points for using all tiles (vs Scrabble's 50). Toggle the WWF mode in the filters panel to see WWF-specific scores for every word.",
  },
  {
    q: "How accurate is the WordForge solver?",
    a: "The solver itself is 100% accurate — it returns every word in the dictionary that can be formed from your input letters. However, the dictionary (359,039 words from the public-domain english-words list) is broader than official Scrabble word lists. This means some returned words may not be valid in tournament play, and rare tournament-valid words might be missing. For casual play and learning, accuracy is excellent. For tournament Scrabble, cross-reference against TWL or CSW.",
  },
  {
    q: "Does WordForge store my searches or track what I type?",
    a: "No. WordForge's solver runs entirely in your browser — the letters you type never leave your device. We do not log searches, build user profiles, or use fingerprinting. Basic anonymous traffic data (page views, country-level location, browser type) is collected via Google Analytics in aggregate form only. See our Privacy Policy for full details on what little data we do collect and how it's used.",
  },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <nav aria-label="Practice puzzles" className="mx-auto max-w-4xl px-4 py-4">
          <a href="/practice/" className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-emerald-950 px-6 py-5 text-white hover:bg-emerald-900">
            <span><strong className="block text-xl">The anagram challenge</strong>Five racks, five clues. Can you crack them all?</span>
            <span className="rounded-full bg-lime-200 px-4 py-2 font-semibold text-emerald-950">Play free →</span>
          </a>
        </nav>
        <ToolSections />
        <AdSlot slot="after-tools" format="horizontal" />
        <FeaturesSection />
        <HowItWorks />

        <SeoContentSection />
        <WordOfDay />
        <BrowseWordsSection />
        <BlogTeaser />
        <FaqSection />
        <AdSlot slot="above-footer" format="horizontal" />
      </main>
      <SiteFooter />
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

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-12 sm:pt-20 pb-8">
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1 text-xs font-medium text-muted-foreground mb-6 fade-up">
            <Sparkles className="h-3 w-3 text-primary" />
            <span>370,000+ words · Sub-100ms solver · Free forever</span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight fade-up" style={{ animationDelay: "60ms" }}>
            Word <span className="gradient-text">Unscrambler</span> &amp; Word Finder
          </h1>
          <p className="mt-5 text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed fade-up" style={{ animationDelay: "120ms" }}>
            Unscramble letters into words, solve anagrams, find Words With Friends
            words, get Wordle hints, and check Scrabble scores — all in one fast,
            free tool.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-6 fade-up" style={{ animationDelay: "180ms" }}>
          {TOOLS.map((t) => (
            <a
              key={t.id}
              href={`#${t.id}`}
              className="group inline-flex items-center gap-1.5 rounded-full border border-border bg-card px-4 py-2 text-sm font-medium hover:border-primary hover:bg-accent transition-colors"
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
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16 sm:space-y-24 pb-8">
      <ToolSection
        id="unscrambler"
        eyebrow="The Original Tool"
        title="Word Unscrambler"
        description="Type your scrambled letters and instantly see every valid word you can make. Use ? or * for wildcards. Filter by prefix, suffix, contains, or length."
      >
        <Solver />
      </ToolSection>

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
        description="Type any word to see its Scrabble (TWL) and Words With Friends tile value, plus a visual breakdown of each letter's score."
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
      <div className="mb-6">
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
      desc: "Sub-100ms response times. Words appear in real-time as you type — no search button, no server round-trip.",
    },
    {
      icon: Trophy,
      title: "Dual Scoring",
      desc: "Every word shows both Scrabble (TWL) and Words With Friends tile scores. Find the highest-value play instantly.",
    },
    {
      icon: BookOpen,
      title: "370,000+ Words",
      desc: "A comprehensive dictionary covering Scrabble-valid words, common vocabulary, and proper nouns — all loaded once and cached.",
    },
    {
      icon: Shield,
      title: "Privacy First",
      desc: "Your letters never leave your device. No invasive tracking, no fingerprinting, no data selling. Just a fast word tool.",
    },
    {
      icon: Heart,
      title: "Truly Free",
      desc: "No paywall, no premium tier, no signup. WordForge is built for word lovers and supported by light, non-intrusive ads.",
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
          Explore 370,000+ English words by starting letter, ending suffix, or length. Useful for crossword clues, vocabulary building, and word games.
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
      title: "The 10 Highest-Scoring Scrabble Words You Should Know",
      desc: "From OXYPHENBUTAZONE (1,778 points) to MUZJIKS (29 points), these are the words that win games. Memorize them and dominate your next match.",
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
      title: "Two-Letter Scrabble Words: The Complete List",
      desc: "Every valid 2-letter word in Scrabble (TWL). These short words are essential for parallel plays and using tight board spaces.",
      tag: "Reference",
    },
  ];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">Word Game Strategy</h2>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          Guides, tips, and reference articles to help you win at Scrabble, Words With Friends, Wordle, and more.{" "}
          <a href="/blog" className="text-primary hover:underline">View all articles →</a>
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
        <p className="mt-3 text-muted-foreground">Everything you wanted to know about unscrambling words.</p>
      </div>
      <div className="space-y-3">
        {FAQS.map((f) => (
          <details
            key={f.q}
            className="group rounded-xl border border-border bg-card px-5 py-4 [&_summary]:list-none"
          >
            <summary className="flex items-center justify-between gap-4 cursor-pointer font-semibold">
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

function SiteFooter() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 mb-8">
          <div className="col-span-2 sm:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-3">
              <div className="h-7 w-7 rounded-md bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-extrabold text-sm">
                W
              </div>
              <span className="font-extrabold text-sm">WordForge</span>
            </a>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The fastest, cleanest word unscrambler on the internet. Built with privacy and speed in mind.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/unscramble" className="hover:text-foreground">Word Unscrambler</a></li>
              <li><a href="/word-finder" className="hover:text-foreground">Word Finder</a></li>
              <li><a href="/anagram-solver" className="hover:text-foreground">Anagram Solver</a></li>
              <li><a href="/wordle-helper" className="hover:text-foreground">Wordle Helper</a></li>
              <li><a href="/scrabble-score" className="hover:text-foreground">Scrabble Score</a></li>
              <li><a href="/crossword-solver" className="hover:text-foreground">Crossword Solver</a></li>
              <li><a href="/word-counter" className="hover:text-foreground">Word Counter</a></li>
              <li><a href="/jumble-solver" className="hover:text-foreground">Jumble Solver</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Browse</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/words" className="hover:text-foreground">Dictionary (11K words)</a></li>
              <li><a href="/words-starting-with/a" className="hover:text-foreground">Words by Letter</a></li>
              <li><a href="/letter-words/5/a" className="hover:text-foreground">5-Letter Words</a></li>
              <li><a href="/words-ending-with/ing" className="hover:text-foreground">Words by Suffix</a></li>
              <li><a href="/unscramble/listen" className="hover:text-foreground">Unscramble LISTEN</a></li>
              <li><a href="/#browse" className="hover:text-foreground">Browse Dictionary</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Shop</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/best-scrabble-sets" className="hover:text-foreground">Best Scrabble Sets</a></li>
              <li><a href="/best-scrabble-sets" className="hover:text-foreground">Word Game Gear</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-foreground">About Us</a></li>
              <li><a href="/contact" className="hover:text-foreground">Contact</a></li>
              <li><a href="/blog" className="hover:text-foreground">Blog</a></li>
              <li><a href="/privacy" className="hover:text-foreground">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-foreground">Terms of Service</a></li>
              <li><a href="/affiliate-disclosure" className="hover:text-foreground">Affiliate Disclosure</a></li>
              <li><a href="/dmca" className="hover:text-foreground">DMCA</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} WordForge. All rights reserved. As an Amazon Associate we earn from qualifying purchases.
          </p>
          <p className="text-xs text-muted-foreground">
            Dictionary: 359,039 English words · Public domain
          </p>
        </div>
      </div>
    </footer>
  );
}
