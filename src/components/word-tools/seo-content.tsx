import { AdSlot } from "./ad-slot";

export function SeoContentSection() {
  return (
    <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
      <article className="prose prose-slate dark:prose-invert max-w-none">
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-4">
          Which word tool fits your puzzle?
        </h2>
        <h3 className="mt-6 mb-2 text-xl font-semibold">When every letter counts</h3>
        <p>Take the rack HEART. For a clue about the planet we live on, move H to the end and try EARTH. For a clue about a fireplace, HEARTH looks tempting. Cross off the letters and you’ll see it needs a second H. Use the <a className="underline" href="/anagram-solver/">anagram solver</a> to check exact matches.</p>
        <h3 className="mt-6 mb-2 text-xl font-semibold">When shorter words count too</h3>
        <p>With the same tiles, try HEAT, HARE or ART. The <a className="underline" href="/unscramble/#letters=heart">rack solver</a> finds these shorter words alongside the five-letter answers. Compare HEAT and ART. Both leave tiles behind, but HEAT uses the four-point H for a base Scrabble score of seven.</p>
        <h3 className="mt-6 mb-2 text-xl font-semibold">When a crossing fixes a letter</h3>
        <p>If the second letter must be A, write _ A _ _ _ before looking at the rack again. EARTH fits. HEART puts A in the third square. A <a href="/crossword-solver/" className="underline">crossword pattern</a> keeps the known letter in its square while you test the clue.</p>

        <AdSlot slot="seo-content-mid" format="horizontal" />
      </article>
    </section>
  );
}
