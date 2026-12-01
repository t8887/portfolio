import { Section } from "~/components/layout/Section/Section";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { NoteList } from "~/features/notes/NoteList";
import { getNotes } from "~/lib/content.server";
import { buildMeta } from "~/lib/seo";
import type { Route } from "./+types/notes";

export function loader() {
  return { notes: getNotes() };
}

export function meta() {
  return buildMeta({ title: "Notes" });
}

export default function Notes({ loaderData }: Route.ComponentProps) {
  return (
    <Section id="notes" aria-labelledby="notes-title">
      <SectionHeading
        id="notes-title"
        title="Notes"
        subtitle="Things I learned the hard way, written down so I don't learn them twice."
      />
      <NoteList notes={loaderData.notes} />
    </Section>
  );
}
