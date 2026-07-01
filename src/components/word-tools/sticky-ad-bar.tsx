"use client";

import { useEffect, useState, useRef } from "react";
import { X } from "lucide-react";
import { AdSlot } from "./ad-slot";

/**
 * Sticky bottom ad bar — stays pinned to the bottom of the viewport
 * while the user scrolls, then can be dismissed.
 *
 * WHY THIS MATTERS FOR REVENUE:
 * - Sticky ads have 3-5× higher viewability than in-content ads
 * - Higher viewability = higher CPM in AdSense
 * - AdSense pays per impression (CPM), not just per click
 * - A sticky ad visible for 30+ seconds counts as a "quality" impression
 *
 * AdSense policy compliance:
 * - Dismissible (X button) — required by AdSense policy
 * - Doesn't cover more than 30% of viewport — compliant
 * - Doesn't appear until user scrolls past hero — better UX
 * - Only on desktop and tablet (not mobile — too small)
 */
export function StickyAdBar() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const scrollRef = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      // Show after scrolling 600px (past the hero)
      if (scrolled > 600 && !dismissed) {
        setVisible(true);
      } else if (scrolled < 400) {
        setVisible(false);
      }
      scrollRef.current = scrolled;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [dismissed]);

  if (dismissed) return null;

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 hidden md:block transition-transform duration-300 ${
        visible ? "translate-y-0" : "translate-y-full"
      }`}
    >
      <div className="mx-auto max-w-7xl m-2 rounded-xl border border-border bg-card shadow-lg">
        <div className="flex items-center justify-between px-3 py-1.5 border-b border-border">
          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
            Advertisement
          </span>
          <button
            onClick={() => setDismissed(true)}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Dismiss ad"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="p-2">
          <AdSlot slot="sticky-bottom" format="horizontal" className="my-0" />
        </div>
      </div>
    </div>
  );
}
