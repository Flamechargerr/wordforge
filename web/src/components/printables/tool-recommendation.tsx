import { catalog } from "@/lib/wordforge/catalog";
import { Sample } from "./shop";

const recommendations = new Map([
  ["", {
    slug: "anagrams",
    copy: "Host a game away from the screen. Print three rounds of ten clues and keep the separate answer key for the host.",
  }],
  ["/unscramble", {
    slug: "anagrams",
    copy: "Try a round on paper before checking the answers. Each scramble comes with a clue.",
  }],
  ["/anagram-solver", {
    slug: "anagrams",
    copy: "Practice using every letter once, with three rounds that build up to longer words.",
  }],
  ["/jumble-solver", {
    slug: "anagrams",
    copy: "Turn your next jumble into a game night. Keep score over three rounds and finish with a tie-breaker.",
  }],
  ["/crossword-solver", {
    slug: "cross",
    copy: "Practice spotting patterns with eight crossing answers per grid. Check the filled grid when you finish.",
  }],
  ["/word-finder", {
    slug: "vocabulary",
    copy: "Go from finding words to using them. Match each word to its meaning, then try it in a sentence.",
  }],
]);

export function ToolRecommendation({ canonical, sampleFirst = false }: { canonical: string; sampleFirst?: boolean }) {
  const match = recommendations.get(canonical.replace(/\/+$/, ""));
  if (!match) return null;

  const product = catalog.find(item => item.slug === match.slug);
  if (!product) return null;

  return (
    <aside aria-labelledby="printable-title" className="mx-auto max-w-3xl px-4 print:hidden sm:px-6 lg:px-8">
      <div className="rounded-2xl border border-border bg-card p-4 text-card-foreground sm:p-6">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className={`grid h-16 w-12 shrink-0 place-items-center rounded-lg text-xs font-extrabold text-[#09382f] ${product.color}`}>
            {product.mark}
          </span>
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{sampleFirst ? "Free sample · optional paid pack" : "Optional paid printable"}</p>
            <h2 id="printable-title" className="text-lg font-bold tracking-tight">{product.title}</h2>
            <p className="text-sm">{product.count} · {product.format}</p>
          </div>
        </div>
        <p className="mt-3 text-sm leading-relaxed">{match.copy}</p>
        <div className="my-3 flex flex-col items-stretch gap-1 text-sm sm:flex-row sm:items-center sm:gap-5 [&_a]:justify-center [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2 [&_a:focus-visible]:outline-primary">
          {sampleFirst && <Sample slug={product.slug} />}
          <a href={`/store/${product.slug}/`} className={`inline-flex min-h-11 items-center rounded-lg px-4 font-semibold hover:underline ${sampleFirst ? "border border-border" : "bg-primary text-primary-foreground"}`}>
            View pack · ₹{product.amount}
          </a>
          {!sampleFirst && <Sample slug={product.slug} />}
        </div>
        <p className="text-sm text-muted-foreground">Online tools and samples are free. Purchases are optional. We verify UPI payments manually before emailing the PDF.</p>
      </div>
    </aside>
  );
}
