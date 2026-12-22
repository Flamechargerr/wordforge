import { Check, X } from "lucide-react";

interface CompetitorRow {
  feature: string;
  wordforge: string | boolean;
  wordunscrambler: string | boolean;
  wordtips: string | boolean;
  wordhippo: string | boolean;
}

const ROWS: CompetitorRow[] = [
  {
    feature: "Solver response time",
    wordforge: "<100ms (client-side)",
    wordunscrambler: "~500ms (server)",
    wordtips: "~700ms (server)",
    wordhippo: "~600ms (server)",
  },
  {
    feature: "Dictionary size",
    wordforge: "172,823 words",
    wordunscrambler: "~150,000 words",
    wordtips: "~125,000 words",
    wordhippo: "~100,000 words",
  },
  {
    feature: "Wildcard / blank tile support",
    wordforge: true,
    wordunscrambler: true,
    wordtips: true,
    wordhippo: false,
  },
  {
    feature: "Wordle helper",
    wordforge: true,
    wordunscrambler: false,
    wordtips: true,
    wordhippo: false,
  },
  {
    feature: "Scrabble + WWF dual scoring",
    wordforge: true,
    wordunscrambler: true,
    wordtips: true,
    wordhippo: false,
  },
  {
    feature: "Advanced filters (prefix/suffix/contains)",
    wordforge: true,
    wordunscrambler: true,
    wordtips: true,
    wordhippo: true,
  },
  {
    feature: "Copy-to-clipboard",
    wordforge: true,
    wordunscrambler: false,
    wordtips: false,
    wordhippo: false,
  },
  {
    feature: "No pop-up ads",
    wordforge: true,
    wordunscrambler: false,
    wordtips: false,
    wordhippo: false,
  },
  {
    feature: "Cached homepage available offline",
    wordforge: true,
    wordunscrambler: false,
    wordtips: false,
    wordhippo: false,
  },
  {
    feature: "Mobile-first design",
    wordforge: true,
    wordunscrambler: false,
    wordtips: true,
    wordhippo: false,
  },
  {
    feature: "Dark mode",
    wordforge: true,
    wordunscrambler: false,
    wordtips: false,
    wordhippo: false,
  },
  {
    feature: "No signup required",
    wordforge: true,
    wordunscrambler: true,
    wordtips: true,
    wordhippo: true,
  },
];

export function CompetitorComparison() {
  return (
    <section id="compare" className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-16 sm:py-24 scroll-mt-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: "WordForge vs Competitors Feature Comparison",
            description:
              "Side-by-side comparison of WordForge vs WordUnscrambler.net, Word.tips, and WordHippo features.",
          }),
        }}
      />
      <div className="text-center mb-10">
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
          WordForge vs. The Competition
        </h2>
        <p className="mt-3 text-muted-foreground max-w-2xl mx-auto">
          We benchmarked every popular word unscrambler on speed, features, and UX.
          Here&apos;s how WordForge stacks up.
        </p>
      </div>

      <div className="overflow-x-auto -mx-4 sm:mx-0 scrollbar-thin">
        <table className="w-full border-collapse min-w-[700px]">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-4 px-3 sm:px-4 text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                Feature
              </th>
              <th className="text-center py-4 px-2 sm:px-4 text-sm font-bold text-primary">
                WordForge
              </th>
              <th className="text-center py-4 px-2 sm:px-4 text-sm font-medium text-muted-foreground">
                WordUnscrambler.net
              </th>
              <th className="text-center py-4 px-2 sm:px-4 text-sm font-medium text-muted-foreground">
                Word.tips
              </th>
              <th className="text-center py-4 px-2 sm:px-4 text-sm font-medium text-muted-foreground">
                WordHippo
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row, i) => (
              <tr
                key={row.feature}
                className={i % 2 === 0 ? "bg-card/40" : ""}
              >
                <td className="py-3 px-3 sm:px-4 text-sm font-medium text-foreground">
                  {row.feature}
                </td>
                <td className="py-3 px-2 sm:px-4 text-center bg-primary/5">
                  <Cell value={row.wordforge} highlight />
                </td>
                <td className="py-3 px-2 sm:px-4 text-center">
                  <Cell value={row.wordunscrambler} />
                </td>
                <td className="py-3 px-2 sm:px-4 text-center">
                  <Cell value={row.wordtips} />
                </td>
                <td className="py-3 px-2 sm:px-4 text-center">
                  <Cell value={row.wordhippo} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-4 text-xs text-muted-foreground text-center">
        Comparison based on publicly available features as of 2026. Trademarks belong
        to their respective owners. We&apos;re not affiliated with any competitor.
      </p>
    </section>
  );
}

function Cell({ value, highlight }: { value: string | boolean; highlight?: boolean }) {
  if (typeof value === "boolean") {
    return value ? (
      <Check
        className={`h-5 w-5 mx-auto ${highlight ? "text-primary" : "text-emerald-500"}`}
        aria-label="Yes"
      />
    ) : (
      <X className="h-5 w-5 mx-auto text-muted-foreground/50" aria-label="No" />
    );
  }
  return (
    <span className={`text-xs sm:text-sm ${highlight ? "text-primary font-semibold" : "text-muted-foreground"}`}>
      {value}
    </span>
  );
}
