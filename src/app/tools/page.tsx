import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { tools } from "@/lib/wordforge/tools";
export const metadata = {
  title: "Free Word Tools for Writing, Spelling and Puzzles",
  description:
    "Explore ten browser tools for rhyme, syllable counts, letter patterns, spelling practice and printable acrostic puzzles.",
  alternates: { canonical: "/tools/" },
};
export default function Tools() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-5xl px-4 py-8">
        <p className="font-bold text-primary">WordForge · Writing and practice</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight">Free word tools</h1>
        <p className="my-4 max-w-xl text-muted-foreground">
          Check a line of verse, solve a word puzzle or build a classroom activity. No account needed. Your
          text stays in this browser.
        </p>
        {[
          ["Writing and sound", 0, 4],
          ["Letter puzzles", 4, 7],
          ["Practice and print", 7, 10],
        ].map(([title, from, to]) => (
          <section key={title} className="mt-7">
            <h2 className="mb-3 text-xl font-bold">{title}</h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {tools.slice(+from, +to).map(([slug, name, intro]) => (
                <a
                  key={slug}
                  className="rounded-2xl border bg-card p-5 shadow-sm hover:border-primary"
                  href={"/tools/" + slug + "/"}
                >
                  <strong className="text-lg text-primary">{name} →</strong>
                  <p className="mt-1 text-sm">{intro}</p>
                </a>
              ))}
            </div>
          </section>
        ))}
        <p className="mt-8">
          Looking for words from a rack? Try the{" "}
          <a className="font-semibold underline" href="/unscramble/">
            word unscrambler
          </a>
          .
        </p>
      </main>
      {getContentFooter()}
    </>
  );
}
