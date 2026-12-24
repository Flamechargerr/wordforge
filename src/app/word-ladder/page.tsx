import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { LadderGame } from "./game";
import printableLadders from "@/lib/wordforge/printable-ladders.json";

export const metadata = {
  title: "Daily Word Ladder – Change One Letter at a Time",
  description:
    "Play a free four-letter word ladder with hints and undo, or print six word ladders with clues and answers in A4 or US Letter.",
  alternates: { canonical: "/word-ladder/" },
};

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-2xl px-4 py-6">
        <h1 className="text-3xl font-extrabold tracking-tight">Daily word ladder</h1>
        <p className="mt-2 text-muted-foreground">
          Reach the target by changing one letter per move. Keep the other letters in place and use a new word
          each time.
        </p>
        <section
          aria-label="Play word ladder"
          className="my-5 rounded-3xl border bg-card p-4 shadow-sm sm:p-6"
        >
          <LadderGame />
        </section>
        <section id="printable-ladders" aria-labelledby="printable-ladders-heading" className="my-6 scroll-mt-24 rounded-2xl border bg-card p-4 sm:p-5">
          <h2 id="printable-ladders-heading" className="text-xl font-bold">Free printable word ladders</h2>
          <p className="my-2 text-sm leading-relaxed text-muted-foreground">
            Six four-letter ladders with a clue for each blank. Print page one for players and keep page two as the answer key.
            No sign-up. Different routes work if they fit the blanks and change one letter per move.
          </p>
          <div className="my-3 flex flex-wrap gap-2">
            {[
              { label: "A4 PDF", href: "/worksheets/word-ladders-a4.pdf" },
              { label: "US Letter PDF", href: "/worksheets/word-ladders-letter.pdf" },
            ].map(({ label, href }) => (
              <a key={href} href={href} download className="inline-flex min-h-11 items-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary" aria-label={`Six word ladders and answer key, ${label}`}>{label}</a>
            ))}
          </div>
          <details>
            <summary className="inline-flex min-h-11 cursor-pointer items-center rounded text-sm font-semibold underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              See the six start and goal pairs
            </summary>
            <ul className="ml-5 list-disc space-y-1 pb-1 text-sm">
              {printableLadders.map(({name, route}) => (
                <li key={name}><strong>{route[0]} to {route.at(-1)}</strong> · {route.length - 1} moves on the sheet</li>
              ))}
            </ul>
          </details>
        </section>
        <article className="prose">
          <h2>How to build a word ladder</h2>
          <p>
            Try turning COLD into WARM on paper. The four positions differ, so you’ll need at least four
            moves. Keep the first two letters for now and aim for a word ending in RD.
          </p>
          <details>
            <summary className="min-h-11 cursor-pointer py-2 font-semibold">See a four-move solution</summary>
            <p>
              COLD → CORD → CARD → WARD → WARM. Each step replaces one letter. CARD to WARM would skip a step
              because both the C and D need to change.
            </p>
          </details>
          <p>
            If you get stuck, start from the target on paper and work backwards. You can replace a correct
            letter temporarily to open up more options. Undo removes your most recent move.
          </p>
          <h2>Can I take a different route?</h2>
          <p>
            Yes. We check moves against the ENABLE list. Hints use a smaller set of everyday words, so you may
            find a shorter path. Taking a hint is marked on your score. Today’s path stays in this browser
            when storage is available. A new pair starts at midnight UTC.
          </p>
          <p>
            Try the <a href="/practice/">daily scramble</a>, race a friend in the{" "}
            <a href="/word-games/">word sprint</a> or print <a href="/worksheets/">free vocabulary sheets</a>.
          </p>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
