export type Entry = { word: string; clue: string };
export type Placement = Entry & { x: number; y: number; dx: number; dy: number; number: number };
export type Puzzle = { rows: string[][]; placed: Placement[]; skipped: string[] };

export function parseEntries(text: string, crossword: boolean): Entry[] {
  const lines = text.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (lines.length < 2 || lines.length > 12) throw Error("Enter 2 to 12 words, one per line.");
  const seen = new Set<string>();
  return lines.map((line, i) => {
    const [raw, ...rest] = line.split(":");
    const word = raw.trim().toUpperCase();
    const clue = rest.join(":").trim();
    if (!/^[a-zA-Z]{3,14}$/.test(raw.trim())) throw Error(`Line ${i + 1} needs 3–14 English letters without spaces.`);
    if (seen.has(word)) throw Error(`${word} appears twice. Use each answer once.`);
    if (crossword && (!clue || clue.length > 65)) throw Error(`Line ${i + 1} needs a colon and a clue of 1–65 characters.`);
    if (!crossword && rest.length) throw Error("Enter one plain word on each line.");
    seen.add(word);
    return { word, clue };
  });
}

// A stable seed keeps the printable key and the worksheet in sync.
function randomSource(seed: number) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}
function shuffled<T>(items: T[], random: () => number) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}
function grid(size: number) {
  return Array.from({ length: size }, () => Array<string>(size).fill(""));
}

export function wordSearch(entries: Entry[], seed: number, advanced: boolean): Puzzle {
  const random = randomSource(seed);
  const size = Math.max(10, entries.length, ...entries.map(e => e.word.length));
  const dirs = advanced ? [[1,0],[0,1],[1,1],[-1,1],[-1,0],[0,-1],[1,-1],[-1,-1]] : [[1,0],[0,1]];
  for (let attempt = 0; ; attempt++) {
    const rows = grid(size);
    const placed: Placement[] = [];
    const order = shuffled(entries, random).sort((a,b) => b.word.length - a.word.length);
    for (const entry of order) {
      const letters = [...entry.word];
      for (let t = 0; t < 100; t++) {
        // Fall back to one word per row on very dense inputs.
        const [dx,dy] = attempt >= 8 ? [1,0] : dirs[Math.floor(random() * dirs.length)];
        const start = (delta: number) => {
          const span = Math.abs(delta) * (letters.length - 1);
          return Math.floor(random() * (size - span)) + (delta < 0 ? span : 0);
        };
        const x = start(dx), y = attempt >= 8 ? placed.length : start(dy);
        const cells = letters.map((_,i) => rows[y+i*dy][x+i*dx]);
        if (cells.every(Boolean) || cells.some((c,i) => c && c !== letters[i])) continue;
        letters.forEach((c,i) => { rows[y+i*dy][x+i*dx] = c; });
        placed.push({...entry,x,y,dx,dy,number:placed.length + 1});
        break;
      }
    }
    if (placed.length === entries.length) {
      for (const row of rows) for (let i=0;i<size;i++) row[i] ||= String.fromCharCode(65 + Math.floor(random()*26));
      return { rows, placed, skipped: [] };
    }
  }
}

export function crossword(entries: Entry[], seed: number): Puzzle {
  const random = randomSource(seed);
  const size = 19;
  let best: Puzzle | undefined;
  for (let attempt = 0; attempt < 40; attempt++) {
    const rows = grid(size);
    const placed: Placement[] = [];
    const todo = shuffled(entries, random);
    const put = (entry: Entry, x: number, y: number, dx: number, dy: number) => {
      placed.push({...entry,x,y,dx,dy,number:0});
      [...entry.word].forEach((c,i) => { rows[y+i*dy][x+i*dx] = c; });
    };
    const first = todo.shift()!;
    put(first,Math.floor((size-first.word.length)/2),9,1,0);
    // Only join on identical letters. Empty side cells prevent accidental extra clues.
    for (let missed = 0; missed < todo.length;) {
      const entry = todo.shift()!;
      const word = entry.word;
      let choice: number[] | undefined;
      let high = -Infinity;
      for (const anchor of placed) {
        const dx = anchor.dy, dy = anchor.dx;
        for (let a=0;a<anchor.word.length;a++) for (let b=0;b<word.length;b++) {
          if (word[b] !== anchor.word[a]) continue;
          const x = anchor.x + a*anchor.dx - b*dx, y = anchor.y + a*anchor.dy - b*dy;
          const at = (i:number, side=0) => rows[y+i*dy+side*dx]?.[x+i*dx+side*dy];
          if (at(0) === undefined || at(word.length-1) === undefined || at(-1) || at(word.length)) continue;
          let hits=0, valid=true;
          for (let i=0;i<word.length;i++) {
            if (at(i)) {
              if (at(i)!==word[i] || at(i-1) || at(i+1)) { valid=false; break; }
              hits++;
            } else if (at(i,1) || at(i,-1)) { valid=false; break; }
          }
          if (!valid) continue;
          const score=hits*10+random()*3-Math.hypot(x+dx*word.length/2-9,y+dy*word.length/2-9);
          if (score>high) { choice=[x,y,dx,dy]; high=score; }
        }
      }
      if (choice) {
        put(entry,choice[0],choice[1],choice[2],choice[3]);
        missed=0;
      } else { todo.push(entry); missed++; }
    }
    if (best && best.placed.length >= placed.length) continue;
    const left=Math.min(...placed.map(p=>p.x)), top=Math.min(...placed.map(p=>p.y));
    const right=Math.max(...placed.map(p=>p.x+p.dx*(p.word.length-1)));
    const bottom=Math.max(...placed.map(p=>p.y+p.dy*(p.word.length-1)));
    const numbers = new Map<number,number>();
    placed.sort((a,b)=>a.y-b.y || a.x-b.x);
    for (const p of placed) {
      p.x-=left; p.y-=top;
      const key=p.y*size+p.x;
      if (!numbers.has(key)) numbers.set(key,numbers.size+1);
      p.number=numbers.get(key)!;
    }
    best={rows:rows.slice(top,bottom+1).map(r=>r.slice(left,right+1)),placed,skipped:todo.map(e=>e.word)};
    if (!todo.length) break;
  }
  return best!;
}
