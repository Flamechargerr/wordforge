import assert from "node:assert/strict";
import {execFileSync} from "node:child_process";
import {mkdtempSync,rmSync} from "node:fs";
import {tmpdir} from "node:os";
import {join} from "node:path";
import {createRequire} from "node:module";
import test from "node:test";

test("ENABLE racks, valid signatures, blank scores and tile values",()=>{
  const dir=mkdtempSync(join(tmpdir(),"wordforge-"));
  try {
    const require=createRequire(import.meta.url);
    execFileSync(process.execPath,[require.resolve("typescript/bin/tsc"),"--outDir",dir,"--target","es2022","--module","commonjs","--skipLibCheck","src/lib/wordforge/solver.ts","src/lib/wordforge/build-dictionary.ts"]);
    const dict=require(join(dir,"build-dictionary.js")).loadBuildDictionary();
    const {solve,calculateWWFScore}=require(join(dir,"solver.js"));
    assert.equal(dict.totalWords,172823);
    for (const [sig,words] of dict.index) for(const word of words) assert.equal([...word].sort().join(""),sig);
    const results=solve(dict,"listen").words.map(e=>e.word);
    assert.equal(results.length,90);
    assert(results.includes("silent"));
    for(const word of results)assert(dict.wordSet.has(word) && !["enl","isl","lst","ln","intl","isnt"].includes(word));
    assert.equal(solve(dict,"?at").words.find(e=>e.word==="cat").score,2);
    assert.equal(calculateWWFScore("ylnujv"),24);
  } finally {rmSync(dir,{recursive:true,force:true});}
});
