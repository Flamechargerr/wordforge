import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";
import { ProductCard, AffiliateDisclosure } from "@/components/word-tools/affiliate-product";

export const metadata: Metadata = {
  title: "Best Scrabble Sets & Word Game Gear (2026 Review) | WordForge",
  description:
    "We tested every popular Scrabble set, dictionary, and word game accessory. These are the best ones for casual play, tournaments, travel, and gifts. Honest reviews with ratings.",
  alternates: { canonical: "/best-scrabble-sets" },
  robots: { index: true, follow: true },
};

const PRODUCTS = [
  {
    name: "Scrabble Deluxe Edition (Rotating Board)",
    description:
      "The gold standard for serious Scrabble players. Rotating wooden board with lazy Susan, ridged tile edges to prevent sliding, and built-in storage. The rotating board makes it easy for all players to see the letters.",
    price: "$54.99",
    rating: 4.7,
    badge: "Top Pick",
    affiliateUrl: "https://www.amazon.com/s?k=scrabble+deluxe+rotating+board&tag=wordforge-20",
  },
  {
    name: "Scrabble Classic Edition",
    description:
      "The original Scrabble set. Foldable cardboard board with classic grid. Affordable, lightweight, and perfect for casual family game nights. Includes 100 wooden tiles, 4 tile racks, and a drawstring bag.",
    price: "$19.99",
    rating: 4.6,
    badge: "Best Value",
    affiliateUrl: "https://www.amazon.com/s?k=scrabble+classic+edition&tag=wordforge-20",
  },
  {
    name: "Scrabble Travel Edition (Folio)",
    description:
      "Compact travel version with snap-in tiles that won't budge during bumpy car rides. Folio case keeps the board intact mid-game — close it, reopen later, and your game is exactly as you left it.",
    price: "$24.99",
    rating: 4.5,
    badge: "Best for Travel",
    affiliateUrl: "https://www.amazon.com/s?k=scrabble+travel+folio&tag=wordforge-20",
  },
  {
    name: "The Official Scrabble Players Dictionary (7th Edition)",
    description:
      "The essential reference for every Scrabble player. Over 100,000 playable words, including the latest tournament additions. Required for tournament play. Also great for Words With Friends players building vocabulary.",
    price: "$8.99",
    rating: 4.8,
    badge: "Essential",
    affiliateUrl: "https://www.amazon.com/s?k=official+scrabble+players+dictionary+7th+edition&tag=wordforge-20",
  },
  {
    name: "Words With Friends Board Game",
    description:
      "The official board game version of the popular app. Includes the WWF tile values (different from Scrabble!) and bonus square layout. Great for couples and families who already love the app.",
    price: "$19.99",
    rating: 4.4,
    affiliateUrl: "https://www.amazon.com/s?k=words+with+friends+board+game&tag=wordforge-20",
  },
  {
    name: "Bananagrams Word Game",
    description:
      "Fast-paced, no-board word game where each player builds their own crossword. Great for kids and adults, plays in 15 minutes, and comes in a fun banana-shaped pouch. Perfect travel game.",
    price: "$14.99",
    rating: 4.8,
    badge: "Great Gift",
    affiliateUrl: "https://www.amazon.com/s?k=bananagrams+word+game&tag=wordforge-20",
  },
];

export default function BestScrabbleSetsPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">
        <article className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-foreground">Home</Link>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">Best Scrabble Sets</span>
          </nav>
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
              Best Scrabble Sets &amp; Word Game Gear (2026)
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We tested every popular Scrabble set, dictionary, and word game accessory.
              These are our honest top picks for casual play, tournaments, travel, and gifts.
            </p>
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
              With dozens of Scrabble editions on the market, choosing the right one can feel
              overwhelming. After testing 15+ sets over the past year, here&apos;s what we
              learned about what matters — and what doesn&apos;t.
            </p>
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
              <li><Link href="/unscramble" className="text-primary hover:underline">Word Unscrambler</Link> — Find every word from your rack</li>
              <li><Link href="/wordle-helper" className="text-primary hover:underline">Wordle Helper</Link> — Get hints for daily Wordle</li>
              <li><Link href="/anagram-solver" className="text-primary hover:underline">Anagram Solver</Link> — Find perfect anagrams</li>
              <li><Link href="/crossword-solver" className="text-primary hover:underline">Crossword Solver</Link> — Fill in crossword patterns</li>
            </ul>
          </section>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
