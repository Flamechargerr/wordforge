import type { Metadata } from "next";
import { WordCounter } from "@/components/word-tools/word-counter";
import { ToolPageLayout, toolPageMetadata } from "@/components/word-tools/tool-page-layout";

export const metadata: Metadata = toolPageMetadata({
  title: "Word Counter — Count Words, Characters, Sentences Free",
  description:
    "Free online word counter. Paste your text to instantly count words, characters (with and without spaces), sentences, paragraphs, lines, and estimated reading + speaking time. No signup.",
  canonical: "/word-counter",
  keywords: [
    "word counter",
    "character counter",
    "count words",
    "word count",
    "character count",
    "letter counter",
    "sentence counter",
    "reading time calculator",
  ],
});

const FAQS = [
  {
    q: "How does the word counter work?",
    a: "Paste or type your text into the box above. The tool instantly calculates word count, character count (with and without spaces), sentence count, paragraph count, line count, and estimated reading/speaking time. Everything runs in your browser — your text never leaves your device.",
  },
  {
    q: "What's the difference between characters and characters (no spaces)?",
    a: "Characters counts every character in your text, including spaces, tabs, and newlines. Characters (no spaces) counts only visible characters. Most platforms (Twitter, SEO meta descriptions) count characters WITH spaces — so use that number when checking length limits.",
  },
  {
    q: "How is reading time calculated?",
    a: "We use an average reading speed of 225 words per minute (wpm), which is the average for adult silent reading of English text. Your actual reading speed may vary — college-educated adults typically read 250-300 wpm, while complex technical content is read at 150-200 wpm.",
  },
  {
    q: "How is speaking time calculated?",
    a: "Speaking time uses an average of 130 words per minute, which is the natural pace for clear public speaking. If you're preparing a presentation or podcast script, use this estimate. Add 10-20% buffer for pauses, emphasis, and audience interaction.",
  },
  {
    q: "Is my text saved or tracked?",
    a: "No. The word counter runs entirely in your browser. Your text is never transmitted to any server, never logged, and never stored. If you close the tab, your text is gone. We do not analyze what you type. See our Privacy Policy for details on Google AdSense and browser data.",
  },
  {
    q: "What's a good word count for SEO blog posts?",
    a: "Long-form content (1,500-2,500 words) tends to rank best on Google for competitive keywords. For long-tail keywords, 800-1,200 words is often sufficient. The key is to fully answer the user's question — don't pad with fluff just to hit a word count.",
  },
];

export default function WordCounterPage() {
  return (
    <ToolPageLayout
      title="Word Counter"
      eyebrow="Text Analysis Tool"
      description="Instantly count words, characters, sentences, paragraphs, and estimated reading time. Perfect for writers, students, SEOs, and anyone working with text length limits."
      canonical="/word-counter"
      faqs={FAQS}
      seoContent={
        <>
          <h2>Free Word Counter — Count Words, Characters &amp; More</h2>
          <p>
            WordForge&apos;s Word Counter is a free online tool for counting words,
            characters, sentences, paragraphs, and lines in any text. Paste your
            essay, blog post, tweet, or document into the box above and instantly see
            detailed statistics — including estimated reading time and speaking time.
            Everything runs in your browser, so your text is never transmitted to a
            server.
          </p>
          <p>
            Whether you&apos;re writing a 280-character tweet, a 500-word college
            essay, a 2,000-word blog post, or a 60-second podcast intro, knowing your
            exact word and character count is essential. This tool gives you eight
            key statistics at a glance, plus a detailed analysis section with average
            word length, average sentence length, and your longest word.
          </p>

          <h3>What the Word Counter Measures</h3>
          <ul>
            <li>
              <strong>Words</strong> — Total word count. A &quot;word&quot; is any
              sequence of non-whitespace characters separated by spaces. Hyphenated
              words (like &quot;well-known&quot;) count as one word.
            </li>
            <li>
              <strong>Characters</strong> — Total character count including spaces,
              tabs, and newlines. This is what Twitter, SEO meta descriptions, and
              SMS limits refer to.
            </li>
            <li>
              <strong>Characters (no spaces)</strong> — Character count excluding
              whitespace. Useful for code, passwords, and character-density analysis.
            </li>
            <li>
              <strong>Sentences</strong> — Count of sentences, split on periods,
              exclamation marks, and question marks. Abbreviations like
              &quot;Dr.&quot; may inflate this count slightly.
            </li>
            <li>
              <strong>Paragraphs</strong> — Count of paragraphs, separated by blank
              lines.
            </li>
            <li>
              <strong>Lines</strong> — Count of lines, separated by newline
              characters.
            </li>
            <li>
              <strong>Reading time</strong> — Estimated time to read the text aloud
              silently, at 225 words per minute (average adult reading speed).
            </li>
            <li>
              <strong>Speaking time</strong> — Estimated time to speak the text aloud,
              at 130 words per minute (natural public speaking pace).
            </li>
          </ul>

          <h3>Common Word Count Limits</h3>
          <p>Here are typical length limits you might be writing for:</p>
          <ul>
            <li><strong>Tweet (X)</strong> — 280 characters (premium: 25,000)</li>
            <li><strong>SEO meta description</strong> — 155-160 characters</li>
            <li><strong>SEO title tag</strong> — 50-60 characters</li>
            <li><strong>SMS message</strong> — 160 characters per segment</li>
            <li><strong>College essay</strong> — typically 500-650 words (Common App: 650)</li>
            <li><strong>Blog post (SEO)</strong> — 1,500-2,500 words for competitive keywords</li>
            <li><strong>Press release</strong> — 400-800 words</li>
            <li><strong>Email newsletter</strong> — 300-600 words</li>
            <li><strong>YouTube description</strong> — first 125 characters shown in search</li>
            <li><strong>Instagram caption</strong> — 2,200 characters max (first 125 shown)</li>
          </ul>

          <h3>Reading Speed Benchmarks</h3>
          <p>Our reading time estimate uses 225 wpm (the average for adult silent reading). Here are benchmarks for context:</p>
          <ul>
            <li><strong>Slow reader</strong> — 150 wpm (4th-grade level)</li>
            <li><strong>Average adult</strong> — 200-250 wpm</li>
            <li><strong>College-educated</strong> — 250-300 wpm</li>
            <li><strong>Skilled speed reader</strong> — 400-700 wpm</li>
            <li><strong>World speed reading record</strong> — 4,700+ wpm (with comprehension tradeoffs)</li>
          </ul>
          <p>
            Note: Reading speed varies significantly by content. Complex technical
            writing is read at 150-200 wpm, while simple narrative can be read at
            300+ wpm. Use our estimate as a rough guide.
          </p>
        </>
      }
    >
      <WordCounter />
    </ToolPageLayout>
  );
}
