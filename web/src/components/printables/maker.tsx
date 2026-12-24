"use client";

import { useState } from "react";
import { Printer, RefreshCw } from "lucide-react";
import { crossword, wordSearch, parseEntries, type Puzzle } from "@/lib/wordforge/puzzles";

const example = [
  "PLANET: A world that orbits a star", "MOON: Earth's natural satellite",
  "STAR: The Sun is one", "ORBIT: Path around another body",
  "COMET: An icy object with a bright tail", "ROCKET: A vehicle for space travel",
  "CRATER: A hollow left by an impact", "SPACE: The expanse beyond our atmosphere",
];

function Sheet({puzzle, cross, answers, title, advanced}:{
  puzzle:Puzzle; cross:boolean; answers:boolean; title:string; advanced:boolean;
}) {
  const {rows,placed}=puzzle;
  const width=rows[0].length;
  const height=rows.length;
  const cell=36;
  const numbers=new Map(placed.map(p=>[p.y*width+p.x,p.number]));
  return <div className="sheet">
    <p className="text-xs font-bold uppercase tracking-[.2em] text-emerald-800">WordForge · {answers?"Answer key":cross?"Crossword":"Word search"}</p>
    <h2 className="mt-2 break-words text-2xl font-bold">{title}</h2>
    <p className="mt-1 text-sm">{cross?"Use the clues below. Write one letter per square.":advanced?"Search in all eight directions, including backwards.":"Look from left to right and top to bottom."}</p>
    <svg viewBox={`-1 -1 ${width*cell+2} ${height*cell+2}`} role="img" aria-label={`${width} by ${height} ${cross?"crossword":"word search"} ${answers?"solution":"grid"}`} className="mx-auto my-6 block max-h-[460px] w-full">
      {rows.map((row,y)=>row.map((c,x)=>c&&<g key={y*width+x} transform={`translate(${x*cell},${y*cell})`}>
        <rect width={cell} height={cell} stroke={cross?"#183e36":"#c6d8d0"} fill="white"/>
        {cross&&numbers.has(y*width+x)&&<text x="2" y="11" fontSize="10" fontWeight="bold">{numbers.get(y*width+x)}</text>}
        {(!cross||answers)&&<text x="18" y={cross?28:25} fontSize={cross?18:20} fontWeight="600" textAnchor="middle">{c}</text>}
      </g>))}
      {!cross && answers && placed.map(p=><line key={p.word} stroke="#04805c" strokeOpacity=".35" strokeLinecap="round" strokeWidth="24"
        x1={(p.x+.5)*cell} y1={(p.y+.5)*cell} x2={(p.x+.5+p.dx*(p.word.length-1))*cell} y2={(p.y+.5+p.dy*(p.word.length-1))*cell}/>)}
    </svg>
    {cross ? <div className="clues grid gap-5 sm:grid-cols-2">
      {["Across","Down"].map((name,i)=><div key={name}><h3 className="mb-1 font-bold">{name}</h3>
        {placed.filter(p=>p.dy===i).map(p=><p key={p.word} className="mb-1 break-words text-sm"><strong>{p.number}.</strong> {answers?p.word:`${p.clue} (${p.word.length})`}</p>)}
      </div>)}
    </div> : <ul className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-mono font-bold">{placed.map(p=><li key={p.word}>{p.word}</li>)}</ul>}
  </div>;
}

export function Maker({cross}:{cross:boolean}) {
  const initial=example.map(line=>cross?line:line.split(":")[0]).join("\n");
  const [draft,setDraft]=useState(initial);
  const [title,setTitle]=useState("Space explorers");
  const [advanced,setAdvanced]=useState(false);
  const [answers,setAnswers]=useState(false);
  const [error,setError]=useState("");
  const [built,setBuilt]=useState(()=>{
    const words=parseEntries(initial,cross);
    return {draft,advanced,seed:42,puzzle:cross?crossword(words,42):wordSearch(words,42,false)};
  });
  const dirty=built.draft!==draft||advanced!==built.advanced;
  function generate(){
    try{
      const words=parseEntries(draft,cross);
      const seed=built.seed+1;
      const puzzle=cross?crossword(words,seed):wordSearch(words,seed,advanced);
      if(puzzle.placed.length<2) throw Error("These answers cannot cross. Add words that share a letter.");
      setBuilt({draft,advanced,seed,puzzle});
      setError(""); setAnswers(false);
    }catch(e){setError(e instanceof Error?e.message:"Please check your words.");}
  }
  const printable=!dirty&&!error;
  const name=title.trim()||(cross?"My crossword":"My word search");
  return <div className="maker grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
    <div className="controls space-y-4 rounded-3xl border bg-card p-5 sm:p-6">
      <label className="block font-semibold">Worksheet title
        <input className="mt-2 w-full rounded-xl border bg-background p-3 font-normal" value={title} maxLength={48} onChange={e=>setTitle(e.target.value)}/>
      </label>
      <label className="block font-semibold">{cross?"Answers and clues":"Your words"}
        <span className="my-2 block text-sm font-normal text-muted-foreground">2–12 entries, one per line. Use 3–14 English letters per word. {cross?"Follow each answer with a colon and a clue of up to 65 characters.":""}</span>
        <textarea className="w-full rounded-xl border bg-background p-3 font-mono text-sm font-normal leading-relaxed" rows={cross?12:9} value={draft} spellCheck={false} onChange={e=>{setDraft(e.target.value);setError("");}}/>
      </label>
      {!cross&&<label className="flex cursor-pointer items-center gap-3 text-sm font-medium"><input type="checkbox" className="size-5" checked={advanced} onChange={e=>setAdvanced(e.target.checked)}/>Include diagonals and backwards words</label>}
      <div className="flex gap-3">
        <button className="flex min-h-12 grow items-center justify-center gap-2 rounded-xl bg-primary px-3 font-bold text-primary-foreground" onClick={generate}><RefreshCw size={17} aria-hidden/>{dirty?"Generate puzzle":"New layout"}</button>
        <button className="min-h-12 rounded-xl border px-4" onClick={()=>{setDraft("");setTitle("");setError("");}}>Clear</button>
      </div>
      {error&&<p role="alert" className="font-medium text-red-700 dark:text-red-300">{error}</p>}
      <p className="text-sm text-muted-foreground">Your list stays in this browser. Print directly or choose Save as PDF in your print dialog.</p>
    </div>
    <div className="preview min-w-0">
      <div className="controls mb-3 flex flex-wrap items-center justify-between gap-2">
        <button className="min-h-11 rounded-xl border px-4 font-semibold disabled:opacity-50" disabled={!printable} onClick={()=>setAnswers(!answers)}>{answers?"Hide answers":"Show answers"}</button>
        <button className="flex min-h-11 items-center gap-2 rounded-xl bg-primary px-4 font-semibold text-primary-foreground disabled:opacity-50" disabled={!printable} onClick={()=>window.print()}><Printer size={18} aria-hidden/>Print + key</button>
      </div>
      <div className="controls mb-4 text-sm" role="status">
        {!printable?"Generate your puzzle to update the preview.":built.puzzle.skipped.length?
          <p className="rounded-xl bg-amber-100 p-3 text-amber-950">Left out of this layout: {built.puzzle.skipped.join(", ")}. Try a new layout or use answers with more shared letters.</p>:
          <p>{built.puzzle.placed.length} words placed · Prints two pages, puzzle first and key second.</p>}
      </div>
      {printable&&<>
        <div className={answers?"blank hidden":"blank"}><Sheet puzzle={built.puzzle} cross={cross} answers={false} title={name} advanced={advanced}/></div>
        <div className={answers?"solution":"solution hidden"}><Sheet puzzle={built.puzzle} cross={cross} answers title={name} advanced={advanced}/></div>
      </>}
    </div>
  </div>;
}
