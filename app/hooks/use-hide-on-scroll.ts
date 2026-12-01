import { useEffect, useState } from "react";
import { getScrollTarget } from "~/lib/programmatic-scroll";

interface HideOnScrollOptions {
  /** Never hide while the page is within this many px of the top. */
  offset?: number;
  /** Ignore scroll movements smaller than this, so a tiny wobble doesn't flicker the bar. */
  tolerance?: number;
}

/** True while the user is scrolling down (past `offset`); false when scrolling up or near the top. */
export function useHideOnScroll({ offset = 80, tolerance = 6 }: HideOnScrollOptions = {}): boolean {
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;

    const update = () => {
      frame = 0;
      const y = window.scrollY;

      // A side-dot click is scrolling the page: leave the bar as it is, and carry on from here afterwards.
      if (getScrollTarget() !== null) {
        last = y;
        return;
      }

      if (y < offset) setHidden(false);
      else if (y - last > tolerance) setHidden(true);
      else if (last - y > tolerance) setHidden(false);

      if (y < offset || Math.abs(y - last) > tolerance) last = y;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, [offset, tolerance]);

  return hidden;
}
