// Node 22.18+ or Node 22.6+ with --experimental-strip-types
import assert from "node:assert/strict";
import test from "node:test";
import { crossword, parseEntries, wordSearch } from "../src/lib/wordforge/puzzles.ts";

const words = parseEntries("PLANET\nMOON\nSTAR\nORBIT\nCOMET\nROCKET\nCRATER\nSPACE",false);

function verify({rows,placed,skipped},entries) {
  assert.deepEqual([...placed.map(p=>p.word),...skipped].sort(), entries.map(e=>e.word).sort());
  for(const p of placed) {
    const found = [...p.word].map((_,i)=>rows[p.y+i*p.dy][p.x+i*p.dx]).join("");
    assert.equal(found,p.word);
  }
}

test("Reject malformed entries instead of silently dropping words",()=>{
  for(const value of ["","one","one\nONE","two words\ncat","123\ndog","go\ncat","a".repeat(15)+"\nbat"]) {
    assert.throws(()=>parseEntries(value,false));
  }
  assert.throws(()=>parseEntries("ONE: first\nTWO",true));
  assert.equal(parseEntries("one: clue: part two\ntwo: second",true)[0].clue,"clue: part two");
});

test("Word searches fit all the words and respect direction settings",()=>{
  const dense = Array.from({length:12},(_,i)=>({word:String.fromCharCode(65+i).repeat(14),clue:""}));
  for(let seed=0;seed<100;seed++) for(const entries of [words,dense]){
    const puzzle=wordSearch(entries,seed,seed%2===1);
    verify(puzzle,entries);
    assert.equal(puzzle.skipped.length,0);
    if(seed%2===0)assert.ok(puzzle.placed.every(p=>p.dx+p.dy===1 && Math.min(p.dx,p.dy)===0));
  }
});

test("No accidental crossword runs and one number per starting square",()=>{
  for(let seed=0;seed<100;seed++){
    const puzzle=crossword(words,seed);
    verify(puzzle,words);
    const {rows,placed}=puzzle;
    const columns=rows[0].map((_,i)=>rows.map(r=>r[i]));
    const runs=[...rows,...columns].flatMap(r=>r.map(c=>c||" ").join("").match(/[A-Z]{2,}/g)??[]);
    assert.deepEqual(runs.sort(),placed.map(p=>p.word).sort());
    assert.equal(placed.length,words.length);
    const starts=new Map();
    for(const p of placed){
      const key=p.x+","+p.y;
      if(!starts.has(key))starts.set(key,starts.size+1);
      assert.equal(p.number,starts.get(key));
    }
  }
  const disconnected=crossword(parseEntries("DOG: pet\nCAT: feline",true),1);
  assert.equal(disconnected.skipped.length,1);
});
