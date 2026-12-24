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
      <main id="main-content" className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          Privacy Policy
        </h1>
        <p className="text-muted-foreground mb-8">
          Last updated 22 December 2026
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p>
            This Privacy Policy describes how WordForge (&quot;we&quot;,
            &quot;us&quot;, or &quot;our&quot;) collects, uses, and protects information
            when you use our website at wordforge.in (the &quot;Service&quot;).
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
            <strong>Page requests.</strong> Hosting and advertising providers may receive your IP address, requested URL, referring page, browser and device information. Opening a dictionary page reveals the word in its URL.
          </p>
          <p><strong>Writing and puzzle tools.</strong> Text analysis, pronunciation lookup and custom puzzles run locally. We do not store the text you enter in these tools. Spelling audio uses installed local English voices when available. Printed and saved copies are under your control.</p>
          <p><strong>Email orders and support.</strong> If you email us, we receive your address and message. We use custom puzzle enquiries to discuss your requested format, price and timing. Please omit personal details about participants. We use order references to match a payment and deliver the PDF or ZIP. Your bank and UPI provider process the payment. Do not send passwords or PINs.</p>

          <h2 className="text-xl font-semibold mt-8 mb-3">
            Cookies and Local Storage
          </h2>
          <p>
            We use browser storage for preferences, game progress and cached files.
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>
              <strong>Theme preference</strong> — Stored in <code>localStorage</code>{" "}
              under the key <code>wf-theme</code>. Remembers whether you prefer light
              or dark mode.
            </li>
            <li>
              <strong>Daily word scramble</strong> — This browser saves puzzle dates, progress, solved or revealed results and daily completion credit in localStorage (wf-daily:v1). We calculate scores and streaks from those records. We don’t store your typed guesses or send results to a WordForge server. Other tabs and people using this browser profile can see saved progress. It stays here until cleared or removed by the browser. To erase it, open <a className="underline" href="/practice/">Practice</a>, expand “Score history &amp; saved data” and confirm “Clear game history”. If storage is blocked or full, new progress may disappear on refresh.
            </li>
            <li>
              <strong>Daily word ladder</strong> — We keep one daily ladder in localStorage (wf-ladder:v1) with the date, accepted words in your path and whether you used a hint. The next daily game you play replaces it. Use “Clear saved ladder” on the <a href="/word-ladder/" className="underline">ladder page</a> to erase it. Past ladders, quiz answers and sprint entries stay in memory only.
            </li>
            <li>
              <strong>Sharing</strong> — Copying a challenge or saving a scorecard happens on your device. Opening WhatsApp sends the prepared message and link to WhatsApp. System sharing passes them to your device’s share menu. Messages can include a score, a puzzle date or sorted rack letters. Avoid using private information in custom racks.
            </li>
            <li>
              <strong>Offline files</strong> — Your browser can keep the homepage, Word Unscrambler and Practice page in Cache Storage, along with scripts, styles, fonts and dictionary files. Availability depends on browser settings and free space. Clear site data to remove these files and local game history.
            </li>
          </ul>
          <p>
            Third-party services (described below) may set their own cookies. You can
            use privacy settings to reject or clear cookies and local storage at any time through your browser settings.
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
              <strong>Google AdSense</strong> — We load Google&apos;s advertising script during site review. Google Analytics is not enabled.
              Google may receive your IP address, page URL and browser information
              even when no ad appears. Google and its partners may use cookies or
              device identifiers for advertising, measurement and fraud prevention.
              You can opt out of personalized advertising through{" "}
              <a
                href="https://myadcenter.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                Google Ads Settings
              </a>
              . See{" "}
              <a
                href="https://policies.google.com/technologies/partner-sites"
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
              href="https://myadcenter.google.com"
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
            We use support messages and payment references to answer requests, fulfil orders and maintain required transaction records. Contact us to request deletion, subject to applicable recordkeeping requirements. Service providers apply their own retention policies.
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
            You can clear local browser data through your browser settings. For requests about email or order information,
            contact us at{" "}
            <a href="mailto:tripathy.anamay23@gmail.com" className="text-primary hover:underline">
              tripathy.anamay23@gmail.com
            </a>
            .
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Children&apos;s Privacy</h2>
          <p>
            The Lost Jungle at /adventures/ offers family puzzles for ages 7–12. That page loads no advertising or analytics scripts. Quiz choices stay in the browser. Cloudflare still processes requests to deliver the site and files. Other pages, including the shop, can load Google advertising technology. Adults should handle purchases and correspondence. Please do not send children’s names or other personal details. If a child has sent personal information, contact us to request deletion.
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
