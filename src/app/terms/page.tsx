import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "WordForge Terms of Service. Read the terms and conditions governing your use of our word unscrambler, anagram solver, and other word tools.",
  alternates: { canonical: "/terms" },
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          Terms of Service
        </h1>
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().getFullYear()}
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p>
            These Terms of Service (&quot;Terms&quot;, &quot;Terms of Service&quot;)
            govern your use of WordForge, located at wordforge.in (the
            &quot;Service&quot;). By accessing or using the Service, you agree to be
            bound by these Terms. If you disagree with any part of the Terms, you may
            not access the Service.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Printable puzzle orders</h2>
          <p>The print shop offers PDF packs and a ZIP collection at the one-time INR prices shown on each product page. Confirm availability and delivery time by email before payment. You may print copies for personal use or your own classroom. Please do not resell or publicly redistribute the files. Delivery is by email after manual confirmation of your UPI transaction. There is no physical shipment or subscription. <a href="/contact/" className="underline">Contact us</a> with your reference for missing delivery, duplicate payments or refund requests. Statutory consumer rights apply.</p>
          <h2 className="text-xl font-semibold mt-8 mb-3">1. Use of the Service</h2>
          <p>
            WordForge provides free, browser-based tools for unscrambling words, finding
            anagrams, solving Wordle puzzles, checking Scrabble scores, and browsing
            an English dictionary. The Service is provided for entertainment,
            educational, and legitimate word-game assistance purposes.
          </p>
          <p>You agree NOT to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Use the Service to cheat in competitive tournaments where external aids are prohibited</li>
            <li>Use the Service for any unlawful purpose</li>
            <li>Attempt to overload, crash, or reverse-engineer the Service</li>
            <li>Scrape or bulk-download the dictionary for redistribution</li>
            <li>Use automated bots or scripts to abuse the Service</li>
            <li>Impersonate another person or misrepresent your affiliation with us</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            2. Intellectual Property
          </h2>
          <p>
            The Service&apos;s source code, design, branding, and unique features are
            the property of WordForge. The default list is ENABLE. Extended English uses{" "}
            <a
              href="https://github.com/dwyl/english-words"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              english-words
            </a>{" "}
            as its source.
          </p>
          <p>
            Word lists (such as the Scrabble Tournament Word List) referenced by the
            Service may have their own licensing terms; WordForge does not claim
            ownership of those word lists.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            3. No Warranty
          </h2>
          <p>
            The Service is provided &quot;as is&quot; and &quot;as available&quot;,
            without warranties of any kind, express or implied. We do not guarantee
            that:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>The Service will be uninterrupted, error-free, or virus-free</li>
            <li>All words returned by the solver are valid in every Scrabble tournament or word game</li>
            <li>Scrabble and Words With Friends scores are 100% accurate for all rule variants</li>
            <li>The dictionary includes every word in the English language</li>
          </ul>
          <p>
            Tournament Scrabble has specific official word lists (CSW, NWL) that
            differ from our general English dictionary. Always verify tournament-play
            words against your event&apos;s official word list.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            4. Limitation of Liability
          </h2>
          <p>
            In no event shall WordForge, its operators, or its contributors be liable
            for any direct, indirect, incidental, consequential, special, or exemplary
            damages arising out of or in connection with your use of (or inability to
            use) the Service. This includes, but is not limited to, lost tournament
            prizes, lost game points, or damaged relationships with fellow players.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">5. Advertising</h2>
          <p>
            The Service may display advertising provided by third parties (such as
            Google AdSense). We are not responsible for the content of third-party ads
            or for any products or services advertised. Advertising is separate from our printable orders and optional tips.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">6. Third-Party Links</h2>
          <p>
            The Service may contain links to third-party websites (such as the
            dictionary source on GitHub, Scrabble rule references, or game
            manufacturers). We are not responsible for the content, accuracy, or
            practices of any third-party websites.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">7. Changes to the Service</h2>
          <p>
            We reserve the right to modify, suspend, or discontinue the Service (or any
            part of it) at any time, with or without notice. We may also update the
            dictionary, add or remove features, or change the user interface without
            prior notice.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            8. Changes to These Terms
          </h2>
          <p>
            We reserve the right to update these Terms at any time. When we do, we will
            revise the &quot;Last updated&quot; date at the top of this page. Your
            continued use of the Service after any changes constitutes acceptance of
            the new Terms.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">9. Governing Law</h2>
          <p>
            These Terms shall be governed by and construed in accordance with applicable
            international laws, without regard to conflict of law principles.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">10. Contact</h2>
          <p>
            If you have any questions about these Terms, please contact us at{" "}
            <a href="mailto:tripathy.anamay23@gmail.com" className="text-primary hover:underline">
              tripathy.anamay23@gmail.com
            </a>
            .
          </p>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
