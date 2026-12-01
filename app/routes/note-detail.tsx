import { data } from "react-router";
import { Section } from "~/components/layout/Section/Section";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import { SectionHeading } from "~/components/ui/SectionHeading/SectionHeading";
import { getNote } from "~/lib/content.server";
import { buildMeta } from "~/lib/seo";
import type { Route } from "./+types/note-detail";

export async function loader({ params }: Route.LoaderArgs) {
  const note = await getNote(params.slug);
  if (!note) throw data("Note not found", { status: 404 });
  return { note };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return buildMeta({ title: loaderData?.note.title, description: loaderData?.note.summary });
}

export default function NoteDetail({ loaderData }: Route.ComponentProps) {
  const { note } = loaderData;

  return (
    <Section id="note" aria-labelledby="note-title">
      <MonoLabel>
        {note.date} · {note.readingMinutes} min read
      </MonoLabel>
      <SectionHeading id="note-title" title={note.title} />
      <div className="prose" dangerouslySetInnerHTML={{ __html: note.html }} />
    </Section>
  );
}
