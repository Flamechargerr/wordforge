import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { Games } from "./games";

export const metadata = {
  title: "60-Second Word Game & Daily Vocabulary Quiz",
  description:
    "Race the clock alone or pass one phone between two players. Build a custom letter challenge, share a score or try three untimed vocabulary clues.",
  alternates: { canonical: "/word-games/" },
};
export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-2xl px-4 py-6">
        <h1 className="text-3xl font-extrabold tracking-tight">Free word games</h1>
        <nav
          className="mb-3 flex flex-wrap gap-x-4 text-sm font-semibold text-primary underline"
          aria-label="Pick a game"
        >
          <a className="py-3.5" href="#sprint">
            Sprint
          </a>
          <a className="py-3.5" href="#quiz">
            Vocabulary quiz
          </a>
          <a className="py-3.5" href="/word-ladder/">
            Word ladder
          </a>
          <a className="py-3.5" href="/practice/">
            Daily scramble
          </a>
        </nav>
        <noscript>Enable JavaScript to play or use the paper round below.</noscript>
        <Games />
        <article className="prose">
          <h2>Try a paper round</h2>
          <p>
            Write down A E L P P S. Start with PAL and add S for PALS. Swap the L for a second P and rearrange
            to get APPS. Reset the rack after each word. Can you find a six-letter fruit in the plural?
          </p>
          <details>
            <summary className="min-h-11 cursor-pointer py-2 font-semibold">
              Check the six-letter word
            </summary>
            <p>APPLES uses both Ps. A word with two Ls would need another tile.</p>
          </details>
          <h2>Playing together</h2>
          <p>
            Ask the second player to look away during the first turn. Use the same rack and compare your lists
            after both turns. The clock keeps running if you leave the tab. Reloading ends the game. For an
            untimed challenge, keep a paper list or use the quiz.
          </p>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
