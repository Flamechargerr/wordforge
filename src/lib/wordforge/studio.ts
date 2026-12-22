export const normalizeText = (s: string) => s.normalize("NFC").toLowerCase().replaceAll("’", "'");
export const tokens = (s: string) =>
  normalizeText(s).match(/[\p{L}\p{N}][\p{L}\p{M}\p{N}]*(?:'[\p{L}\p{M}\p{N}]+)*/gu) ?? [];
export function frequencies(s: string) {
  const words = tokens(s),
    counts = new Map<string, number>();
  for (const w of words) counts.set(w, (counts.get(w) ?? 0) + 1);
  return { total: words.length, rows: [...counts].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])) };
}
export function mirror(text: string) {
  const value = text
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\p{M}]/gu, "");
  const chars =
    typeof Intl.Segmenter !== "function"
      ? (value.match(/\P{M}\p{M}*/gu) ?? [])
      : Array.from(new Intl.Segmenter("en", { granularity: "grapheme" }).segment(value), (s) => s.segment);
  const reverse = chars.slice().reverse();
  return { value, reverse: reverse.join(""), index: chars.findIndex((c, i) => c !== reverse[i]) };
}
export function sounds(raw: string) {
  const byWord = new Map<string, string[]>(),
    rhymes = new Map<string, string[]>();
  // sounds-v1 has one line per spelling. Reject truncated downloads and HTML error pages.
  const rows = raw.trim().split(/\r?\n/);
  if (rows.length !== 124075) throw Error("Incomplete sound index");
  for (const row of rows) {
    if (!/^[a-z]+(?:'[a-z]+)? [01](?: [1-9]\d*\.[a-z0-9]+)+$/.test(row)) throw Error("Invalid sound entry");
    const [w, allowed, ...entries] = row.split(" ");
    byWord.set(w, entries);
    if (allowed === "1")
      for (const entry of entries) {
        const id = entry.split(".")[1];
        if (!rhymes.has(id)) rhymes.set(id, []);
        rhymes.get(id)!.push(w);
      }
  }
  if (byWord.size !== rows.length) throw Error("Duplicate sound entry");
  return { byWord, rhymes };
}
export type Sounds = ReturnType<typeof sounds>;
export function rhymeMatches(db: Sounds, word: string, count: number) {
  const words = new Set<string>();
  for (const sound of db.byWord.get(word) ?? []) {
    const id = sound.split(".")[1];
    for (const other of db.rhymes.get(id) ?? []) {
      if (other !== word && (!count || db.byWord.get(other)?.includes(count + "." + id))) words.add(other);
    }
  }
  return [...words].sort((a, b) => a.length - b.length || a.localeCompare(b));
}
export function syllables(db: Sounds, word: string) {
  const entries = db.byWord.get(word);
  if (entries) return { counts: [...new Set(entries.map((s) => Number(s.split(".")[0])))], estimate: false };
  if (!/^[a-z']+$/.test(word)) return { counts: [], estimate: false };
  const stem = word.replace(/([^aeiouy])le$/, "$1al").replace(/e$/, "");
  return { counts: [Math.max(1, stem.match(/[aeiouy]+/g)?.length ?? 0)], estimate: true };
}
export function hangman(list: string[], pattern: string, misses: string) {
  const seen = new Set(pattern + misses);
  const matches = list.filter(
    (w) =>
      w.length === pattern.length &&
      [...w].every((c, i) => (pattern[i] === "_" ? !seen.has(c) : pattern[i] === c && !misses.includes(c))),
  );
  const count = new Map<string, number>();
  for (const w of matches)
    for (const c of new Set(w)) if (!seen.has(c)) count.set(c, (count.get(c) ?? 0) + 1);
  return { matches, guesses: [...count].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])) };
}
export function shape(word: string) {
  const ids = new Map<string, string>();
  return [...word]
    .map((c) => {
      if (!ids.has(c)) ids.set(c, String.fromCharCode(65 + ids.size));
      return ids.get(c);
    })
    .join("");
}
export const skeleton = (word: string) => word.replace(/[aeiou]/g, "V").replace(/[a-z]/g, "C");
export function fillGaps(list: string[], pattern: string, tiles: string) {
  return list.filter((w) => {
    if (w.length !== pattern.length) return false;
    let left = tiles;
    for (let i = 0; i < pattern.length; i++) {
      if (pattern[i] !== "_") {
        if (w[i] !== pattern[i]) return false;
      } else if (tiles) {
        if (!left.includes(w[i])) return false;
        left = left.replace(w[i], "");
      }
    }
    return true;
  });
}
export function mix<T>(items: T[]) {
  const copy = items.slice();
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Conservative local grammar for short statements. Return original token indices
// so repeated words keep their identities and no words are invented.
const grammar: Record<string, string> = {
  S: "i you he she it we they",
  L: "cat dog boy girl children birds fox bird cats dogs kids fish",
  D: "the a an our my their his her your",
  N: "cat dog moon sun boy girl children birds fox book cake water tea apples milk ball shell stars train garden music school dinner rain sky flowers bird car cats dogs kids books fish",
  A: "big small little old new happy bright blue red green quick brown lazy tall beautiful",
  V: "like likes love loves enjoy enjoys chase chases chased see sees saw read reads eat eats ate drink drinks found play plays played sings sing sleeps sleep runs run ran shines shine laughs laugh fly jumps jump smiles smile is are am was were",
  O: "me you him her it us them",
  R: "quickly slowly quietly well brightly loudly today yesterday outside here there daily happily",
};
const templates = [
  "SV",
  "SVR",
  "SVA",
  "SVO",
  "SVN",
  "SVDN",
  "SVDAN",
  "SVNR",
  "DNV",
  "DNVR",
  "DNVA",
  "DNVO",
  "DLVDN",
  "DNVDN",
  "DANV",
  "DANVR",
  "DANVDN",
  "NV",
  "NVR",
  "LVN",
  "NVN",
  "NVDN",
  "ANV",
  "ANVR",
];
export function sentenceOrder(words: string[]) {
  const keys = words.map((w) => w.toLowerCase().replace(/[.!?,]+$/, ""));
  for (const template of templates) {
    if (template.length !== keys.length) continue;
    const order: number[] = [];
    for (const role of template) {
      const i = keys.findIndex((w, j) => !order.includes(j) && grammar[role].split(" ").includes(w));
      if (i < 0) break;
      order.push(i);
    }
    if (order.length === keys.length) return order;
  }
  return null;
}
