import { data } from "react-router";
import { noteDetailCopy } from "~/content/notes-page";
import { NoteDetail } from "~/features/note-detail/NoteDetail";
import { getNote, getNotes } from "~/lib/content.server";
import { buildMeta } from "~/lib/seo";
import type { Route } from "./+types/note-detail";

export async function loader({ params }: Route.LoaderArgs) {
  const note = await getNote(params.slug);
  if (!note) throw data("Note not found", { status: 404 });

  // getNotes() is newest first, so the entry before this one is the newer note.
  const all = getNotes();
  const index = all.findIndex((item) => item.slug === params.slug);
  const link = (item: (typeof all)[number] | undefined) =>
    item ? { href: `/notes/${item.slug}`, title: item.title } : null;

  return { note, newer: link(all[index - 1]), older: link(all[index + 1]) };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return buildMeta({ title: loaderData?.note.title, description: loaderData?.note.summary });
}

export default function NoteDetailPage({ loaderData }: Route.ComponentProps) {
  return <NoteDetail copy={noteDetailCopy} {...loaderData} />;
}
