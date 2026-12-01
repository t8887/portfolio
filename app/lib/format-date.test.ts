import { describe, expect, it } from "vitest";
import { formatDate } from "./format-date";

describe("formatDate", () => {
  it("formats an ISO date", () => {
    expect(formatDate("2026-12-01")).toBe("1 Dec 2026");
  });

  it("returns anything else as written", () => {
    expect(formatDate("TODO(onkar)")).toBe("TODO(onkar)");
  });
});
