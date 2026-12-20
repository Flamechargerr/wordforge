import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";
import { ProductCard, AffiliateDisclosure } from "@/components/word-tools/affiliate-product";

export const metadata: Metadata = {
  title: "Best Scrabble Sets & Word Game Gear (2026 Review)",
  description:
    "Compare boards, travel sets and dictionaries by space, portability and the rules you play.",
  alternates: { canonical: "/best-scrabble-sets" },
  robots: { index: true, follow: true },
};

const PRODUCTS = [
  {
    name: "Scrabble Deluxe Edition (Rotating Board)",
    description:
      "The gold standard for serious Scrabble players. Rotating wooden board with lazy Susan, ridged tile edges to prevent sliding, and built-in storage. The rotating board makes it easy for all players to see the letters.",
    badge: "Top Pick",
    affiliateUrl: "https://www.amazon.in/s?k=scrabble+deluxe+rotating+board&tag=wordforge-21",
  },
  {
    name: "Scrabble Classic Edition",
    description:
      "The original Scrabble set. Foldable cardboard board with classic grid. Affordable, lightweight, and perfect for casual family game nights. Includes 100 wooden tiles, 4 tile racks, and a drawstring bag.",
    badge: "Best Value",
    affiliateUrl: "https://www.amazon.in/s?k=scrabble+classic+edition&tag=wordforge-21",
  },
  {
    name: "Scrabble Travel Edition (Folio)",
    description:
      "Compact travel version with snap-in tiles that won't budge during bumpy car rides. Folio case keeps the board intact mid-game — close it, reopen later, and your game is exactly as you left it.",
    badge: "Best for Travel",
    affiliateUrl: "https://www.amazon.in/s?k=scrabble+travel+folio&tag=wordforge-21",
  },
  {
    name: "The Official Scrabble Players Dictionary (7th Edition)",
    description:
      "The essential reference for every Scrabble player. Over 100,000 playable words, including the latest tournament additions. Required for tournament play. Also great for Words With Friends players building vocabulary.",
    badge: "Essential",
    affiliateUrl: "https://www.amazon.in/s?k=official+scrabble+players+dictionary+7th+edition&tag=wordforge-21",
  },
  {
    name: "Words With Friends Board Game",
    description:
      "The official board game version of the popular app. Includes the WWF tile values (different from Scrabble!) and bonus square layout. Great for couples and families who already love the app.",
    affiliateUrl: "https://www.amazon.in/s?k=words+with+friends+board+game&tag=wordforge-21",
  },
  {
    name: "Bananagrams Word Game",
    description:
      "Fast-paced, no-board word game where each player builds their own crossword. Great for kids and adults, plays in 15 minutes, and comes in a fun banana-shaped pouch. Perfect travel game.",
    badge: "Great Gift",
    affiliateUrl: "https://www.amazon.in/s?k=bananagrams+word+game&tag=wordforge-21",
  },
];

export default function BestScrabbleSetsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Best Scrabble Sets</span>
          </nav>
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
              Best Scrabble Sets &amp; Word Game Gear (2026)
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose a board by table size, tile stability and how often you travel. These links open Amazon India searches. Check current listings and editions before ordering.</p>
          </header>

          <AffiliateDisclosure />

          <AdSlot slot="affiliate-top" format="horizontal" />

          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </section>

          <AdSlot slot="affiliate-mid" format="horizontal" />

          <section className="prose prose-slate dark:prose-invert max-w-none mt-12">
            <h2>How to Choose the Right Scrabble Set</h2>
            <p>
              Start by measuring the space between players. Leave room for racks and a score sheet on each side of the board.</p>
            <h3>1. Rotating vs. Stationary Boards</h3>
            <p>
              A rotating board (like the Deluxe Edition) is the single biggest quality-of-life
              upgrade. It lets each player turn the board to face them, so you&apos;re never
              reading letters upside down. If you play regularly, this feature alone is worth
              the extra cost.
            </p>
            <h3>2. Tile Quality</h3>
            <p>
              Wooden tiles feel premium and are easier to pick up than plastic. Look for tiles
              with ridged edges — they prevent tiles from sliding on the board during play.
            </p>
            <h3>3. Storage</h3>
            <p>
              The best sets have built-in storage for tiles and racks. The Deluxe Edition has
              a molded plastic insert that keeps everything organized.
            </p>
            <h2>Free Word Tools to Improve Your Game</h2>
            <p>The best way to improve is with free online tools:</p>
            <ul>
              <li><a href="/unscramble" className="text-primary hover:underline">Word Unscrambler</a> — Find every word from your rack</li>
              <li><a href="/wordle-helper" className="text-primary hover:underline">Wordle Helper</a> — Get hints for daily Wordle</li>
              <li><a href="/anagram-solver" className="text-primary hover:underline">Anagram Solver</a> — Find perfect anagrams</li>
              <li><a href="/crossword-solver" className="text-primary hover:underline">Crossword Solver</a> — Fill in crossword patterns</li>
            </ul>
          </section>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
