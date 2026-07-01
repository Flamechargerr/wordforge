"use client";

import Link from "next/link";
import { useEffect } from "react";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export default function InternalServerError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    // Log to analytics / error tracking in production
    console.error(error);
  }, [error]);

  return (
    <>
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <p className="text-7xl sm:text-8xl font-extrabold gradient-text mb-4">500</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Something Went Wrong
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Our server hit an unexpected error. This has been logged and we&apos;re on
          it. Please try again in a moment — the dictionary solver itself runs in your
          browser, so most features should still work.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <button
            type="button"
            onClick={reset}
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            Try again
          </button>
          <Link
            href="/"
            className="px-4 py-2 rounded-md border border-border bg-card font-medium hover:bg-accent transition-colors"
          >
            ← Back to Home
          </Link>
          <Link
            href="/contact"
            className="px-4 py-2 rounded-md border border-border bg-card font-medium hover:bg-accent transition-colors"
          >
            Report this issue
          </Link>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
