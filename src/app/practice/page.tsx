import { SiteHeader } from "@/components/word-tools/site-header";

export const metadata = {
  title: "Free Anagram Challenge | Five Printable Word Puzzles",
  description: "Solve five clue-based anagrams, reveal each answer, and try a printable word puzzle pack for game night.",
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
    <main id="main-content" className="mx-auto w-full max-w-3xl px-5 py-12">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">The anagram challenge</h1>
      <p className="my-4 text-lg text-muted-foreground">Use every tile once to solve each clue. Open the answer when you’re ready to check.</p>
      <div className="space-y-4">{puzzles.map(([rack, clue, answer]) =>
        <section key={rack} className="rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="flex flex-wrap gap-1" aria-label={rack}>{rack.split(" ").map((letter, i) =>
            <span key={i} aria-hidden="true" className="rounded-md border-b-2 border-amber-400 bg-amber-100 px-2 py-1 font-mono text-xl font-bold text-amber-950">{letter}</span>)}</h2>
          <p className="my-3">{clue}</p>
          <details><summary className="cursor-pointer font-semibold text-primary">Reveal answer</summary><p className="mt-2">{answer}</p></details>
        </section>)}</div>
      {checkout?.startsWith("https://") ? <a className="mt-6 block rounded-xl bg-primary p-4 text-center font-bold text-primary-foreground" href={checkout}>Get 30 printable anagrams with answer keys · ₹299</a> : <section className="mt-8 rounded-2xl border bg-card p-6">
        <h2 className="text-2xl font-bold">Printable anagram pack · ₹299</h2>
        <p className="my-3">Three printable rounds of ten clues and a separate answer sheet in one four-page PDF. Email delivery after manual payment verification. No physical shipment.</p>
        <p className="mb-4">First <a className="underline" href="mailto:tripathy.anamay23@gmail.com?subject=WordForge%20pack%20availability">ask for availability and delivery time</a>. Wait for confirmation before paying. For missing delivery or a duplicate charge, reply to that email. See <a href="/terms/" className="underline">terms</a> and <a href="/privacy/" className="underline">privacy</a>.</p>
        <details><summary className="cursor-pointer font-semibold">I have confirmation. Show payment instructions</summary>
        <p className="my-3">Never share a PIN, OTP or statement. Pay once only.</p>
        <img src="/wordforge-upi.svg" width="220" height="220" alt="Scan to pay ₹299 to anamay2005@okicici" />
        <p className="my-3">Pay ₹299 to <strong>anamay2005@okicici</strong>. Check the recipient in your UPI app before paying.</p>
        <a className="inline-block rounded-lg bg-primary px-4 py-2 font-semibold text-primary-foreground" href="upi://pay?pa=anamay2005%40okicici&amp;pn=Anamay%20Tripathy&amp;am=299.00&amp;cu=INR&amp;tn=WordForge%20Anagram%20Pack">Open UPI app</a>
        <p className="mt-4">After paying, email your transaction reference from the address where you want the PDF.</p>
        <a className="underline" href="mailto:tripathy.anamay23@gmail.com?subject=WordForge%20pack%20order&amp;body=My%20UPI%20transaction%20reference%20is%3A%20">Email order reference</a>
        </details>
      </section>}
    <a className="mt-6 inline-block font-semibold text-primary underline" href="/store/">More printable games and free puzzle makers →</a>
    </main>
  </>;
}
