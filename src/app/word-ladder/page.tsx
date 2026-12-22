import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { LadderGame } from "./game";

export const metadata = {
  title: "Daily Word Ladder – Change One Letter at a Time",
  description:
    "Play a free four-letter word ladder with hints and undo. Find a chain of real words, compare moves with a friend and try a new pair every day.",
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
