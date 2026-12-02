import type { NoteDetailCopy, NotesPageCopy } from "./types";

export const notesPage: NotesPageCopy = {
  title: "Notes",
  subtitle: "Things I learned the hard way, written down so I don't learn them twice.",
  searchLabel: "Search notes",
  searchPlaceholder: "Search by title, summary or tag",
  seriesLabel: "Series",
  allSeriesLabel: "All",
  series: ["Node.js internals", "Architecture decisions", "Craft", "Career & life"],
  tagsLabel: "Tags",
  noneTitle: "No notes published yet.",
  emptyTitle: "No note matches that search.",
  emptyHint: "Try a different word, or clear the filters.",
  clearLabel: "Clear filters",
  readTime: "min read",
};

export const noteDetailCopy: NoteDetailCopy = {
  breadcrumbRoot: "Notes",
  breadcrumbLabel: "Breadcrumb",
  tocLabel: "On this page",
  newer: "Newer note",
  older: "Older note",
  readTime: "min read",
  draftBadge: "Draft — not published",
};
