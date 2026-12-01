// Tracks a scroll that the page started itself (a click on a side dot), so that things which react to
// scrolling (the scroll spy, the navbar's hide/show) can ignore it. Browser-only: call it from event handlers.

/** How long after the last scroll event the scroll counts as finished, when `scrollend` never fires. */
const IDLE_MS = 150;
/** Short grace after `scrollend`: a redirected scroll can fire a stale `scrollend` just before it restarts. */
const SETTLE_MS = 60;

const USER_INPUT = ["wheel", "touchstart", "keydown"] as const;

let target: string | null = null;
let stop: (() => void) | null = null;
const releaseListeners = new Set<() => void>();

/** Calls `callback` whenever a click-initiated scroll finishes (so the scroll spy can re-sync). Returns an unsubscribe. */
export function onScrollRelease(callback: () => void): () => void {
  releaseListeners.add(callback);
  return () => releaseListeners.delete(callback);
}

/** The id of the section a click is currently scrolling to, or null when no such scroll is running. */
export function getScrollTarget(): string | null {
  return target;
}

/**
 * Marks `id` as the destination of a scroll that is starting now. A newer call replaces the older
 * target. It is released on `scrollend`, 150ms after the last scroll event, or on wheel/touch/key
 * input; `onRelease` then runs (not when it was merely replaced by a newer target).
 */
export function beginProgrammaticScroll(id: string, onRelease?: () => void): void {
  stop?.();
  target = id;

  let timer = 0;
  const wait = (ms: number) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(release, ms);
  };
  const onScroll = () => wait(IDLE_MS);
  const onScrollEnd = () => wait(SETTLE_MS);

  function cleanup() {
    window.clearTimeout(timer);
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("scrollend", onScrollEnd);
    USER_INPUT.forEach((type) => window.removeEventListener(type, release));
  }
  function release() {
    cleanup();
    target = null;
    stop = null;
    onRelease?.();
    releaseListeners.forEach((listener) => listener());
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("scrollend", onScrollEnd);
  USER_INPUT.forEach((type) => window.addEventListener(type, release, { passive: true }));
  wait(IDLE_MS); // covers a click on the section that is already in place: no scroll events will come
  stop = cleanup;
}

/**
 * Smooth-scrolls to the section with this id (an instant jump with reduced motion) and records it in the URL
 * with replaceState, so it never adds a history entry. Returns false when there is no such element.
 * Used by the side dots and by the navbar's "Open to work" pill.
 */
export function scrollToSection(id: string): boolean {
  const section = document.getElementById(id);
  if (!section) return false;

  beginProgrammaticScroll(id);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  section.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  window.history.replaceState(window.history.state, "", `#${id}`);
  return true;
}
