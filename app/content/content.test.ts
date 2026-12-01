import { describe, expect, it } from "vitest";
import { about } from "./about";
import { impact } from "./impact";
import { projects } from "./projects";
import { skills } from "./skills";

const slugs = new Set(projects.map((project) => project.slug));

describe("content integrity", () => {
  it("has unique project slugs", () => {
    expect(slugs.size).toBe(projects.length);
  });

  it("points every impact item at a real project", () => {
    for (const item of impact) expect(slugs, item.id).toContain(item.projectSlug);
  });

  it("only lists real projects in each skill's usedIn", () => {
    for (const group of skills)
      for (const skill of group.skills)
        for (const slug of skill.usedIn) expect(slugs, skill.name).toContain(slug);
  });

  it("has five principles and five don'ts", () => {
    expect(about.execute).toHaveLength(5);
    expect(about.donts).toHaveLength(5);
  });
});
