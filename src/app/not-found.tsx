import Link from "next/link";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <p className="text-7xl sm:text-8xl font-extrabold gradient-text mb-4">404</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight mb-3">
          Page Not Found
        </h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Try
          one of these instead:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href="/"
            className="px-4 py-2 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            ← Back to Home
          </Link>
          <Link
            href="/#unscrambler"
            className="px-4 py-2 rounded-md border border-border bg-card font-medium hover:bg-accent transition-colors"
          >
            Word Unscrambler
          </Link>
          <Link
            href="/#wordle"
            className="px-4 py-2 rounded-md border border-border bg-card font-medium hover:bg-accent transition-colors"
          >
            Wordle Helper
          </Link>
          <Link
            href="/#faq"
            className="px-4 py-2 rounded-md border border-border bg-card font-medium hover:bg-accent transition-colors"
          >
            FAQ
          </Link>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
