import { useEffect, useState } from "react";

/**
 * Whether the element with this id is on screen: null until measured (or when `id` is null), then true/false.
 * `rootMargin` shrinks or grows the viewport used for the test, e.g. "-65px 0px 0px 0px" to ignore the part
 * hidden behind a sticky bar.
 */
export function useInView(id: string | null, rootMargin = "0px"): boolean | null {
  const [state, setState] = useState<{ id: string; inView: boolean } | null>(null);

  useEffect(() => {
    if (!id) return;

    const element = document.getElementById(id);
    if (!element) {
      // Nothing to watch: report "not in view" (asynchronously, so the effect itself does not set state).
      const frame = requestAnimationFrame(() => setState({ id, inView: false }));
      return () => cancelAnimationFrame(frame);
    }

    const observer = new IntersectionObserver(([entry]) => setState({ id, inView: entry.isIntersecting }), {
      rootMargin,
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, [id, rootMargin]);

  return id && state?.id === id ? state.inView : null;
}
