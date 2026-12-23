import { ArrowUpRight, Download, Grid2X2, ScanSearch } from "lucide-react";
import { catalog } from "@/lib/wordforge/catalog";

export const makers = [
  { href: "/word-search-generator/", title: "Word search maker", Icon: ScanSearch, text: "Hide your own list in a grid." },
  { href: "/crossword-generator/", title: "Crossword maker", Icon: Grid2X2, text: "Turn answers and clues into a crossword." },
];

export function MakerLinks() {
  return <div className="grid gap-3 sm:grid-cols-2">
    {makers.map(({href,title,Icon,text}) => <a key={href} href={href}
      className="group flex items-center gap-4 rounded-2xl border bg-card p-5 hover:border-primary">
      <Icon className="size-7 shrink-0 text-primary" aria-hidden />
      <div className="grow"><strong>{title}</strong><p className="text-sm text-muted-foreground">{text}</p></div>
      <ArrowUpRight className="size-5 shrink-0" aria-hidden />
    </a>)}
  </div>;
}

export function Sample({slug}:{slug:string}) {
  const product = catalog.find(p=>p.slug===slug)!;
  return <div className="flex flex-wrap items-center gap-x-3 text-sm [&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-2">
    <a download href={`/samples/${slug}.pdf`} className="inline-flex min-h-11 items-center gap-2 rounded-lg font-semibold text-primary underline underline-offset-4">
      <Download className="size-4 shrink-0" aria-hidden />{product.title} sample (A4 PDF)
    </a>
    <a download href={`/samples/${slug}-letter.pdf`} aria-label={`US Letter PDF · ${product.title} sample`}
      className="inline-flex min-h-11 items-center rounded-lg font-semibold text-primary underline underline-offset-4">US Letter PDF</a>
  </div>;
}

export function ProductCard({product:p, featured=false}:{product:typeof catalog[number]; featured?:boolean}) {
  return <article className="flex flex-col overflow-hidden rounded-3xl border bg-card">
    <a href={`/store/${p.slug}/`} className="group flex grow flex-col">
      <div className={`relative isolate flex h-48 items-center justify-center overflow-hidden text-[#113e36] ${p.color}`} aria-hidden>
        <div className="absolute inset-0 -z-10 opacity-20" style={{backgroundImage:"radial-gradient(currentColor 1px, transparent 1px)",backgroundSize:"15px 15px"}} />
        <div className="absolute left-5 top-4 text-xs font-bold uppercase tracking-[.16em]">{p.count}</div>
        <div className="flex gap-1.5 pt-3 motion-safe:transition-transform motion-safe:group-hover:-translate-y-1">
          {[...p.mark].map((l,i)=><span key={i} className={`grid size-11 place-items-center rounded-lg border-b-4 border-black/15 text-2xl font-extrabold shadow-sm ${i%2 ? "rotate-3 bg-[#fffcf0]" : "-rotate-6 bg-[#103f35] text-white"}`}>{l}</span>)}
        </div>
        <span className="absolute bottom-3 right-5 text-xs font-semibold">{p.format}</span>
      </div>
      <div className="p-6 pb-3">
        {featured && <p className="mb-2 text-xs font-bold uppercase tracking-wide text-primary">Start here</p>}
        <div className="flex flex-wrap items-start justify-between gap-2 text-xl font-bold"><h3>{p.title}</h3><span>₹{p.amount}</span></div>
        <p className="sr-only">{p.count} · {p.format}{p.slug !== "collection" ? " · A4" : ""}</p>
        <p className="mt-2 leading-relaxed text-muted-foreground">{p.description}</p>
      </div>
      <span className="mx-6 mb-5 mt-auto flex items-center justify-between rounded-xl bg-primary px-4 py-3 font-semibold text-primary-foreground">{p.slug === "collection" ? "Check availability" : "View pack"} <ArrowUpRight className="size-5" aria-hidden /></span>
    </a>
    {p.slug!=="collection" && <div className="mx-6 mb-4 text-sm"><Sample slug={p.slug}/></div>}
  </article>;
}
