import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "WordForge Privacy Policy. Learn how we handle data, cookies, advertising, and your personal information. We don't track your searches or sell your data.",
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <SiteHeader />
      <main className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-muted-foreground mb-8">
          Last updated: {new Date().getFullYear()}
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p>
            This Privacy Policy describes how WordForge (&quot;we&quot;,
            &quot;us&quot;, or &quot;our&quot;) collects, uses, and protects information
            when you use our website at wordforge.in (the &quot;Service&quot;). By
            using the Service, you agree to the practices described below.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Information We Collect</h2>
          <p>
            <strong>Information you provide:</strong> WordForge does not require you to
            create an account, log in, or provide any personal information to use the
            core solver tools. The letters and words you type into the unscrambler,
            anagram solver, Wordle helper, and Scrabble checker are processed entirely
            in your browser and are never transmitted to our servers.
          </p>
          <p>
            <strong>Information collected automatically:</strong> Like most websites, we
            collect basic, non-identifying information about visits to our site,
            including:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Pages visited and time spent on each page</li>
            <li>Approximate geographic region (country-level, derived from IP address)</li>
            <li>Browser type, device type, and operating system</li>
            <li>Referring website (how you arrived at WordForge)</li>
            <li>Aggregate usage statistics (total searches, popular words)</li>
          </ul>
          <p>
            We use this information in aggregate form only — we do not build individual
            user profiles or track your activity across other websites.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Cookies and Local Storage
          </h2>
          <p>
            WordForge uses a small amount of browser storage to remember your
            preferences:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Theme preference</strong> — Stored in <code>localStorage</code>{" "}
              under the key <code>wf-theme</code>. Remembers whether you prefer light
              or dark mode.
            </li>
            <li>
              <strong>Dictionary cache</strong> — The 370,000-word dictionary is cached
              in your browser&apos;s memory after first load to make subsequent searches
              instant.
            </li>
          </ul>
          <p>
            Third-party services (described below) may set their own cookies. You can
            clear cookies and local storage at any time through your browser settings.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Third-Party Services
          </h2>
          <p>
            We use the following third-party services that may collect limited
            information as described in their respective privacy policies:
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong>Google Analytics</strong> — Used to understand aggregate traffic
              patterns (which pages are popular, average load times, bounce rate). We
              have enabled IP anonymization. See{" "}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google&apos;s Privacy Policy
              </a>
              .
            </li>
            <li>
              <strong>Google AdSense</strong> — If we display ads, Google AdSense may
              use cookies to serve relevant ads. You can opt out of personalized
              advertising by visiting{" "}
              <a
                href="https://www.google.com/settings/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google Ads Settings
              </a>
              . See{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                How Google uses information from sites that use its ads
              </a>
              .
            </li>
            <li>
              <strong>Cloudflare</strong> — Our hosting and CDN provider. Cloudflare
              may log IP addresses for security and performance purposes. See{" "}
              <a
                href="https://www.cloudflare.com/privacypolicy/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Cloudflare&apos;s Privacy Policy
              </a>
              .
            </li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">Advertising</h2>
          <p>
            If WordForge displays advertising, third-party vendors, including Google,
            use cookies to serve ads based on your prior visits to our website and
            other sites on the Internet. Google&apos;s use of advertising cookies
            enables it and its partners to serve ads to you based on your visit to our
            site and/or other sites on the Internet.
          </p>
          <p>
            You may opt out of personalized advertising by visiting{" "}
            <a
              href="https://www.google.com/settings/ads"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              Google Ads Settings
            </a>
            . You can also opt out of third-party vendors&apos; use of cookies for
            personalized advertising by visiting{" "}
            <a
              href="https://www.aboutads.info/choices/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:underline"
            >
              aboutads.info
            </a>
            .
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            How We Use Information
          </h2>
          <p>We use the information we collect to:</p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Operate, maintain, and improve the Service</li>
            <li>Monitor and analyze usage trends</li>
            <li>Detect, prevent, and address technical issues or fraud</li>
            <li>Serve relevant advertising (if applicable)</li>
            <li>Comply with legal obligations</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">Data Retention</h2>
          <p>
            We do not store your search inputs. Aggregate analytics data is retained
            according to Google Analytics&apos; default retention settings (typically
            14 months). Server access logs (containing IP addresses) are retained for
            up to 30 days for security purposes.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Your Rights</h2>
          <p>
            Depending on your jurisdiction (e.g., GDPR in the EU, CCPA in California),
            you may have the right to:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Request access to or a copy of your personal data</li>
            <li>Request correction or deletion of your personal data</li>
            <li>Object to or restrict processing of your data</li>
            <li>Withdraw consent to processing at any time</li>
            <li>Lodge a complaint with a supervisory authority</li>
          </ul>
          <p>
            Since we do not collect personal information tied to individuals, most of
            these rights are exercised through your browser settings (clearing cookies,
            local storage, and using ad opt-out tools). For any specific request,
            contact us at{" "}
            <a href="mailto:privacy@wordforge.in" className="text-primary hover:underline">
              privacy@wordforge.in
            </a>
            .
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Children&apos;s Privacy</h2>
          <p>
            WordForge is not directed at children under 13, and we do not knowingly
            collect personal information from children. If you believe a child has
            provided us with personal information, please contact us and we will
            delete it.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Changes To This Policy</h2>
          <p>
            We may update this Privacy Policy from time to time. We will notify you of
            any material changes by posting the new policy on this page and updating
            the &quot;Last updated&quot; date. We encourage you to review this page
            periodically.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Contact Us</h2>
          <p>
            If you have any questions about this Privacy Policy, please contact us at{" "}
            <a href="mailto:privacy@wordforge.in" className="text-primary hover:underline">
              privacy@wordforge.in
            </a>
            .
          </p>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
