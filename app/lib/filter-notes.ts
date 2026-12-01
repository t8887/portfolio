import type { NoteMeta } from "~/content/types";

export interface NoteFilters {
  query: string;
  tags: string[];
}

/** Every distinct tag, sorted. */
export function collectNoteTags(notes: NoteMeta[]): string[] {
  return [...new Set(notes.flatMap((note) => note.tags))].sort((a, b) => a.localeCompare(b));
}

/** Reads `?q=event+loop&tag=nodejs`. Unknown tags are ignored. */
export function parseNoteFilters(params: URLSearchParams, knownTags: string[]): NoteFilters {
  return {
    query: params.get("q") ?? "",
    tags: params.getAll("tag").filter((tag) => knownTags.includes(tag)),
  };
}

export function noteFiltersToParams({ query, tags }: NoteFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query);
  tags.forEach((tag) => params.append("tag", tag));
  return params;
}

/** A note matches when every search word appears in its title, summary or tags, and it has every selected tag. */
export function filterNotes<T extends NoteMeta>(notes: T[], { query, tags }: NoteFilters): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return notes.filter((note) => {
    const haystack = [note.title, note.summary, ...note.tags].join(" ").toLowerCase();
    return words.every((word) => haystack.includes(word)) && tags.every((tag) => note.tags.includes(tag));
  });
}
