import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata = {
  title: "Five word game drills for a 15-minute practice session",
  description: "Practice Scrabble cross-scoring, duplicate Wordle letters, exact anagrams, vocabulary recall and crossword patterns with worked answers.",
  alternates: { canonical: "/blog/rack-workshop/" },
};

const drills = [
  {
    name: "Scrabble • Count the crossing word",
    question: "An A sits directly above an empty double-letter square. Place O immediately left of the square and X on it to spell OX across and AX down. No other letters touch. How many points do you earn?",
    answer: "34. The new X earns 16 in each direction. Add one for the O in OX and one for the A in AX. With a blank representing X, the same play scores just two. A premium only applies when you first cover it.",
    repeat: "Move the bonus under the O instead. OX scores 10 and AX scores 9. This 15-point swing is why checking cross words can beat hunting for a longer play.",
    tool: "Check base tile values", url: "/scrabble-score/",
  },
  {
    name: "Wordle • Read two copies of one letter",
    question: "Try ALLEY against the hidden word PANEL. Before revealing the answer, mark exact matches, then allocate the remaining letters from left to right. What happens to the two Ls?",
    answer: "A is yellow. The first L is yellow and the second L is gray. E is green and Y is gray. The answer has exactly one L, outside positions two and three. Gray on a repeated letter limits the count.",
    repeat: "Now use BELLY as the answer. Both Ls and the Y are green. E moves from green to yellow. Writing a minimum and maximum count beside each repeated letter makes the difference easy to spot.",
    tool: "Test the feedback", url: "/wordle-helper/",
  },
  {
    name: "Anagrams • Spend every tile",
    question: "Use all seven tiles in C A R E T S E to name folds in paper. Set aside the ending ES and rearrange the five remaining letters.",
    answer: "CREASES needs two S tiles, so it cannot work. The rack spells CREATES. The tempting clue is impossible with these letters. Replace T with S and try again. The remaining C R E A S plus ES now makes CREASES.",
    repeat: "For a fair puzzle, try the clue “makes something new” with the original rack. When a clue feels convincing, check the sorted letters ACEERST before accepting it.",
    tool: "Compare exact anagrams", url: "/anagram-solver/",
  },
  {
    name: "Vocabulary • Remember a word in context",
    question: "A bell sounds faint in the distance. A runner feels faint after a sprint. Which sense describes a weak signal, and which describes a person about to lose consciousness?",
    answer: "The bell is barely audible. The runner feels dizzy. The same adjective changes meaning with the noun. A faint outline on a map returns to the weak-signal sense, this time for sight.",
    repeat: "Close the example and write two sentences with LIGHT, one about weight and one about brightness. Tomorrow, reconstruct both without looking. Count a point only if the context tells a partner which meaning you intended.",
    tool: "Browse definitions", url: "/words/",
  },
  {
    name: "Crosswords • Separate the pattern from the clue",
    question: "Five squares read _ A _ I _. The clue is “broadcast receiver.” Can you find two words that fit the pattern before choosing one?",
    answer: "RADIO and HABIT both fit. Only RADIO answers the clue. If the first crossing suggests H, reconsider that crossing before committing the rest of the grid.",
    repeat: "Play in pairs. One player gives a pattern, the other proposes two candidates, then the first player writes a clue that rules one out. Switch roles after three rounds.",
    tool: "Try a positional search", url: "/crossword-solver/",
  },
];

export default function Workshop() {
  return <>
    <SiteHeader />
    <main id="main-content" className="mx-auto max-w-3xl px-5 py-10">
      <a href="/blog/" className="text-primary underline">Word game guides</a>
      <h1 className="mt-4 text-4xl font-bold tracking-tight">Five drills for your next game night</h1>
      <p className="my-5 leading-7">Give each puzzle three minutes. Solve it on paper, explain your choice, then open the answer. One clue deliberately asks for an impossible rack. Can you catch it?</p>
      {drills.map(d => <section className="border-t py-7 space-y-4 leading-7" key={d.url}>
        <h2 className="text-2xl font-bold">{d.name}</h2>
        <p>{d.question}</p>
        <details className="rounded-xl border bg-card p-4">
          <summary className="font-semibold cursor-pointer text-primary">Show the reasoning</summary>
          <p className="mt-3">{d.answer}</p><p className="mt-3">{d.repeat}</p>
        </details>
        <a className="inline-block underline text-primary" href={d.url}>{d.tool} →</a>
      </section>)}
      <a className="underline" href="/practice/">Play five more free anagrams</a>
    </main>
    {getContentFooter()}
  </>;
}
