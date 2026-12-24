import type { Metadata } from "next";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata: Metadata = {
  title: "DMCA Policy",
  description:
    "WordForge DMCA Policy. Instructions for filing a Digital Millennium Copyright Act notice if you believe content on WordForge infringes your copyright.",
  alternates: { canonical: "/dmca" },
  robots: { index: true, follow: true },
};

export default function DmcaPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="flex-1 mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <h1 className="text-3xl sm:text-4xl font-bold tracking-tight mb-2">
          DMCA Policy
        </h1>
        <p className="text-muted-foreground mb-8">
          Digital Millennium Copyright Act Notice
        </p>

        <div className="prose prose-slate dark:prose-invert max-w-none">
          <p>
            WordForge respects the intellectual property rights of others and expects
            users of our Service to do the same. In accordance with the Digital
            Millennium Copyright Act (DMCA), we will respond to notices of alleged
            copyright infringement that comply with the requirements set forth below.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Filing a DMCA Notice</h2>
          <p>
            If you believe that any content on WordForge infringes your copyright,
            please send a written notice to{" "}
            <a href="mailto:dmca@wordforge.in" className="text-primary hover:underline">
              dmca@wordforge.in
            </a>{" "}
            with the subject line &quot;DMCA Notice.&quot; Your notice must include the
            following information (per 17 U.S.C. § 512(c)(3)):
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>
              <strong>Identification of the copyrighted work</strong> — A description
              of the copyrighted work that you claim has been infringed. If multiple
              works are involved, please provide a representative list.
            </li>
            <li>
              <strong>Identification of the infringing material</strong> — The exact
              URL or description of where the infringing material is located on
              WordForge.
            </li>
            <li>
              <strong>Your contact information</strong> — Your full name, mailing
              address, telephone number, and email address.
            </li>
            <li>
              <strong>Statement of good-faith belief</strong> — A statement that you
              have a good-faith belief that the disputed use is not authorized by the
              copyright owner, its agent, or the law.
            </li>
            <li>
              <strong>Statement of accuracy</strong> — A statement, made under penalty
              of perjury, that the information in your notice is accurate and that you
              are the copyright owner or authorized to act on the owner&apos;s behalf.
            </li>
            <li>
              <strong>Physical or electronic signature</strong> — The signature of the
              copyright owner or a person authorized to act on their behalf.
            </li>
          </ol>

          <h2 className="text-xl font-semibold mt-8 mb-3">Counter-Notification</h2>
          <p>
            If you believe that your content was removed from WordForge in error or
            misidentification, you may file a counter-notification. Your
            counter-notice must include:
          </p>
          <ol className="list-decimal pl-6 space-y-2">
            <li>Identification of the removed material and its former location</li>
            <li>A statement, under penalty of perjury, that you have a good-faith belief the removal was a mistake</li>
            <li>Your contact information (name, address, phone, email)</li>
            <li>Your consent to the jurisdiction of the Federal District Court for your judicial district</li>
            <li>Your physical or electronic signature</li>
          </ol>
          <p>
            Send counter-notifications to{" "}
            <a href="mailto:dmca@wordforge.in" className="text-primary hover:underline">
              dmca@wordforge.in
            </a>
            .
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Repeat Infringers</h2>
          <p>
            We will terminate the accounts of users who are found to be repeat
            infringers of copyright, in appropriate circumstances.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Response Time</h2>
          <p>
            We aim to respond to DMCA notices within 5 business days of receipt.
            Complex cases may take longer. We will acknowledge receipt of your notice
            and inform you of our decision.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">No Automated Submissions</h2>
          <p>
            Pursuant to 17 U.S.C. § 512(f), any person who knowingly materially
            misrepresents that material is infringing may be subject to liability.
            Do not submit automated or templated DMCA notices without first reviewing
            the actual content on WordForge.
          </p>

          <h2 className="text-xl font-semibold mt-8 mb-3">Contact</h2>
          <p>
            For any questions about this DMCA Policy or to submit a notice, please
            email{" "}
            <a href="mailto:dmca@wordforge.in" className="text-primary hover:underline">
              dmca@wordforge.in
            </a>
            .
          </p>
        </div>
      </main>
      {getContentFooter()}
    </>
  );
}
