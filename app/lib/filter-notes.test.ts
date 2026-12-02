import { describe, expect, it } from "vitest";
import type { NoteMeta } from "~/content/types";
import { collectNoteTags, filterNotes, noteFiltersToParams, parseNoteFilters } from "./filter-notes";

const note = (
  title: string,
  tags: string[],
  summary = "",
  series: NoteMeta["series"] = "Node.js internals",
): NoteMeta => ({
  title,
  series,
  date: "2026-01-01",
  tags,
  summary,
});
const notes = [
  note("Event loop", ["nodejs", "runtime"], "Phases and ticks"),
  note("ACID", ["databases"], "Isolation levels", "Architecture decisions"),
];

describe("note filters", () => {
  it("collects sorted unique tags", () => {
    expect(collectNoteTags(notes)).toEqual(["databases", "nodejs", "runtime"]);
  });

  it("searches title, summary and tags, case-insensitively", () => {
    expect(filterNotes(notes, { query: "PHASES", series: "", tags: [] })).toHaveLength(1);
    expect(filterNotes(notes, { query: "isolation acid", series: "", tags: [] })).toHaveLength(1);
    expect(filterNotes(notes, { query: "runtime", series: "", tags: [] })[0].title).toBe("Event loop");
    expect(filterNotes(notes, { query: "nothing", series: "", tags: [] })).toHaveLength(0);
  });

  it("requires every selected tag", () => {
    expect(filterNotes(notes, { query: "", series: "", tags: ["nodejs", "runtime"] })).toHaveLength(1);
    expect(filterNotes(notes, { query: "", series: "", tags: ["nodejs", "databases"] })).toHaveLength(0);
  });

  it("filters by series", () => {
    expect(filterNotes(notes, { query: "", series: "Architecture decisions", tags: [] })).toHaveLength(1);
    expect(filterNotes(notes, { query: "", series: "Craft", tags: [] })).toHaveLength(0);
  });

  it("round-trips through the URL", () => {
    const params = noteFiltersToParams({ query: "loop", series: "Craft", tags: ["nodejs"] });
    expect(params.toString()).toBe("q=loop&series=Craft&tag=nodejs");
    expect(
      parseNoteFilters(new URLSearchParams("q=loop&series=Craft&tag=nodejs&tag=fake"), ["nodejs"], ["Craft"]),
    ).toEqual({
      query: "loop",
      series: "Craft",
      tags: ["nodejs"],
    });
  });
});
