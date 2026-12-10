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
  ["C I N E M A", "One frame of a camera roll might capture this frozen figure", "ICEMAN"],
  ["R E C I T A L", "A piece you might read in a magazine", "ARTICLE"],
];

export default function PracticePage() {
  const checkout = process.env.WORDFORGE_PACK_CHECKOUT_URL;
  return <>
    <SiteHeader />
    <main className="mx-auto w-full max-w-3xl px-5 py-12">
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">The anagram challenge</h1>
      <p className="my-4 text-lg text-muted-foreground">Use every tile once to solve each clue. Open the answer when you’re ready to check.</p>
      <div className="space-y-4">{puzzles.map(([rack, clue, answer]) =>
        <section key={rack} className="rounded-2xl border bg-card p-5 shadow-sm">
          <h2 className="flex flex-wrap gap-1" aria-label={rack}>{rack.split(" ").map((letter, i) =>
            <span key={i} aria-hidden="true" className="rounded-md border-b-2 border-amber-400 bg-amber-100 px-2 py-1 font-mono text-xl font-bold text-amber-950">{letter}</span>)}</h2>
          <p className="my-3">{clue}</p>
          <details><summary className="cursor-pointer font-semibold text-primary">Reveal answer</summary><p className="mt-2">{answer}</p></details>
        </section>)}</div>
      {checkout?.startsWith("https://") && <a className="mt-6 block rounded-xl bg-primary p-4 text-center font-bold text-primary-foreground" href={checkout}>Get 30 printable anagrams with answer keys · ₹299</a>}
    </main>
  </>;
}
