import { describe, expect, it } from "vitest";
import { isInternalHref } from "./links";

describe("isInternalHref", () => {
  it("treats site pages as internal", () => {
    expect(isInternalHref("/projects")).toBe(true);
    expect(isInternalHref("/#contact")).toBe(true);
    expect(isInternalHref("/notes/node-event-loop")).toBe(true);
  });

  it("treats files and other sites as external", () => {
    expect(isInternalHref("/resume/Onkar-Sawant-Senior-Software-Engineer.pdf")).toBe(false);
    expect(isInternalHref("/resume/cv.pdf#page=2")).toBe(false);
    expect(isInternalHref("https://github.com/t8887")).toBe(false);
    expect(isInternalHref("//example.com/x")).toBe(false);
    expect(isInternalHref("mailto:a@b.co")).toBe(false);
  });
});
