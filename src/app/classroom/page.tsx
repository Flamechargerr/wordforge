import { SiteHeader } from "@/components/word-tools/site-header";
import { getContentFooter } from "@/components/word-tools/content-footer";

export const metadata = {
  title: "Classroom Vocabulary Practice: Four Free Mini-Lessons",
  description:
    "Teach vocabulary in four short sessions using free printable worksheets: opposites, topic words, precise verbs and word parts. No sign-up needed.",
  alternates: { canonical: "/classroom/" },
};

type Lesson = {
  id: string;
  title: string;
  goal: string;
  warmup: string;
  practice: string;
  exit: string;
  sheets: readonly (readonly [id: string, title: string])[];
};

const lessons: readonly Lesson[] = [
  {
    id: "opposites",
    title: "Use context to explain an opposite",
    goal: "Choose an opposite and point to the words that support it.",
    warmup: "Write “a light suitcase” and “a light room.” Ask why heavy fits the first phrase but dark fits the second.",
    practice: "In pairs, complete four worksheet contrasts. Underline the clue word, then explain one answer without reading the word bank aloud.",
    exit: "Finish “The hall was loud during lunch, but ___ after everyone left.” Accept quiet or silent if the learner explains the contrast.",
    sheets: [["opposites", "Opposites in action"]],
  },
  {
    id: "topic-words",
    title: "Sort vocabulary by meaning",
    goal: "Group topic words and justify one choice using a clue.",
    warmup: "Choose the animal homes or water worksheet. Ask learners to predict two words they expect to see in that topic.",
    practice: "Match the clues first. For animal homes, sort the shelters into homes built by their residents and homes not built by their residents. For water, sort the clues into state change or no state change.",
    exit: "Choose one word and explain your group. A robin builds a nest; a horse does not build its stable. Evaporation changes liquid to gas; runoff moves liquid water.",
    sheets: [["habitats", "Animal homes"], ["weather", "Water on the move"]],
  },
  {
    id: "verbs",
    title: "Revise a sentence with a precise verb",
    goal: "Show how a verb can change what a reader pictures.",
    warmup: "Compare “Lee moved to the door” with “Lee crept to the door.” Ask what changed without adding any detail about the room.",
    practice: "Match four scenes to precise verbs on the worksheet. Then rewrite “They went down the path” twice: once to suggest urgency and once to suggest tiredness.",
    exit: "Read one revision and point to the verb. Ask a partner what it suggests. For example, dashed suggests urgency; trudged suggests effort or tiredness.",
    sheets: [["verbs", "Stronger verbs for stories"]],
  },
  {
    id: "affixes",
    title: "Build and explain words with affixes",
    goal: "Separate a base word from an affix and explain the change in meaning.",
    warmup: "Model re + play = replay. Compare sing: it ends in the letters ing, but those letters are not a suffix in this word.",
    practice: "Split four examples on the worksheet. Compare replay and misread, then use either kindness or washable in a sentence that shows its meaning.",
    exit: "Split careless into care + less and explain that it means showing too little care. Ask for one other example in which -less adds the sense of “without.”",
    sheets: [["affixes", "Build words with affixes"]],
  },
];

const linkClass = "inline-flex min-h-11 items-center rounded-lg px-1 font-semibold text-primary underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2";

export default function ClassroomPage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content" className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
        <p className="text-sm font-bold text-primary">Classroom and home practice</p>
        <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-5xl">Four short vocabulary lessons</h1>
        <p className="my-4 max-w-2xl text-muted-foreground">
          Teach one session at a time or use all four across a week. Each takes about 12 minutes.
          All activities work with paper and pencil, and no sign-up is needed.
        </p>
        <p className="mb-5 max-w-2xl">
          Pick A4 or US Letter from the free worksheet list. Print page one for learners and keep page two for checking.
          For more support, leave the word bank visible; for more challenge, cover it after the first example.
        </p>
        <nav aria-label="Jump to a lesson" className="mb-6 flex flex-wrap gap-x-4 print:hidden">
          {lessons.map((lesson, index) => <a className={linkClass} href={`#${lesson.id}`} key={lesson.id}>Session {index + 1}</a>)}
        </nav>
        <div className="grid gap-5">
          {lessons.map((lesson, index) => (
            <section key={lesson.id} id={lesson.id} aria-labelledby={`lesson-${lesson.id}`} className="scroll-mt-24 rounded-2xl border bg-card p-4 sm:p-6 print:break-inside-avoid">
              <p className="text-sm font-bold text-primary">Session {index + 1} · 12 minutes</p>
              <h2 id={`lesson-${lesson.id}`} className="mt-1 text-xl font-bold sm:text-2xl">{lesson.title}</h2>
              <p className="mt-2 text-muted-foreground">{lesson.goal}</p>
              <ol className="mt-4 list-decimal space-y-2 pl-5">
                <li><strong>Warm-up (2 min):</strong> {lesson.warmup}</li>
                <li><strong>Practice (7 min):</strong> {lesson.practice}</li>
                <li><strong>Exit check (3 min):</strong> {lesson.exit}</li>
              </ol>
              <ul aria-label="Free worksheets for this session" className="mt-3 flex flex-wrap gap-x-4 print:hidden">
                {lesson.sheets.map(([id, title]) => (
                  <li key={id}><a className={linkClass} href={`/worksheets/#${id}`}>{title} worksheet</a></li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <section aria-labelledby="next-practice" className="mt-7 space-y-2 print:hidden">
          <h2 id="next-practice" className="text-xl font-bold">Extend or review for free</h2>
          <p>
            In the <a className={linkClass} href="/worksheets/#festivals">festival worksheet</a>, sort clues by the senses
            they appeal to. Then describe a real or imagined celebration in two sentences. Sharing personal traditions is optional.
          </p>
          <p>
            Revisit the word-parts lesson with the <a className={linkClass} href="/word-finder/">Word Finder</a>,
            or do the <a className={linkClass} href="/word-games/#quiz">vocabulary quiz</a> as a separate warm-up.
          </p>
        </section>
      </main>
      {getContentFooter()}
    </>
  );
}
