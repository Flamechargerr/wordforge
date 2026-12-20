import { MakerPage } from "@/components/printables/maker-page";

export const metadata = {
  title: "Crossword generator with printable answer key",
  description: "Turn your own clues and answers into a connected crossword. Print your free worksheet and a separate answer key or save both as a PDF.",
  alternates: { canonical: "/crossword-generator/" },
};

export default function Page() {
  return <MakerPage cross={true}/>;
}
