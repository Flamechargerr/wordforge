
/**
 * Footer used on legal/info subpages.
 * Same structure as the homepage footer, but as a server component.
 */
export function getContentFooter() {
  return (
    <footer className="border-t border-border mt-auto">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 mb-8">
          <div className="col-span-2 sm:col-span-1">
            <a href="/" className="flex items-center gap-2 mb-3">
              <div className="h-7 w-7 rounded-md bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-extrabold text-sm">
                W
              </div>
              <span className="font-extrabold text-sm">WordForge</span>
            </a>
            <p className="text-xs text-muted-foreground leading-relaxed">
              Word tools and printable games built with
              privacy and speed in mind.
            </p>
          </div>
          <div>
            <h2 className="font-semibold text-sm mb-3">Tools</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/#unscrambler" className="hover:text-foreground">Word Unscrambler</a></li>
              <li><a href="/#word-finder" className="hover:text-foreground">Word Finder</a></li>
              <li><a href="/#anagram" className="hover:text-foreground">Anagram Solver</a></li>
              <li><a href="/#wordle" className="hover:text-foreground">Wordle Helper</a></li>
              <li><a href="/#scrabble" className="hover:text-foreground">Scrabble Score</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-sm mb-3">Company</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/about" className="hover:text-foreground">About Us</a></li>
              <li><a href="/contact" className="hover:text-foreground">Contact &amp; sponsorships</a></li>
              <li><a href="/privacy" className="hover:text-foreground">Privacy Policy</a></li>
              <li><a href="/terms" className="hover:text-foreground">Terms of Service</a></li>
              <li><a href="/dmca" className="hover:text-foreground">DMCA</a></li>
            </ul>
          </div>
          <div>
            <h2 className="font-semibold text-sm mb-3">Resources</h2>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><a href="/practice/" className="hover:text-foreground">Daily scramble</a></li>
              <li><a href="/store/" className="hover:text-foreground">Print shop</a></li>
              <li><a href="/word-search-generator/" className="hover:text-foreground">Word search maker</a></li>
              <li><a href="/crossword-generator/" className="hover:text-foreground">Crossword maker</a></li>
              <li><a href="/#browse" className="hover:text-foreground">Browse Dictionary</a></li>
              <li><a href="/#faq" className="hover:text-foreground">FAQ</a></li>
              <li><a href="/blog/rack-workshop/" className="hover:text-foreground">Practice drills</a></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} WordForge. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Dictionary: 172,823 English words · Public domain
          </p>
        </div>
      </div>
    </footer>
  );
}
