import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { MakerLinks, ProductCard } from "@/components/printables/shop";
import { catalog, orderAddress } from "@/lib/wordforge/catalog";

export const metadata = {
  title: "Printable word puzzles and classroom worksheets",
  description: "Try free A4 and US Letter puzzle samples or make a worksheet with an answer key. Browse paid A4 packs for classrooms and game nights with delivery by email.",
  alternates: { canonical: "/store/" },
};

export default function Store() {
  const featured = catalog.find(pack => pack.slug === "vocabulary")!;
  const otherPacks = catalog.filter(pack => pack !== featured);
  return <>
    <SiteHeader />
    <main id="main-content" className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-12">
      <section className="rounded-[2rem] bg-[#09382f] px-6 py-10 text-white sm:p-12">
        <p className="text-xs font-bold uppercase tracking-[.22em] text-[#c8f28f]">WordForge · Print shop</p>
        <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-6xl">Word puzzles for the table.</h1>
        <p className="mt-5 max-w-xl text-lg leading-relaxed text-emerald-50">Print a round for game night or a whole week of classroom practice. Try the samples free before you order.</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a href="#packs" className="rounded-full bg-[#c8f28f] px-5 py-3 font-bold text-[#09382f]">Browse packs ↓</a>
          <a href="#make" className="rounded-full border border-white/50 px-5 py-3 font-semibold">Make a puzzle free</a>
        </div>
      </section>
      <a href="/adventures/" className="my-6 block rounded-2xl bg-amber-100 p-6 text-emerald-950"><strong className="text-xl">The Lost Jungle · Ages 7–12</strong><br/>Meet eight trail guides and print a free five-page adventure →</a>
      <section id="packs" className="py-10">
        <h2 className="text-3xl font-bold tracking-tight">Printable packs</h2>
        <p className="mb-6 mt-2 text-muted-foreground">Try a free sample first. For a paid A4 pack, request it by email and wait for availability, UPI details and a delivery estimate. We email the file after checking your payment.</p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          <ProductCard product={featured} featured />
          {otherPacks.map(p => <ProductCard key={p.slug} product={p}/>)}
        </div>
      </section>
      <section id="make" className="border-t py-8"><h2 className="mb-5 text-2xl font-bold">Make your own worksheet for free</h2><MakerLinks /><a href="/worksheets/" className="mt-3 inline-flex min-h-11 items-center font-semibold text-primary underline">Six free vocabulary worksheets with teacher keys →</a></section>
      <section id="custom" className="mb-8 rounded-2xl border bg-card p-5 sm:p-7">
        <h2 className="text-2xl font-bold">Need a puzzle for a class or event?</h2>
        <p className="mt-2 max-w-2xl">Use the free makers above for a single worksheet. For a themed set, ask about a custom pack for a classroom, wedding or team activity.</p>
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">Include the theme, age range, puzzle count, paper size and deadline. Leave out student names and personal details. Ask about availability, price and delivery before ordering. No payment is due to enquire.</p>
        <a className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-primary px-4 py-2 font-semibold text-primary-foreground"
          href={`mailto:${orderAddress}?subject=WordForge%20custom%20puzzle%20enquiry&body=${encodeURIComponent("Theme and occasion — \nAge range — \nNumber of puzzles — \nPaper size — \nNeeded by — ")}`}>Ask about a custom pack</a>
      </section>
      <p className="text-sm leading-relaxed text-muted-foreground">For personal use or your own classroom. Free samples are available in A4 and US Letter. <a className="underline" href="/terms/">Order terms</a> · <a className="underline" href="/contact/">Help</a></p>
    </main>
    {getContentFooter()}
  </>;
}
