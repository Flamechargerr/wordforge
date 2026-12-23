import { ToolRecommendation } from "@/components/printables/tool-recommendation";
import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { AdSlot } from "@/components/word-tools/ad-slot";

interface ToolPageLayoutProps {
  /** Page H1 */
  title: string;
  /** Eyebrow text above H1 */
  eyebrow: string;
  /** Short description shown under H1 */
  description: string;
  /** The interactive tool component */
  children: React.ReactNode;
  /** Long-form SEO content (rendered below the tool) */
  seoContent: React.ReactNode;
  /** Tool-specific FAQs */
  faqs: { q: string; a: string }[];
  /** Canonical path, e.g. "/unscramble" */
  canonical: string;
  /** Place the existing recommendation after the tool instead of after FAQs. */
  sampleAfterTool?: boolean;
}

/**
 * Shared layout for dedicated tool pages (MPA routes).
 *
 * Each tool gets its own indexable URL with:
 * - Unique H1 and meta description
 * - The interactive tool
 * - 600+ words of SEO content
 * - Tool-specific FAQ with JSON-LD FAQPage schema
 * - Internal links to other tools
 */
export function ToolPageLayout({
  title,
  eyebrow,
  description,
  children,
  seoContent,
  faqs,
  canonical,
  sampleAfterTool = false,
}: ToolPageLayoutProps) {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://wordforge.in/" },
      { "@type": "ListItem", position: 2, name: title, item: `https://wordforge.in${canonical.replace(/\/?$/, "/")}` },
    ],
  };

  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />

        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pt-5 sm:pt-12 pb-4">
          <nav className="text-xs text-muted-foreground mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-foreground">Home</a>
            <span className="mx-1.5">/</span>
            <span className="text-foreground">{title}</span>
          </nav>
          <div className="text-xs font-semibold uppercase tracking-wider text-primary mb-2">
            {eyebrow}
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
            {title}
          </h1>
          <p className="mt-3 text-base sm:text-lg text-muted-foreground max-w-2xl leading-relaxed">
            {description}
          </p>
        </section>

        {/* Tool */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 pb-8">
          <div className="rounded-2xl border border-border bg-card/60 p-4 sm:p-6 shadow-sm">
            {children}
          </div>
        </section>

        {sampleAfterTool && <ToolRecommendation canonical={canonical} sampleFirst />}

        <AdSlot slot={`${canonical.slice(1)}-after-tool`} format="horizontal" />

        {/* SEO Content */}
        <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
          <article className="prose prose-slate dark:prose-invert max-w-none">
            {seoContent}
          </article>
        </section>

        {/* FAQ */}
        {faqs.length > 0 && (
          <section className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-3">
              {faqs.map((f) => (
                <details
                  key={f.q}
                  className="group rounded-xl border border-border bg-card px-5 py-4 [&_summary]:list-none"
                >
                  <summary className="flex min-h-11 items-center justify-between gap-4 cursor-pointer font-semibold">
                    {f.q}
                    <svg
                      className="h-4 w-4 text-muted-foreground group-open:rotate-90 transition-transform flex-shrink-0"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </summary>
                  <p className="mt-3 text-sm text-muted-foreground leading-relaxed">{f.a}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {!sampleAfterTool && <ToolRecommendation canonical={canonical} />}

        {/* Cross-links to other tools */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 pb-16">
          <h2 className="text-xl font-bold tracking-tight mb-4">Other WordForge Tools</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {tools.filter(tool => tool.href !== canonical.replace(/\/$/, "")).map(tool =>
              <ToolLink key={tool.href} {...tool} href={tool.href + "/"} />
            )}
          </div>
        </section>
      </main>
      {getContentFooter()}
    </>
  );
}

const tools = [
  { href: "/unscramble", label: "Word Unscrambler", desc: "Find words from letters" },
  { href: "/word-finder", label: "Word Finder", desc: "Search by pattern" },
  { href: "/anagram-solver", label: "Anagram Solver", desc: "Perfect anagrams" },
  { href: "/wordle-helper", label: "Wordle Helper", desc: "5-letter hints" },
  { href: "/scrabble-score", label: "Scrabble Score", desc: "Tile calculator" },
  { href: "/word-counter", label: "Word Counter", desc: "Count & analyze" },
  { href: "/jumble-solver", label: "Jumble Solver", desc: "Unjumble letters" },
  { href: "/crossword-solver", label: "Crossword Solver", desc: "Match letters in fixed positions" },
];

function ToolLink({ href, label, desc }: { href: string; label: string; desc: string }) {
  return (
    <a
      href={href}
      className="block rounded-xl border border-border bg-card p-4 hover:border-primary/40 hover:shadow-sm transition-all"
    >
      <div className="font-semibold text-sm">{label}</div>
      <div className="text-xs text-muted-foreground mt-0.5">{desc}</div>
    </a>
  );
}

/** Helper to build per-page Metadata objects quickly */
export function toolPageMetadata(opts: {
  title: string;
  description: string;
  canonical: string;
  keywords?: string[];
}): Metadata {
  return {
    title: opts.title,
    description: opts.description,
    alternates: { canonical: opts.canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title: `${opts.title} | WordForge`,
      description: opts.description,
      url: `https://wordforge.in${opts.canonical}`,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${opts.title} | WordForge`,
      description: opts.description,
    },
  };
}
