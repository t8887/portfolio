import { useEffect, type RefObject } from "react";

/**
 * Keeps one "active" indicator under whichever link inside `root` has aria-current="page".
 * It writes --indicator-x / --indicator-w / --indicator-opacity on `root`, so CSS can slide
 * the indicator between links instead of it jumping. Re-measures when `key` (e.g. the path)
 * or the size of `root` changes.
 */
export function useSlidingIndicator(root: RefObject<HTMLElement | null>, key: string) {
  useEffect(() => {
    const element = root.current;
    if (!element) return;

    const measure = () => {
      const active = element.querySelector<HTMLElement>('[aria-current="page"]');
      element.style.setProperty("--indicator-opacity", active ? "1" : "0");
      if (active) {
        element.style.setProperty("--indicator-x", `${active.offsetLeft}px`);
        element.style.setProperty("--indicator-w", `${active.offsetWidth}px`);
      }
    };

    measure();
    // Only animate after the first placement, so the indicator doesn't slide in from the left on load.
    const ready = requestAnimationFrame(() => element.setAttribute("data-ready", "true"));
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    void document.fonts?.ready.then(measure);

    return () => {
      cancelAnimationFrame(ready);
      observer.disconnect();
    };
  }, [root, key]);
}
