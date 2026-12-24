import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata: Metadata = {
  title: "Contact WordForge",
  description:
    "Get in touch with the WordForge team. Send us your feedback, bug reports, feature requests, or partnership inquiries.",
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
};

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          Contact Us
        </h1>
        <p className="text-muted-foreground mb-8">
          We read every message. Tell us what&apos;s on your mind.
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p>For a solver bug, include the tool, letters, filters and expected result. For pack delivery, use the order email and transaction reference. Never send a PIN, OTP or bank statement.</p>
          <h2 className="text-xl font-semibold mt-8 mb-3">Get In Touch</h2>
          <p>
            Have a question about WordForge? Found a bug, want to request a feature,
            or interested in partnering with us? We&apos;d love to hear from you.
          </p>
          <p>
            Send an email to{" "}
            <a
              href="mailto:tripathy.anamay23@gmail.com"
              className="text-primary hover:underline"
            >
              tripathy.anamay23@gmail.com
            </a>. For a missing download or duplicate payment, reply to your original order email so we can match the payment reference.
          </p>

          <p>Planning a classroom activity or event? <a href="/store/#custom">Ask about custom printable puzzles</a> with a theme and deadline.</p>
          <h2 className="text-xl font-semibold mt-8 mb-3">Common Questions</h2>
          <p>
            Before reaching out, please check our{" "}
            <a href="/#faq" className="text-primary hover:underline">FAQ section</a>{" "}
            — your question may already be answered there. We cover topics like how
            the solver works, dictionary sources, Scrabble vs. Words With Friends
            scoring, wildcard usage, and Wordle helper functionality.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Bug Reports</h2>
          <p>
            If you found a bug, please include the following in your email so we can
            reproduce and fix it quickly:
          </p>
          <ul className="list-disc pl-6 space-y-1">
            <li>Your browser and operating system</li>
            <li>The exact letters or word you typed</li>
            <li>What you expected vs. what happened</li>
            <li>A screenshot, if possible</li>
          </ul>

          <h2 className="text-xl font-semibold mt-8 mb-3">Feature Requests</h2>
          <p>
            We&apos;re constantly improving WordForge. If you have an idea for a new
            feature — like a different dictionary (CSW, SOWPODS),
            multi-language support, or anything else — let us know. We prioritize
            features based on user demand.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Sponsorships and press</h2>
          <p>
            Interested in sponsoring a word game guide? We consider relevant books,
            tabletop games and educational resources. Sponsored placements must be clearly
            labeled. We do not sell search rankings or place ads on the children’s adventure page.
            Include your website, preferred dates and budget.
          </p>
          <a className="my-3 inline-flex min-h-11 items-center rounded-lg bg-primary px-4 font-semibold text-primary-foreground"
            href="mailto:tripathy.anamay23@gmail.com?subject=WordForge%20sponsorship%20inquiry&amp;body=Website%3A%20%0APreferred%20dates%3A%20%0ABudget%3A%20">
            Ask about sponsoring a guide
          </a>
          <p>For interviews and other business inquiries, use the contact address above.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">DMCA Notices</h2>
          <p>
            If you believe any content on WordForge infringes your copyright, please
            review our{" "}
            <a href="/dmca" className="text-primary hover:underline">DMCA policy</a>{" "}
            and submit a notice to the email above with the subject line
            &quot;DMCA Notice.&quot;
          </p>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
