import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";
import { ProductCard, AffiliateDisclosure } from "@/components/word-tools/affiliate-product";

export const metadata: Metadata = {
  title: "Scrabble Set Buying Guide – Classic, Travel or Deluxe?",
  description:
    "Compare classic, rotating and travel Scrabble boards. Check tile fit, storage and dictionary editions before buying a set for home, school or travel.",
  alternates: { canonical: "/best-scrabble-sets" },
  robots: { index: true, follow: true },
};

const PRODUCTS = [
  {
    name: "Scrabble Deluxe Edition (Rotating Board)",
    description:
      "Check the diagonal clearance as well as the board width. A square board 40 cm across needs about 57 cm to turn freely, before allowing room for racks and drinks. Look for a raised grid to hold the tiles in place.",
    affiliateUrl: "https://www.amazon.in/s?k=scrabble+deluxe+rotating+board&tag=wordforge-21",
  },
  {
    name: "Scrabble Classic Edition",
    description:
      "For a shared family table, check the folded size and whether the fold sits flat. Look for a complete set of tiles, including both blanks, four racks and a bag. Tile materials vary by edition.",
    affiliateUrl: "https://www.amazon.in/s?k=scrabble+classic+edition&tag=wordforge-21",
  },
  {
    name: "Scrabble Travel Edition (Folio)",
    description:
      "For games on a train, check whether the tiles lock into the board and whether the case can close mid-game. Smaller squares save space but can be harder to read or grip.",
    affiliateUrl: "https://www.amazon.in/s?k=scrabble+travel+folio&tag=wordforge-21",
  },
  {
    name: "The Official Scrabble Players Dictionary (7th Edition)",
    description:
      "A handy reference for casual and school play. Tournaments use different lists, such as the NASPA Word List (NWL) or Collins Scrabble Words. Check your event’s rules and required edition.",
    affiliateUrl: "https://www.amazon.in/s?k=official+scrabble+players+dictionary+7th+edition&tag=wordforge-21",
  },
  {
    name: "Words With Friends Board Game",
    description:
      "If you usually play the app, check the printed point values and the bonus squares on the board. For example, B is worth four points in Words With Friends and three in Scrabble.",
    affiliateUrl: "https://www.amazon.in/s?k=words+with+friends+board+game&tag=wordforge-21",
  },
  {
    name: "Bananagrams Word Game",
    description:
      "Each player builds a separate word grid at the same time. The pouch is easy to pack, but you will need table space for several expanding grids.",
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
            <span className="text-foreground">Scrabble buying guide</span>
          </nav>
          <header className="mb-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-3">
              Scrabble set buying guide
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Choose a board by table size, tile stability and how often you travel. These links open Amazon India searches. Check current listings and editions before ordering.</p>
          </header>

          <AffiliateDisclosure />

          <AdSlot slot="affiliate-top" format="horizontal" />

          <section aria-label="Sets and references" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 my-8">
            {PRODUCTS.map((product) => (
              <ProductCard key={product.name} {...product} />
            ))}
          </section>

          <AdSlot slot="affiliate-mid" format="horizontal" />

          <section className="prose prose-slate dark:prose-invert max-w-none mt-12">
            <h2>How to Choose the Right Scrabble Set</h2>
            <p>
              Start by measuring the space between players. Leave room for racks and a score sheet on each side of the board.</p>
            <h3>Try the table before you order</h3>
            <p>Cut a paper square the size of the listed board. Put it where you play, place a pencil along each edge for the racks and try turning the square. If the corners catch, a stationary board may be easier to use.</p>
            <h3>Compare the same edition</h3>
            <p>Check the language, tile count and component photos on the listing. Travel tiles may be too small for a standard board. For school use, look for high contrast between the letters and their background.</p>
            <h3>Agree on a word list</h3>
            <p>Choose a dictionary before the first turn. WordForge uses ENABLE for practice. Use the organizer’s list to resolve a tournament challenge.</p>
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
