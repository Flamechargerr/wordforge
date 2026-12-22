import { notFound } from "next/navigation";
import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";
import { tools } from "@/lib/wordforge/tools";
import { SoundLab, TextLab, LetterLab } from "@/components/studio/analysis";
import { Acrostic, Sentences, Spelling } from "@/components/studio/practice";
import "./studio.css";

export const dynamicParams = false;
export function generateStaticParams() {
  return tools.map(([slug]) => ({ slug }));
}
type Props = { params: Promise<{ slug: string }> };
async function lookup({ params }: Props) {
  const { slug } = await params;
  return tools.find((t) => t[0] === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const [id, title, description] = await lookup(props);
  return {
    title: title + " – Free Online Tool",
    description,
    alternates: { canonical: "/tools/" + id + "/" },
  };
}
export default async function Tool(props: Props) {
  const tool = await lookup(props);
  const [id, title, intro, example, method] = tool;
  const audio = id === "rhyming-word-finder" || id === "syllable-counter";
  const print = id === "acrostic-maker";
  const related = audio
    ? [0, 1, 3]
    : ["word-pattern-generator", "hangman-solver", "missing-letter-finder"].includes(id)
      ? [4, 5, 6]
      : [2, 3, 7, 8, 9];
  return (
    <>
      <div className="contents print:hidden">
        <SiteHeader />
      </div>
      <main id="main-content" className="mx-auto w-full max-w-3xl px-4 pb-10 pt-3 print:p-0">
        <header className="print:hidden">
          <a
            className="inline-flex min-h-11 items-center font-semibold text-primary underline"
            href="/tools/"
          >
            ← All word tools
          </a>
          <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{title}</h1>
          <p className="mt-2 text-muted-foreground">{intro}</p>
        </header>
        <section
          aria-label={title}
          className="studio my-5 space-y-4 rounded-3xl border bg-card p-4 shadow-sm sm:p-6 print:m-0 print:border-none print:p-0 print:shadow-none"
        >
          <noscript>
            Enable JavaScript to use the interactive controls. The worked example below is available without
            scripts.
          </noscript>
          {audio ? (
            <SoundLab rhyme={id === "rhyming-word-finder"} />
          ) : id === "palindrome-checker" || id === "word-frequency" ? (
            <TextLab frequency={id === "word-frequency"} />
          ) : id === "sentence-unscrambler" ? (
            <Sentences />
          ) : id === "spelling-practice" ? (
            <Spelling />
          ) : print ? (
            <Acrostic />
          ) : (
            <LetterLab slug={id} />
          )}
        </section>
        <article className="prose print:hidden">
          <h2>Try it yourself</h2>
          <p>{example}</p>
          <h2>How it works</h2>
          <p>{method}</p>
          {audio && (
            <p>
              Pronunciations adapted from the Carnegie Mellon Pronouncing Dictionary.{" "}
              <a href="/cmudict-license.txt">Read the CMUdict license</a>.
            </p>
          )}
          {id === "missing-letter-finder" && (
            <p>
              <a href="/crossword-solver/">Open Crossword Solver</a>
            </p>
          )}
          {(print || id === "spelling-practice") && (
            <p>
              <a href="/worksheets/">Print free vocabulary worksheets with answer keys</a>
            </p>
          )}
          <h2>Related tools</h2>
          <nav className="flex flex-wrap gap-x-5">
            {related
              .filter((i) => tools[i] !== tool)
              .map((i) => (
                <a className="inline-flex min-h-11 items-center" href={"/tools/" + tools[i][0] + "/"} key={i}>
                  {tools[i][1]}
                </a>
              ))}
          </nav>
        </article>
      </main>
      {getContentFooter()}
    </>
  );
}
