import { describe, expect, it } from "vitest";
import { about } from "./about";
import { contactSection } from "./contact";
import { heroDeck } from "./deck";
import { howSection } from "./how";
import { impact, impactSection } from "./impact";
import { projects } from "./projects";
import { roles } from "./roles";
import { site } from "./site";
import { whySection } from "./why";
import { workSection } from "./work";
import { certifications, learningSection } from "./learning";
import { skills } from "./skills";

const slugs = new Set(projects.map((project) => project.slug));

describe("content integrity", () => {
  it("has unique project slugs", () => {
    expect(slugs.size).toBe(projects.length);
  });

  it("no longer has the merged search-sync and cicd projects", () => {
    expect(slugs).not.toContain("search-sync");
    expect(slugs).not.toContain("cicd");
  });

  it("points every impact item at a real project", () => {
    for (const item of impact) expect(slugs, item.id).toContain(item.projectSlug);
  });

  it("only lists real projects in each skill's usedIn", () => {
    for (const group of skills)
      for (const skill of group.skills)
        for (const slug of skill.usedIn) expect(slugs, skill.name).toContain(slug);
  });

  it("only links real projects from each role, and over https", () => {
    for (const role of roles) {
      expect(role.companyUrl, role.company).toMatch(/^https:\/\//);
      for (const slug of role.projects) expect(slugs, role.company).toContain(slug);
    }
  });

  it("verifies every certification over https", () => {
    for (const cert of certifications) expect(cert.href, cert.name).toMatch(/^https:\/\//);
  });

  it("numbers the home sections 01–06 with no gaps, in site-map order", () => {
    const numbered = site.sections.filter((section) => section.id !== "hero").map((section) => section.id);
    expect(numbered).toEqual(["impact", "work", "why", "how", "learning", "contact"]);
    const numbers = [impactSection, workSection, whySection, howSection, learningSection, contactSection].map(
      (section) => section.number,
    );
    expect(numbers).toEqual(["01", "02", "03", "04", "05", "06"]);
  });

  it("has five hero cards", () => {
    expect(heroDeck.cards).toHaveLength(5);
  });

  it("gives the glance card three stats that each contain a number to count up", () => {
    for (const card of heroDeck.cards) {
      if (card.kind !== "facts") continue;
      expect(card.stats).toHaveLength(3);
      for (const stat of card.stats) expect(stat.value).toMatch(/\d/);
    }
  });

  it("gives every hero result card 3 points, 3–4 stack items and a real case study", () => {
    for (const card of heroDeck.cards) {
      if (card.kind !== "stat") continue;
      expect(card.points).toHaveLength(3);
      expect(card.stack.length).toBeGreaterThanOrEqual(3);
      expect(card.stack.length).toBeLessThanOrEqual(4);
      expect(slugs.has(card.projectSlug), card.projectSlug).toBe(true);
    }
  });

  it("says 5+ years and never shows a phone number", () => {
    const text = JSON.stringify([site, heroDeck]);
    expect(text).toContain("5+");
    expect(text).not.toMatch(/~\s?[56]|6 yrs|\+91/);
  });

  it("has five principles and five don'ts", () => {
    expect(about.execute).toHaveLength(5);
    expect(about.donts).toHaveLength(5);
  });
});
