export const catalog = [
  {
    slug: "search", title: "Word searches", amount: 149, count: "100 grids",
    format: "200 pages · PDF", color: "bg-[#c8f28f]", mark: "FIND",
    description: "Start with straight lines, then hunt in eight directions. Eight words to spot on every sheet.",
    contents: "20 themed grids and 80 mixed rounds. The first 40 use horizontal and vertical words. The final 60 add diagonals and backwards words. Pages 101–200 show the solution paths.",
  },
  {
    slug: "cross", title: "Mini crosswords", amount: 199, count: "100 puzzles",
    format: "200 pages · PDF", color: "bg-[#ffd2b6]", mark: "CLUE",
    description: "Eight connected answers per grid. Solve by yourself or share the across and down clues with a partner.",
    contents: "20 themed mini crosswords and 80 mixed rounds. Every puzzle has eight numbered clues, answer lengths and a corresponding filled grid in the second half.",
  },
  {
    slug: "vocabulary", title: "Vocabulary lab", amount: 99, count: "20 worksheets",
    format: "40 pages · PDF", color: "bg-[#bde7fa]", mark: "LEARN",
    description: "Match words to meanings, then use them in a sentence. Explore the coast, the night sky and 18 more themes.",
    contents: "160 words in 20 themed sets. Each worksheet includes eight clue matches and a writing prompt. Pages 21–40 include matching keys and guidance for checking sentences.",
  },
  {
    slug: "anagrams", title: "Game night anagrams", amount: 299, count: "30 clues",
    format: "4 pages · PDF", color: "bg-[#ded1ff]", mark: "MIX",
    description: "Three rounds of scrambled letters with a clue for every answer. Keep the final page for the host.",
    contents: "Ten puzzles per round, increasing in length from everyday objects to longer answers. Includes scoring space, a separate key and a tie-breaker.",
  },
  {
    slug: "collection", title: "The full collection", amount: 599, count: "All 4 packs",
    format: "444 pages · ZIP", color: "bg-[#ffe690]", mark: "PLAY",
    description: "Get all four printable packs together. Save ₹147 compared with ordering them separately.",
    contents: "One ZIP containing the four PDFs shown in the shop. The search, crossword and vocabulary books revisit the same 160 words in different activities. The anagrams use a separate set.",
  },
];

export const orderAddress = "tripathy.anamay23@gmail.com";
export function orderLink(product: typeof catalog[number], paid = false) {
  const item = `WordForge · ${product.title} (₹${product.amount})`;
  const subject = paid ? `Payment reference · ${item}` : `Availability · ${item}`;
  const body = paid
    ? `I ordered ${item}. Please deliver to this email address. My UPI transaction reference is: `
    : `I would like to order ${item}. Please confirm availability, delivery time and payment details before I pay.`;
  return `mailto:${orderAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
