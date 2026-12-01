import { useCallback, useEffect, useRef, useState } from "react";
import { getScrollTarget } from "~/lib/programmatic-scroll";

/** A thin band across the middle of the screen: the section inside it is the current one. */
const BAND_MARGIN = "-45% 0px -50% 0px";
/** Within this many px of the bottom counts as "at the bottom". */
const BOTTOM_SLACK = 2;

/**
 * The id of the section in the middle of the viewport.
 * - One IntersectionObserver with a thin band, so exactly one section is active.
 * - At the very bottom of the page the last section is forced active (the last section may be too short to reach the band).
 * - While a click-initiated scroll runs (see programmatic-scroll), spy updates are ignored.
 * - State changes only when the active id changes.
 *
 * Returns the active id and `activate(id)`, which sets it immediately (used on click).
 */
export function useScrollSpy(ids: string[]): [string, (id: string) => void] {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join("|");
  const activeRef = useRef(active);

  const activate = useCallback((id: string) => {
    if (activeRef.current === id) return;
    activeRef.current = id;
    setActive(id);
  }, []);

  useEffect(() => {
    const list = key.split("|");
    const elements = list
      .map((id) => document.getElementById(id))
      .filter((element): element is HTMLElement => !!element);

    const atBottom = () =>
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_SLACK;
    const syncBottom = () => {
      if (getScrollTarget() === null && atBottom()) activate(list[list.length - 1]);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (getScrollTarget() !== null) return;
        // A section scrolling out and the next scrolling in can arrive together; take the one entering the band.
        const entering = entries.filter((entry) => entry.isIntersecting).at(-1);
        if (entering) activate(entering.target.id);
        syncBottom();
      },
      { rootMargin: BAND_MARGIN },
    );

    elements.forEach((element) => observer.observe(element));
    window.addEventListener("scroll", syncBottom, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", syncBottom);
    };
  }, [key, activate]);

  return [active, activate];
}
