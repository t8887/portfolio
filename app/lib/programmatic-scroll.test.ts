import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { beginProgrammaticScroll, getScrollTarget, onScrollRelease } from "./programmatic-scroll";

// The module only needs an event target and timers, so a bare EventTarget stands in for `window`.
let fakeWindow: EventTarget & { setTimeout: typeof setTimeout; clearTimeout: typeof clearTimeout };

beforeEach(() => {
  vi.useFakeTimers();
  fakeWindow = Object.assign(new EventTarget(), {
    setTimeout: globalThis.setTimeout.bind(globalThis),
    clearTimeout: globalThis.clearTimeout.bind(globalThis),
  });
  vi.stubGlobal("window", fakeWindow);
});

afterEach(() => {
  beginProgrammaticScroll("cleanup");
  fakeWindow.dispatchEvent(new Event("wheel"));
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("programmatic scroll", () => {
  it("tracks the target and releases 150ms after the last scroll event", () => {
    const onRelease = vi.fn();
    beginProgrammaticScroll("work", onRelease);
    expect(getScrollTarget()).toBe("work");

    vi.advanceTimersByTime(100);
    fakeWindow.dispatchEvent(new Event("scroll")); // still moving: the idle timer restarts
    vi.advanceTimersByTime(100);
    expect(getScrollTarget()).toBe("work");

    vi.advanceTimersByTime(60);
    expect(getScrollTarget()).toBeNull();
    expect(onRelease).toHaveBeenCalledTimes(1);
  });

  it("releases shortly after scrollend", () => {
    beginProgrammaticScroll("how");
    fakeWindow.dispatchEvent(new Event("scrollend"));
    vi.advanceTimersByTime(70);
    expect(getScrollTarget()).toBeNull();
  });

  it("releases on wheel, touch and key input", () => {
    for (const type of ["wheel", "touchstart", "keydown"]) {
      beginProgrammaticScroll("why");
      fakeWindow.dispatchEvent(new Event(type));
      expect(getScrollTarget()).toBeNull();
    }
  });

  it("lets a newer click replace the target without releasing the older one", () => {
    const first = vi.fn();
    const second = vi.fn();
    beginProgrammaticScroll("impact", first);
    beginProgrammaticScroll("contact", second);
    expect(getScrollTarget()).toBe("contact");

    vi.advanceTimersByTime(200);
    expect(first).not.toHaveBeenCalled();
    expect(second).toHaveBeenCalledTimes(1);
    expect(getScrollTarget()).toBeNull();
  });

  it("tells subscribers when a scroll is released, until they unsubscribe", () => {
    const listener = vi.fn();
    const unsubscribe = onScrollRelease(listener);

    beginProgrammaticScroll("how");
    fakeWindow.dispatchEvent(new Event("wheel"));
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    beginProgrammaticScroll("how");
    fakeWindow.dispatchEvent(new Event("wheel"));
    expect(listener).toHaveBeenCalledTimes(1);
  });
});
