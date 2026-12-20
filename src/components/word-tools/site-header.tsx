"use client";

import { useState, useCallback } from "react";
import { Menu, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";

const NAV_LINKS = [
  { href: "/#unscrambler", label: "Unscrambler" },
  { href: "/#word-finder", label: "Word Finder" },
  { href: "/#anagram", label: "Anagrams" },
  { href: "/#wordle", label: "Wordle" },
  { href: "/#scrabble", label: "Scrabble" },
  { href: "/#browse", label: "Browse" },
  { href: "/practice/", label: "Practice" },
  { href: "/words/", label: "Dictionary" },
  { href: "/blog/", label: "Guides" },
  { href: "/store/", label: "Print shop" },
  { href: "/#faq", label: "FAQ" },
];

export function SiteHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);

  // Theme toggle: no React state — we just flip the `dark` class on <html>.
  // CSS handles which icon is visible (block dark:hidden / hidden dark:block),
  // so the server-rendered HTML always matches the client's first paint.
  // The actual theme is applied by the inline script in <head> (no-flash).
  const toggleTheme = useCallback(() => {
    const isDark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("wf-theme", isDark ? "dark" : "light");
    } catch {}
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group" aria-label="WordForge home">
          <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-extrabold text-base shadow-sm group-hover:scale-105 transition-transform">
            W
          </div>
          <span className="font-extrabold text-base tracking-tight">WordForge</span>
        </a>

        <nav className="hidden xl:flex items-center gap-1" aria-label="Primary">
          {NAV_LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="px-2 py-1.5 text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-accent/50 rounded-md transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" onClick={toggleTheme} aria-label="Toggle dark mode">
            {/* Both icons always rendered — CSS picks which to show. No hydration mismatch. */}
            <Sun className="h-4 w-4 block dark:hidden" aria-hidden="true" />
            <Moon className="h-4 w-4 hidden dark:block" aria-hidden="true" />
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="xl:hidden" aria-label="Open menu">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 overflow-y-auto">
              <SheetTitle className="sr-only">Navigation menu</SheetTitle>
              <nav className="flex flex-col gap-1 pt-6" aria-label="Mobile">
                {NAV_LINKS.map((l) => (
                  <a
                    key={l.href}
                    href={l.href}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-2 text-sm font-medium hover:bg-accent rounded-md transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
