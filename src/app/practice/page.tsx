import { getContentFooter } from "@/components/word-tools/content-footer";
import { Sample } from "@/components/printables/shop";
import { Daily } from "./daily";
import { upiId, upiLink } from "@/lib/wordforge/upi";
import { SiteHeader } from "@/components/word-tools/site-header";

export const metadata = {
  title: "Daily Word Scramble and Five Printable Anagram Puzzles",
  description: "Solve three daily word scrambles, share your score with friends and print five free anagram puzzles with clues. No login required.",
  alternates: { canonical: "/practice/" },
};

const puzzles = [
  ["E P A R", "A fruit with a narrow neck", "PEAR"],
  ["S H O R E", "An animal fitted with shoes", "HORSE"],
  ["T I N S E L", "What you do to hear a whisper", "LISTEN"],
  ["C I N E M A", "A person who delivered blocks for early refrigerators", "ICEMAN"],
  ["R E C I T A L", "A piece you might read in a magazine", "ARTICLE"],
];

export default function PracticePage() {
  const checkout = process.env.WORDFORGE_PACK_CHECKOUT_URL;
  return <>
    <SiteHeader />
    <main id="main-content" className="mx-auto w-full max-w-3xl px-3 py-5 sm:px-5 sm:py-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Game",
        name: "WordForge Daily Word Scramble", url: "https://wordforge.in/practice/",
        description: "Unscramble three words using clues. Each answer solved without a reveal scores one point.",
        isAccessibleForFree: true, inLanguage: "en", genre: "Word puzzle",
      }) }} />
      <h1 className="text-2xl font-bold tracking-tight sm:text-4xl">Daily word scramble</h1>
      <p className="mt-1 text-sm text-muted-foreground print:hidden">Three clues, unlimited tries. Solve for one point or reveal for zero.</p>
      <section className="my-4 rounded-2xl border bg-card px-3 pt-4 shadow-sm sm:px-6 print:hidden"><Daily /></section>
      <nav aria-label="More free games" className="mb-4 flex flex-wrap gap-x-5 text-sm font-semibold text-primary underline print:hidden">
        <a className="py-3.5" href="/word-ladder/">Daily word ladder</a>
        <a className="py-3.5" href="/word-games/">Sprint &amp; quiz</a>
        <a className="py-3.5" href="/worksheets/">Free worksheets</a>
      </nav>
      <h2 className="text-2xl font-bold">Five free printable anagrams</h2>
      <p className="my-4 text-lg text-muted-foreground">Use every tile once to solve each clue. Open the answer when you’re ready to check.</p>
      <div className="space-y-4">{puzzles.map(([rack, clue, answer]) =>
        <section key={rack} className="rounded-2xl border bg-card p-5 shadow-sm">
          <h3 className="flex flex-wrap gap-1" aria-label={rack}>{rack.split(" ").map((letter, i) =>
            <span key={i} aria-hidden="true" className="rounded-md border-b-2 border-amber-400 bg-amber-100 px-2 py-1 font-mono text-xl font-bold text-amber-950">{letter}</span>)}</h3>
          <p className="my-3">{clue}</p>
          <details><summary className="min-h-11 cursor-pointer py-3 font-semibold text-primary">Reveal answer</summary><p className="mt-2">{answer}</p></details>
        </section>)}</div>
      <section className="my-8 space-y-3 print:hidden">
        <h2 className="text-xl font-bold">How to solve a scramble with repeated letters</h2>
        <p>Try L E P P A with the clue “a fruit.” Put the two Ps together and try a vowel before them. APP leaves L and E, giving APPLE. Cross off both Ps as you use them.</p>
        <p>For a tougher round, copy the challenge link and race a friend. The link preserves the puzzle date so you can compare scores even after midnight.</p>
        <p>For another rack, use the <a className="text-primary underline" href="/anagram-solver/">anagram solver</a> to find words that use every letter or the <a className="text-primary underline" href="/unscramble/">word unscrambler</a> for shorter answers too.</p>
      </section>
      {checkout?.startsWith("https://") ? <a className="mt-6 block print:hidden rounded-xl bg-primary p-4 text-center font-bold text-primary-foreground" href={checkout}>Get 30 printable anagrams with answer keys · ₹299</a> : <section className="mt-8 rounded-2xl border bg-card p-5 print:hidden">
        <h2 className="text-2xl font-bold">Optional anagram pack · ₹299</h2>
        <p className="my-3">Three printable rounds of ten clues and a separate answer sheet in one four-page PDF. Email delivery after manual payment verification. No physical shipment.</p>
        <Sample slug="anagrams" />
        <p className="mb-4">First <a className="underline" href="mailto:tripathy.anamay23@gmail.com?subject=WordForge%20pack%20availability">ask for availability and delivery time</a>. Wait for confirmation before paying. For missing delivery or a duplicate charge, reply to that email. See <a href="/terms/" className="underline">terms</a> and <a href="/privacy/" className="underline">privacy</a>.</p>
        <details><summary className="min-h-11 cursor-pointer py-3 font-semibold">I have confirmation. Show payment instructions</summary>
        <p className="my-3">Never share a PIN, OTP or statement. Pay once only.</p>
        <img src="/wordforge-upi.svg?v=2" width="220" height="220" alt={`Scan to pay ₹299 to ${upiId}`} />
        <p className="my-3">Pay ₹299 to <strong>{upiId}</strong>. Check the recipient in your UPI app before paying.</p>
        <a className="inline-flex min-h-11 items-center rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground" href={upiLink("WordForge Anagram Pack", 299)}>Open UPI app</a>
        <p className="mt-4">After paying, email your transaction reference from the address where you want the PDF.</p>
        <a className="underline" href="mailto:tripathy.anamay23@gmail.com?subject=WordForge%20pack%20order&amp;body=My%20UPI%20transaction%20reference%20is%3A%20">Email order reference</a>
        </details>
      </section>}
    <a className="mt-6 inline-block font-semibold text-primary underline" href="/store/">More printable games and free puzzle makers →</a>
    </main>
    {getContentFooter()}
  </>;
}
