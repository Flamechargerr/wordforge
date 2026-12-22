const sections = {
  Tools: [
    ["/unscramble/", "Word Unscrambler"],
    ["/word-finder/", "Word Finder"],
    ["/anagram-solver/", "Anagram Solver"],
    ["/crossword-solver/", "Crossword Solver"],
    ["/jumble-solver/", "Jumble Solver"],
    ["/wordle-helper/", "Wordle Helper"],
    ["/scrabble-score/", "Scrabble Score"],
    ["/tools/", "Writing & puzzle tools"],
    ["/word-counter/", "Word Counter"],
  ],
  Dictionary: [
    ["/words/", "Word definitions"],
    ["/words-starting-with/a/", "Words by letter"],
    ["/letter-words/5/a/", "Five-letter words"],
    ["/words-ending-with/ing/", "Words by suffix"],
    ["/unscramble/listen/", "Unscramble LISTEN"],
    ["/#browse", "Browse dictionary"],
    ["/#faq", "FAQ"],
  ],
  "Play & print": [
    ["/practice/", "Daily scramble"],
    ["/word-ladder/", "Word ladder"],
    ["/word-games/", "Sprint & quiz"],
    ["/worksheets/", "Free worksheets"],
    ["/store/", "Print shop"],
    ["/word-search-generator/", "Word search maker"],
    ["/crossword-generator/", "Crossword maker"],
    ["/blog/", "Guides"],
    ["/blog/rack-workshop/", "Practice drills"],
    ["/best-scrabble-sets/", "Scrabble buying guide"],
  ],
  Company: [
    ["/about/", "About us"],
    ["/contact/", "Contact & sponsorships"],
    ["/privacy/", "Privacy policy"],
    ["/terms/", "Terms of service"],
    ["/affiliate-disclosure/", "Affiliate disclosure"],
    ["/dmca/", "DMCA"],
  ],
};

export function getContentFooter() {
  return (
    <footer className="mt-auto border-t print:hidden">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-8">
        <a href="/" className="inline-flex min-h-11 items-center gap-2 font-extrabold">
          <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-primary text-primary-foreground">W</span>
          WordForge
        </a>
        <nav aria-label="Footer" className="my-6 grid grid-cols-2 gap-5 text-sm sm:grid-cols-4">
          {Object.entries(sections).map(([title, links]) => (
            <div key={title}>
              <h2 className="mb-2 font-semibold">{title}</h2>
              <ul className="text-muted-foreground">
                {links.map(([href, label]) => (
                  <li key={href}><a href={href} className="hover:text-foreground hover:underline">{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </nav>
        <div className="flex flex-wrap justify-between gap-2 border-t pt-5 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} WordForge. All rights reserved.</p>
          <p>As an Amazon Associate we earn from qualifying purchases.</p>
        </div>
      </div>
    </footer>
  );
}
