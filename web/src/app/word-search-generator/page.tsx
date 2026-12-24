import { MakerPage } from "@/components/printables/maker-page";

export const metadata = {
  title: "Word search generator with printable answer key",
  description: "Hide your words in a custom grid with easy and eight-direction options. Print your free worksheet and a separate answer key or save both as a PDF.",
  alternates: { canonical: "/word-search-generator/" },
};

export default function Page() {
  return <MakerPage cross={false}/>;
}
