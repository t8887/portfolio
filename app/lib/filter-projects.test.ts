import { describe, expect, it } from "vitest";
import type { Project } from "~/content/types";
import { collectTags, filterProjects, parseFilters, toSearchParams } from "./filter-projects";

const make = (slug: string, kind: Project["kind"], stack: string[]): Project => ({
  slug,
  kind,
  title: slug,
  period: "2026",
  role: "Dev",
  summary: "",
  stack,
  metrics: [],
  tone: "olive",
});

const projects = [
  make("a", "client", ["Node.js", "AWS"]),
  make("b", "personal", ["React", "TODO(onkar)"]),
  make("c", "client", ["Node.js"]),
];

describe("project filters", () => {
  it("collects sorted unique tags without placeholders", () => {
    expect(collectTags(projects)).toEqual(["AWS", "Node.js", "React"]);
  });

  it("filters by kind", () => {
    expect(filterProjects(projects, { kind: "client", tags: [] }).map((p) => p.slug)).toEqual(["a", "c"]);
  });

  it("requires every selected tag", () => {
    expect(filterProjects(projects, { kind: "all", tags: ["Node.js", "AWS"] }).map((p) => p.slug)).toEqual([
      "a",
    ]);
  });

  it("round-trips through the URL and drops unknown values", () => {
    const params = toSearchParams({ kind: "client", tags: ["AWS"] });
    expect(params.toString()).toBe("kind=client&tag=AWS");
    expect(parseFilters(new URLSearchParams("kind=nope&tag=AWS&tag=Fake"), ["AWS"])).toEqual({
      kind: "all",
      tags: ["AWS"],
    });
  });
});
