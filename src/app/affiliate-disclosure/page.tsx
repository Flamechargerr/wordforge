import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description:
    "WordForge affiliate disclosure. We participate in the Amazon Associates program and may earn commissions from qualifying purchases at no extra cost to you.",
  alternates: { canonical: "/affiliate-disclosure" },
  robots: { index: true, follow: true },
};

export default function AffiliateDisclosurePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          Affiliate Disclosure
        </h1>
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().getFullYear()}
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p>
            <strong>WordForge participates in the Amazon Associates Program,</strong> an
            affiliate advertising program designed to provide a means for sites to earn
            advertising fees by advertising and linking to Amazon.in.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">What This Means</h2>
          <p>
            When you click on links to various merchants on WordForge (such as our{" "}
            <a href="/best-scrabble-sets" className="text-primary hover:underline">
              Best Scrabble Sets
            </a>{" "}
            page) and make a purchase, this can result in WordForge earning a commission from
            the merchant. You pay the same price you would pay if you visited the merchant
            directly — the commission comes from the merchant&apos;s marketing budget, not
            from you.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">FTC Compliance</h2>
          <p>
            In accordance with the Federal Trade Commission (FTC) guidelines on the use of
            endorsements and testimonials in advertising, we disclose the following:
          </p>
          <ul>
            <li>We have a financial relationship with the products and services we recommend.</li>
            <li>We earn a commission when you purchase through our affiliate links.</li>
            <li>Our recommendations are based on our honest assessment of the products.</li>
            <li>We are not influenced by commission rates when choosing which products to recommend.</li>
            <li>You should always do your own research before making a purchase decision.</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">Amazon Associates Disclosure</h2>
          <p>
            <strong>As an Amazon Associate, I earn from qualifying purchases.</strong>
          </p>
          <p>
            Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.
            WordForge is a participant in the Amazon Services LLC Associates Program, an
            affiliate advertising program designed to provide a means for sites to earn
            advertising fees by advertising and linking to Amazon.in.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Other Advertising</h2>
          <p>
            WordForge may display ads through Google AdSense. Google may use cookies to
            serve ads based on your prior visits to our website or other websites. You can
            opt out of personalized advertising by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Google Ads Settings
            </a>
            . See our{" "}
            <a href="/privacy" className="text-primary hover:underline">Privacy Policy</a>{" "}
            for more information about how we handle data.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Our Commitment to You</h2>
          <p>
            WordForge will always be free to use. The core tools — unscrambler, anagram
            solver, Wordle helper, crossword solver — will never be locked behind a paywall.
            Affiliate commissions and ad revenue are how we keep the site running and free
            for everyone.
          </p>
          <p>
            We only recommend products we genuinely believe are useful. We have not been paid
            to write positive reviews, and we do not accept sponsored content that we
            wouldn&apos;t recommend to our own families.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Questions?</h2>
          <p>
            If you have any questions about our affiliate relationships or advertising
            practices, please{" "}
            <a href="/contact" className="text-primary hover:underline">contact us</a>.
          </p>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
