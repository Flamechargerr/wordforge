// Different cycle lengths vary the combinations without a server or stored profile.
const levels = [
  [
    "KITE|Flies on a string",
    "DRUM|Hit it to keep the beat",
    "MOON|Earth’s natural satellite",
    "FORK|Has prongs for eating",
    "BELL|Rings at the end of class",
    "WOLF|Wild cousin of a dog",
    "MINT|Herb used in toothpaste",
    "RAIN|Falls from clouds in drops",
    "SOCK|Goes between foot and shoe",
    "BOOK|A story between covers",
    "FISH|Swims with fins",
    "LION|Big cat with a mane",
    "BOAT|Small vessel on water",
    "WIND|Moving air",
    "CAKE|Birthday dessert",
    "SAND|Tiny grains on a beach",
    "LEAF|Grows on a branch",
  ],
  [
    "TIGER|Striped big cat",
    "CLOUD|May bring rain",
    "BRUSH|Tool for painting",
    "LIGHT|What a lamp gives off",
    "APPLE|Fruit with a core",
    "STONE|Small piece of rock",
    "PIANO|Instrument with black and white keys",
    "CLOCK|Tells the time",
    "RIVER|Flows toward a sea or lake",
    "HONEY|Sweet food made by bees",
    "TRAIN|Runs on rails",
    "SPOON|Use it for soup",
    "WHEEL|A bicycle has two",
    "CHAIR|Seat with a back",
    "SHEEP|Farm animal with wool",
    "PEACH|Fuzzy fruit with a stone",
    "STORM|Wild weather",
    "GRAPE|Fruit that becomes a raisin",
    "FLAME|Bright part of a fire",
  ],
  [
    "LANTERN|Portable light with a handle",
    "PLANET|A world orbiting a star",
    "WINDOW|Glass opening in a wall",
    "GUITAR|Six-string instrument",
    "BASKET|Woven container",
    "ORANGE|Fruit and color",
    "PENCIL|Writes with graphite",
    "GARDEN|A place to grow flowers",
    "MAGNET|Attracts iron",
    "CASTLE|Fortified home with towers",
    "PILLOW|Rest your head on it",
    "CANDLE|Wax with a wick",
    "TUNNEL|Passage through a hill",
    "BRIDGE|Crosses a gap",
    "NEEDLE|Sewing tool with an eye",
    "BUTTON|Fastens a shirt",
    "FOREST|A large area of trees",
    "ROCKET|Carries a satellite into space",
    "CAMERA|Takes photographs",
    "KETTLE|Boils water for tea",
    "SPIDER|Eight-legged web maker",
    "PARROT|Bird that can mimic speech",
    "HELMET|Protects a cyclist’s head",
  ],
];

export function round(day: number) {
  return levels.map((level) => {
    const [answer, clue] = level[day % level.length].split("|");
    const rack = [...answer];
    let seed = day;
    for (let i = rack.length - 1; i > 0; i--) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const j = seed % (i + 1);
      [rack[i], rack[j]] = [rack[j], rack[i]];
    }
    if (rack.join("") === answer) rack.push(rack.shift()!);
    return { answer, clue, letters: rack.join(" ") };
  });
}

export const DAY = 86_400_000;
export const epochDay = (ms: number) => Math.floor(ms / DAY);
export const untilMidnight = (ms: number) => (epochDay(ms) + 1) * DAY - ms;
export const dateLabel = (day: number) => new Date(day * DAY).toISOString().slice(0, 10);

export function challenge(hash: string, today: number) {
  const day = Number(hash.match(/^#day-(\d{5})$/)?.[1]);
  return day > 0 && day <= today ? day : today;
}

export type Progress = { index: number; results: boolean[]; credited: boolean };
export type Rounds = Record<number, Progress>;
export const start: Progress = { index: 0, results: [], credited: false };
export const stage = (p: Progress) => p.index + p.results.length;
export const score = (p: Progress) => p.results.filter(Boolean).length;

export function parseProgress(raw: string | null): Progress | null {
  try {
    const { index, results, credited } = JSON.parse(raw ?? "null");
    if (
      Number.isInteger(index) &&
      index >= 0 &&
      index <= 3 &&
      Array.isArray(results) &&
      results.length <= 3 &&
      (results.length === index || results.length === index + 1) &&
      results.every((value) => typeof value === "boolean") &&
      typeof credited === "boolean" &&
      (!credited || results.length === 3)
    ) {
      return { index, results, credited };
    }
  } catch {
    /* Ignore unreadable entries independently. */
  }
  return null;
}

// Each word has two steps, finalizing its result and advancing past it.
export function advance(p: Progress, expected: number, action: boolean | "next", isToday: boolean) {
  if (stage(p) !== expected || p.index === 3) return p;
  if (action === "next") {
    return p.results.length > p.index ? { ...p, index: p.index + 1 } : p;
  }
  if (p.results.length !== p.index) return p;
  return { ...p, results: [...p.results, action], credited: isToday && p.index === 2 };
}

export function merge(a: Progress, b: Progress) {
  if (a.credited !== b.credited) return a.credited ? a : b;
  return stage(a) >= stage(b) ? a : b;
}

export function stats(rounds: Rounds, today: number) {
  const days = Object.keys(rounds)
    .map(Number)
    .filter((day) => day <= today && rounds[day].credited)
    .sort((a, b) => a - b);
  let previous = -1,
    run = 0,
    longest = 0;
  for (const day of days) {
    run = previous === day - 1 ? run + 1 : 1;
    longest = Math.max(longest, run);
    previous = day;
  }
  return { current: previous >= today - 1 ? run : 0, longest, total: days.length };
}
