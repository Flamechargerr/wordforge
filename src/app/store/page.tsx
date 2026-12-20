import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { MakerLinks, ProductCard } from "@/components/printables/shop";
import { catalog } from "@/lib/wordforge/catalog";

export const metadata = {
  title: "Printable word puzzles and classroom worksheets",
  description: "Download a free sample, create your own puzzle or order a printable WordForge pack for classrooms, family games and quiet afternoons.",
  alternates: { canonical: "/store/" },
};

export default function Store() {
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
        <p className="mb-6 mt-2 text-muted-foreground">A4 downloads by email after manual UPI verification. Confirm delivery time before paying.</p>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">{catalog.map(p=><ProductCard key={p.slug} product={p}/>)}</div>
      </section>
      <section id="make" className="border-t py-8"><h2 className="mb-5 text-2xl font-bold">Make your own worksheet for free</h2><MakerLinks /></section>
      <p className="text-sm leading-relaxed text-muted-foreground">For personal use or your own classroom. The word searches, crosswords and vocabulary sheets share a 160-word collection. Mixed rounds revisit words in different combinations. <a className="underline" href="/terms/">Order terms</a> · <a className="underline" href="/contact/">Help</a></p>
    </main>
    {getContentFooter()}
  </>;
}
