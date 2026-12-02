import type { NoteMeta, NoteSeries } from "~/content/types";

export interface NoteFilters {
  query: string;
  /** "" means every series. */
  series: NoteSeries | "";
  tags: string[];
}

/** Every distinct tag, sorted. */
export function collectNoteTags(notes: NoteMeta[]): string[] {
  return [...new Set(notes.flatMap((note) => note.tags))].sort((a, b) => a.localeCompare(b));
}

/** Reads `?q=event+loop&series=Craft&tag=nodejs`. Unknown tags and series are ignored. */
export function parseNoteFilters(
  params: URLSearchParams,
  knownTags: string[],
  knownSeries: NoteSeries[] = [],
): NoteFilters {
  const series = params.get("series");
  return {
    query: params.get("q") ?? "",
    series: knownSeries.find((item) => item === series) ?? "",
    tags: params.getAll("tag").filter((tag) => knownTags.includes(tag)),
  };
}

export function noteFiltersToParams({ query, series, tags }: NoteFilters): URLSearchParams {
  const params = new URLSearchParams();
  if (query.trim()) params.set("q", query);
  if (series) params.set("series", series);
  tags.forEach((tag) => params.append("tag", tag));
  return params;
}

/** A note matches when every search word appears in its title, summary or tags, it is in the chosen series, and it has every selected tag. */
export function filterNotes<T extends NoteMeta>(notes: T[], { query, series, tags }: NoteFilters): T[] {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);

  return notes.filter((note) => {
    const haystack = [note.title, note.summary, ...note.tags].join(" ").toLowerCase();
    return (
      words.every((word) => haystack.includes(word)) &&
      (!series || note.series === series) &&
      tags.every((tag) => note.tags.includes(tag))
    );
  });
}
