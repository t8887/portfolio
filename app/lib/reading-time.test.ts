import { describe, expect, it } from "vitest";
import { readingTime } from "./reading-time";

describe("readingTime", () => {
  it("never returns less than 1 minute", () => {
    expect(readingTime("")).toBe(1);
    expect(readingTime("just a few words")).toBe(1);
  });

  it("rounds at 200 words per minute", () => {
    expect(readingTime("word ".repeat(600))).toBe(3);
  });
});
