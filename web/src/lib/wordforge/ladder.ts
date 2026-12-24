// A stable bank of everyday words for suggested routes. Players may use any
// four-letter word in ENABLE. Keep this order stable for existing day links.
const bank = [
  ...new Set(
    (
      "cold cord card ward warm word worm work fork form farm harm hard herd head heal heat meat meal seal seat beat boat boot book look took cook cool pool poll pole pale sale salt " +
      "fall fail tail tall wall walk talk tank rank rain rail sail mail main pain paid laid land sand band hand hang sang song long gong gone tone bone cone core more mole hole home hope rope ripe ride side tide time lime line lane late lake make cake bake bike bite site kite " +
      "life lift gift sift soft sort port part park dark bark barn born burn turn turf surf sure pure cure care dare date gate game name same tame tape cape cave save wave wade wide wife rice nice mice mile pile file fine fire hire here hero zero " +
      "east fast last lost cost coat goat goal coal cool fool food good gold hold told bold bald ball bell belt best rest west nest next test tent bent sent sing ring king kind mind wind wild mild milk silk sink link pink pick pack back bark bank sink wink wing " +
      "blue clue club cube tube tune dune done dawn down town gown grow snow show slow flow glow blow flew free tree true trap trip drip drop crop shop ship chip chin thin then them team beam bear pear dear deer deep keep keen seen seed need feed feet feel fell tell well sell"
    )
      .toLowerCase()
      .split(" ")
      .filter((w) => w.length === 4),
  ),
];

export function oneChange(a: string, b: string) {
  return /^[a-z]{4}$/.test(b) && a.length === 4 && [...a].filter((letter, i) => letter !== b[i]).length === 1;
}

const edges = new Map(bank.map((w) => [w, bank.filter((other) => oneChange(w, other))]));

function routes(from: string, blocked: string[] = []) {
  const paths = new Map([[from, [from]]]);
  for (const [word, path] of paths) {
    for (const next of edges.get(word) ?? bank.filter((w) => oneChange(w, word))) {
      if (!paths.has(next) && !blocked.includes(next)) paths.set(next, [...path, next]);
    }
  }
  return paths;
}

const starts =
  "cold boat fire sand warm rain dark lime word gold book hand bell song work milk bear sail cake time".split(
    " ",
  );
const puzzles = starts.map((from) =>
  [...routes(from).values()].filter(
    (path) =>
      path.length >= 4 && path.length <= 7 && [...from].filter((c, i) => c !== path.at(-1)![i]).length >= 3,
  ),
);
export function ladder(day: number) {
  const choices = puzzles[day % starts.length];
  return choices[Math.floor(day / starts.length) % choices.length];
}

export function nextHint(path: string[], end: string) {
  return routes(path.at(-1)!, path.slice(0, -1)).get(end)?.[1];
}

export function stepError(word: string, path: string[], words: Set<string>) {
  if (!oneChange(path.at(-1)!, word)) return "Change exactly one letter. Keep the other three in place.";
  if (path.includes(word)) return "Already on your ladder. Undo to go back.";
  if (!words.has(word)) return "That word isn’t in the ENABLE list. Try another.";
  return "";
}

export function restoreLadder(raw: string | null, day: number, words: Set<string>) {
  const route = ladder(day);
  const initial = { path: [route[0]], hinted: false };
  try {
    const saved = JSON.parse(raw ?? "null");
    if (
      saved.day !== day ||
      typeof saved.hinted !== "boolean" ||
      !Array.isArray(saved.path) ||
      saved.path[0] !== route[0] ||
      saved.path.length > words.size
    )
      return initial;
    const path = [route[0]];
    for (const word of saved.path.slice(1)) {
      if (typeof word !== "string" || path.at(-1) === route.at(-1) || stepError(word, path, words))
        return initial;
      path.push(word);
    }
    return { path, hinted: saved.hinted as boolean };
  } catch {
    return initial;
  }
}
