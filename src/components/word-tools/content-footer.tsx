import Link from "next/link";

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
            <Link href="/" className="flex items-center gap-2 mb-3">
              <div className="h-7 w-7 rounded-md bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-extrabold text-sm">
                W
              </div>
              <span className="font-extrabold text-sm">WordForge</span>
            </Link>
            <p className="text-xs text-muted-foreground leading-relaxed">
              The fastest, cleanest word unscrambler on the internet. Built with
              privacy and speed in mind.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Tools</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#unscrambler" className="hover:text-foreground">Word Unscrambler</Link></li>
              <li><Link href="/#word-finder" className="hover:text-foreground">Word Finder</Link></li>
              <li><Link href="/#anagram" className="hover:text-foreground">Anagram Solver</Link></li>
              <li><Link href="/#wordle" className="hover:text-foreground">Wordle Helper</Link></li>
              <li><Link href="/#scrabble" className="hover:text-foreground">Scrabble Score</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/about" className="hover:text-foreground">About Us</Link></li>
              <li><Link href="/contact" className="hover:text-foreground">Contact</Link></li>
              <li><Link href="/privacy" className="hover:text-foreground">Privacy Policy</Link></li>
              <li><Link href="/terms" className="hover:text-foreground">Terms of Service</Link></li>
              <li><Link href="/dmca" className="hover:text-foreground">DMCA</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-sm mb-3">Resources</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link href="/#browse" className="hover:text-foreground">Browse Dictionary</Link></li>
              <li><Link href="/#faq" className="hover:text-foreground">FAQ</Link></li>
              <li><Link href="/#compare" className="hover:text-foreground">vs Competitors</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-6 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} WordForge. All rights reserved.
          </p>
          <p className="text-xs text-muted-foreground">
            Dictionary: 359,039 English words · Public domain
          </p>
        </div>
      </div>
    </footer>
  );
}
