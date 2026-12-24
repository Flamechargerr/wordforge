import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { Maker } from "./maker";
import "./maker.css";

export function MakerPage({cross}:{cross:boolean}) {
  return <>
    <SiteHeader/>
    <main id="main-content" className="puzzle-page mx-auto w-full max-w-6xl px-4 py-10 sm:px-8">
      <div className="controls mb-7">
        <a className="font-semibold text-primary" href="/store/">← Print shop</a>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">{cross?"Crossword":"Word search"} generator</h1>
        <p className="mt-3 text-lg text-muted-foreground">{cross?"Write a clue for each answer. Shared letters connect the grid.":"Build a hidden-word puzzle from your own list."} Free to print, with a separate answer key.</p>
      </div>
      <Maker cross={cross}/>
      <section className="controls mt-10 space-y-3 rounded-2xl border p-6 leading-relaxed">
        <h2 className="text-xl font-bold">{cross?"How to get more answers to cross":"How to choose a difficulty"}</h2>
        <p>{cross?"Start with a longer answer. Add words sharing different letters with it. For example, MOON and STAR have no common letters, but ORBIT can connect them through O and R. Check the placed count before printing. A new layout tries a different arrangement.":"For a first puzzle, use five short words on one theme. Leave diagonals off so readers can scan left to right and top to bottom. For a harder round, mix similar spellings and turn on all eight directions. Check the answer sheet for each intended path."}</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-semibold text-primary underline">
          <a href={cross?"/word-search-generator/":"/crossword-generator/"}>Try the {cross?"word search":"crossword"} maker</a>
          <a href={cross?"/store/cross/":"/store/search/"}>See 100 ready-made puzzles</a>
        </div>
      </section>
    </main>
    {getContentFooter()}
  </>;
}
