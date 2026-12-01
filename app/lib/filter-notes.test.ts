import { describe, expect, it } from "vitest";
import type { NoteMeta } from "~/content/types";
import { collectNoteTags, filterNotes, noteFiltersToParams, parseNoteFilters } from "./filter-notes";

const note = (title: string, tags: string[], summary = ""): NoteMeta => ({
  title,
  date: "2026-01-01",
  tags,
  summary,
});
const notes = [
  note("Event loop", ["nodejs", "runtime"], "Phases and ticks"),
  note("ACID", ["databases"], "Isolation levels"),
];

describe("note filters", () => {
  it("collects sorted unique tags", () => {
    expect(collectNoteTags(notes)).toEqual(["databases", "nodejs", "runtime"]);
  });

  it("searches title, summary and tags, case-insensitively", () => {
    expect(filterNotes(notes, { query: "PHASES", tags: [] })).toHaveLength(1);
    expect(filterNotes(notes, { query: "isolation acid", tags: [] })).toHaveLength(1);
    expect(filterNotes(notes, { query: "runtime", tags: [] })[0].title).toBe("Event loop");
    expect(filterNotes(notes, { query: "nothing", tags: [] })).toHaveLength(0);
  });

  it("requires every selected tag", () => {
    expect(filterNotes(notes, { query: "", tags: ["nodejs", "runtime"] })).toHaveLength(1);
    expect(filterNotes(notes, { query: "", tags: ["nodejs", "databases"] })).toHaveLength(0);
  });

  it("round-trips through the URL", () => {
    const params = noteFiltersToParams({ query: "loop", tags: ["nodejs"] });
    expect(params.toString()).toBe("q=loop&tag=nodejs");
    expect(parseNoteFilters(new URLSearchParams("q=loop&tag=nodejs&tag=fake"), ["nodejs"])).toEqual({
      query: "loop",
      tags: ["nodejs"],
    });
  });
});
