import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { MakerLinks, Sample } from "@/components/printables/shop";
import { catalog } from "@/lib/wordforge/catalog";
import sheets from "@/lib/wordforge/worksheets.json";

export const metadata = {
  title: "Free Printable Vocabulary Worksheets with Answer Keys",
  description:
    "Download six free English worksheets on opposites, animal homes, weather, verbs, affixes and festivals. Each PDF includes a teacher key in A4 or US Letter.",
  alternates: { canonical: "/worksheets/" },
};

export default function Worksheets() {
  const vocabulary = catalog.find(pack => pack.slug === "vocabulary")!;
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-5xl px-4 py-7 sm:py-12">
        <p className="mb-2 text-sm font-bold text-primary">English practice · 48 questions</p>
        <h1 className="max-w-2xl text-3xl font-extrabold tracking-tight sm:text-5xl">
          Free printable vocabulary worksheets
        </h1>
        <p className="my-4 max-w-2xl text-muted-foreground">
          Choose a level and print page one for each learner. Keep page two for answers and teaching notes.
          Free for home and classroom use, with no sign-up.
        </p>
        <a className="mb-4 inline-flex min-h-11 items-center font-bold text-primary underline underline-offset-4" href="/classroom/">
          Teach a four-session vocabulary sequence
        </a>
        <nav className="mb-6 flex flex-wrap gap-2" aria-label="Jump to a level">
          {sheets
            .filter((_, i) => i % 2 === 0)
            .map((s) => (
              <a
                key={s.id}
                className="inline-flex min-h-11 items-center rounded-full border px-4 font-semibold hover:bg-muted"
                href={"#" + s.id}
              >
                {s.level}
              </a>
            ))}
        </nav>
        <div className="grid gap-5 md:grid-cols-2">
          {sheets.map((s, i) => (
            <article key={s.id} id={s.id} className="flex flex-col rounded-3xl border bg-card p-5 shadow-sm">
              <span className="text-sm font-semibold text-primary">
                {s.level} · 0{i + 1}
              </span>
              <h2 className="mt-1 text-xl font-bold">{s.title}</h2>
              <p className="my-3">{s.task}</p>
              <div className="mb-4 rounded-2xl bg-muted p-4">
                <p className="text-xs font-bold uppercase tracking-wider">Try one</p>
                <p className="mt-1">{s.items[0][1]}</p>
                <details>
                  <summary className="min-h-11 cursor-pointer py-3 text-sm font-semibold underline">
                    Check answer
                  </summary>
                  <p className="font-bold">{s.items[0][0]}</p>
                </details>
              </div>
              <p className="mb-4 text-sm text-muted-foreground">{s.extend}</p>
              <div className="mt-auto flex flex-wrap gap-2 text-sm">
                {["A4", "US Letter"].map((size) => (
                  <a
                    key={size}
                    download
                    className="inline-flex min-h-11 items-center rounded-xl bg-primary px-3 font-bold text-primary-foreground"
                    aria-label={s.title + " · " + size + " PDF"}
                    href={"/worksheets/" + s.id + (size === "A4" ? "-a4" : "-letter") + ".pdf"}
                  >
                    {size} PDF ↓
                  </a>
                ))}
              </div>
            </article>
          ))}
        </div>
        <a href="/word-ladder/#printable-ladders" className="mt-5 inline-flex min-h-11 items-center font-semibold text-primary underline underline-offset-4">
          Print six word ladders with an answer key
        </a>
        <aside aria-labelledby="worksheet-printable-sample" className="mt-6 rounded-2xl border bg-card p-4 print:hidden sm:p-5">
          <h2 id="worksheet-printable-sample" className="text-lg font-bold">Try a coastal vocabulary worksheet</h2>
          <p className="mt-1 text-sm text-muted-foreground">Match eight words to their meanings, then write a sentence. The sample is free.</p>
          <Sample slug={vocabulary.slug} />
          <a href={`/store/${vocabulary.slug}/`} className="inline-flex min-h-11 items-center rounded text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">View the optional pack · ₹{vocabulary.amount}</a>
        </aside>
        <h2 className="mb-3 mt-9 text-2xl font-bold">Plan a ten-minute vocabulary lesson</h2>
        <p className="mb-3 max-w-3xl">
          Give pairs two minutes to predict meanings from the word bank. Allow five minutes to solve the
          clues. Spend the last three comparing answers and asking which detail ruled out a second choice. For
          a harder round, cover the bank and recall each word from memory.
        </p>
        <p className="mb-5">
          Try the{" "}
          <a href="/word-games/#quiz" className="underline">
            daily vocabulary quiz
          </a>{" "}
          or make a free worksheet using your own words.
        </p>
        <p className="my-4"><a className="underline" href="/tools/acrostic-maker/">Make an acrostic puzzle</a> · <a className="underline" href="/tools/spelling-practice/">Practice spelling from these clues</a></p>
        <MakerLinks />
      </main>
      {getContentFooter()}
    </>
  );
}
