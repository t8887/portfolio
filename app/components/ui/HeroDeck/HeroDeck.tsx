import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import { MonoLabel } from "~/components/ui/MonoLabel/MonoLabel";
import styles from "./HeroDeck.module.scss";

export type HeroDeckCard =
  | { kind: "facts"; id: string; title: string; rows: { label: string; value: string }[] }
  | { kind: "stat"; id: string; value: string; title: string; line: string };

export interface HeroDeckProps {
  /** Accessible name of the carousel. */
  label: string;
  cards: HeroDeckCard[];
  labels: {
    previous: string;
    next: string;
    pause: string;
    play: string;
    card: string;
    of: string;
    goTo: string;
  };
  /** Milliseconds between automatic advances. */
  interval?: number;
}

const SWIPE_DISTANCE = 40;

/**
 * A stack of cards with the top one in front. Moves on by itself (paused on hover or focus, off for
 * reduced motion), with prev/next, dots, swipe and ←/→. Built to the ARIA carousel pattern.
 */
export function HeroDeck({ label, cards, labels, interval = 6000 }: HeroDeckProps) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [held, setHeld] = useState(false);
  const [reduced, setReduced] = useState(true);
  const root = useRef<HTMLElement>(null);
  const count = cards.length;

  const go = useCallback((index: number) => setActive((index + count) % count), [count]);

  // Start on the media query's answer. `reduced` begins true so the server render never autoplays.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  const autoplay = playing && !held && !reduced;
  useEffect(() => {
    if (!autoplay) return;
    const timer = window.setTimeout(() => setActive((i) => (i + 1) % count), interval);
    return () => window.clearTimeout(timer);
  }, [autoplay, active, count, interval]);

  // Hover, focus, arrow keys and swipe.
  useEffect(() => {
    const node = root.current;
    if (!node) return;

    let startX: number | null = null;
    const onEnter = (event: PointerEvent) => event.pointerType === "mouse" && setHeld(true);
    const onLeave = (event: PointerEvent) => event.pointerType === "mouse" && setHeld(false);
    const onFocusIn = () => setHeld(true);
    const onFocusOut = (event: FocusEvent) => {
      if (!node.contains(event.relatedTarget as Node | null)) setHeld(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      setActive((i) => (i + (event.key === "ArrowRight" ? 1 : -1) + count) % count);
    };
    const onDown = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") startX = event.clientX;
    };
    const onUp = (event: PointerEvent) => {
      if (startX === null) return;
      const delta = event.clientX - startX;
      startX = null;
      if (Math.abs(delta) >= SWIPE_DISTANCE) setActive((i) => (i + (delta < 0 ? 1 : -1) + count) % count);
    };

    node.addEventListener("pointerenter", onEnter);
    node.addEventListener("pointerleave", onLeave);
    node.addEventListener("focusin", onFocusIn);
    node.addEventListener("focusout", onFocusOut);
    node.addEventListener("keydown", onKey);
    node.addEventListener("pointerdown", onDown);
    node.addEventListener("pointerup", onUp);
    node.addEventListener("pointercancel", () => (startX = null));
    return () => {
      node.removeEventListener("pointerenter", onEnter);
      node.removeEventListener("pointerleave", onLeave);
      node.removeEventListener("focusin", onFocusIn);
      node.removeEventListener("focusout", onFocusOut);
      node.removeEventListener("keydown", onKey);
      node.removeEventListener("pointerdown", onDown);
      node.removeEventListener("pointerup", onUp);
    };
  }, [count]);

  const slideName = (index: number) => `${labels.card} ${index + 1} ${labels.of} ${count}`;

  return (
    <section
      ref={root}
      className={styles.deck}
      aria-roledescription="carousel"
      aria-label={label}
      style={{ "--deck-count": count } as CSSProperties}
    >
      <div className={styles.stack} aria-live={autoplay ? "off" : "polite"}>
        {cards.map((card, index) => {
          const position = (index - active + count) % count;
          return (
            <div
              key={card.id}
              role="group"
              aria-roledescription="slide"
              aria-label={slideName(index)}
              className={styles.slide}
              data-position={Math.min(position, 3)}
              data-kind={card.kind}
              inert={position !== 0}
              style={{ "--position": position } as CSSProperties}
            >
              <div className={styles.content}>
                {card.kind === "facts" ? (
                  <>
                    <p className={styles.heading}>
                      <span className={styles.dot} aria-hidden />
                      <MonoLabel>{card.title}</MonoLabel>
                    </p>
                    <dl className={styles.rows}>
                      {card.rows.map((row) => (
                        <div key={row.label} className={styles.row}>
                          <dt>{row.label}</dt>
                          <dd>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                ) : (
                  <>
                    <p className={styles.value}>{card.value}</p>
                    <h3 className={styles.title}>{card.title}</h3>
                    <p className={styles.line}>{card.line}</p>
                  </>
                )}
              </div>
            </div>
          );
        })}
      </div>

      <div className={styles.controls}>
        <MonoLabel className={styles.counter}>
          {active + 1} / {count}
        </MonoLabel>
        <ul className={styles.dots}>
          {cards.map((card, index) => (
            <li key={card.id}>
              <button
                type="button"
                className={styles["dot-button"]}
                aria-label={`${labels.goTo} ${index + 1}`}
                aria-current={index === active}
                onClick={() => go(index)}
              />
            </li>
          ))}
        </ul>
        <div className={styles.buttons}>
          {!reduced && (
            <button
              type="button"
              className={styles.control}
              aria-label={playing ? labels.pause : labels.play}
              onClick={() => setPlaying(!playing)}
            >
              {playing ? <Pause size={16} aria-hidden /> : <Play size={16} aria-hidden />}
            </button>
          )}
          <button
            type="button"
            className={styles.control}
            aria-label={labels.previous}
            onClick={() => go(active - 1)}
          >
            <ChevronLeft size={16} aria-hidden />
          </button>
          <button
            type="button"
            className={styles.control}
            aria-label={labels.next}
            onClick={() => go(active + 1)}
          >
            <ChevronRight size={16} aria-hidden />
          </button>
        </div>
      </div>
    </section>
  );
}
