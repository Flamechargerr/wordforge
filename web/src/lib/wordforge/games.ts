const racks = [
  "listen",
  "garden",
  "teacher",
  "oranges",
  "diamond",
  "lantern",
  "station",
  "painter",
  "coaster",
  "related",
  "players",
  "reading",
  "triangle",
  "planets",
  "letters",
  "friends",
  "picture",
  "shelter",
  "trainer",
];
export function sprintRack(hash: string, day: number) {
  const supplied = hash.match(/^#rack-([a-z]{6,8})$/)?.[1];
  return [...(supplied ?? racks[day % racks.length])].sort().join("");
}
export function sprintError(word: string, rack: string, found: string[], dictionary: Set<string>) {
  if (!/^[a-z]{3,8}$/.test(word)) return "Use at least three letters from the rack.";
  if (found.includes(word)) return "Already counted. Try a different word.";
  let left = rack;
  for (const c of word) {
    if (!left.includes(c)) return "Use each tile only once per word.";
    left = left.replace(c, "");
  }
  return dictionary.has(word) ? "" : "That word isn’t in the ENABLE list.";
}

export function questions(day: number, sheets: { items: string[][] }[]) {
  // Three different topics. Keep distractors in the same topic as each clue.
  return [0, 1, 2].map((i) => {
    const items = sheets[(day + i * 5) % sheets.length].items;
    const index = (Math.floor(day / sheets.length) + 3 * i) % items.length;
    const [answer, clue] = items[index];
    const position = (day + i * 2) % 3;
    const choices = [1, 4].map((offset) => items[(index + offset) % items.length][0]);
    choices.splice(position, 0, answer);
    return { clue, choices, answer };
  });
}
