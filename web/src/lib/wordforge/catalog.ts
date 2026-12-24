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
    slug: "collection", title: "The full collection", amount: 599, count: "444 pages",
    format: "4 PDFs in one ZIP", color: "bg-[#ffe690]", mark: "PLAY",
    description: "All four A4 puzzle packs in one ZIP: word searches, mini crosswords, vocabulary worksheets and game night anagrams.",
    contents: "Includes 100 word searches, 100 mini crosswords, 20 vocabulary worksheets and 30 game night anagrams with solutions, across four A4 PDFs. Request the ZIP by email and wait for order confirmation before paying. Try the free samples below.",
  },
];

export const orderAddress = "tripathy.anamay23@gmail.com";
type Product = typeof catalog[number];

export function orderSubject(product: Product, kind: "request" | "reference" = "request") {
  const label = kind === "reference" ? "Payment reference" : "Pack request";
  return `WordForge ${label} · ${product.title} [${product.slug}] · ₹${product.amount}`;
}

export function orderLink(product: Product, kind: "request" | "reference" = "request") {
  const subject = orderSubject(product, kind);
  const body = kind === "reference"
    ? `I have a confirmed order for ${product.title} [${product.slug}], ₹${product.amount}.\r\nConfirmation date or order reference: \r\nUPI transaction reference: \r\nPlease deliver to the email address I used to place the order.`
    : `I'd like to request ${product.title} [${product.slug}], listed at ₹${product.amount}. Please confirm availability, the amount due, UPI instructions and the expected delivery time before I pay.`;
  return `mailto:${orderAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
