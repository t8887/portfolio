import { Section } from "~/components/layout/Section/Section";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { notesPage } from "~/content/notes-page";
import { NotesExplorer } from "~/features/notes/NotesExplorer";
import { getNotes } from "~/lib/content.server";
import { buildMeta } from "~/lib/seo";
import type { Route } from "./+types/notes";

export function loader() {
  return { notes: getNotes() };
}

export function meta() {
  return buildMeta({ title: notesPage.title });
}

export default function Notes({ loaderData }: Route.ComponentProps) {
  return (
    <Section id="notes" aria-labelledby="notes-title">
      <SectionHeading id="notes-title" title={notesPage.title} subtitle={notesPage.subtitle} />
      <NotesExplorer copy={notesPage} notes={loaderData.notes} />
    </Section>
  );
}
