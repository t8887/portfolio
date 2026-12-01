import { useEffect, useRef } from "react";
import { cn } from "~/lib/cn";
import styles from "./InteractiveDotGrid.module.scss";

export interface InteractiveDotGridProps {
  className?: string;
  /** How far from the pointer dots light up, in CSS px. */
  radius?: number;
}

const FINE_POINTER = "(hover: hover) and (pointer: fine)";
const NO_MOTION_PREFERENCE = "(prefers-reduced-motion: no-preference)";
/** Fraction of the remaining distance covered per frame while fading in or out. */
const EASE = 0.2;

/**
 * Brightens the dots of a background grid near the mouse. It only draws the highlights, on a
 * transparent canvas laid over the page's static dot grid, so touch screens and reduced motion
 * simply keep the static grid. The canvas fills its positioned parent, ignores pointer events,
 * takes its colour from `--color-accent` and its spacing from `--grid-spacing`, and only draws
 * while the mouse moves or the glow is fading, and only while on screen.
 */
export function InteractiveDotGrid({ className, radius = 120 }: InteractiveDotGridProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !host || !ctx) return;
    if (!window.matchMedia(FINE_POINTER).matches || !window.matchMedia(NO_MOTION_PREFERENCE).matches) return;

    let width = 0;
    let height = 0;
    let spacing = 24;
    let color = "";
    let x = 0;
    let y = 0;
    let strength = 0; // current glow, eased toward `target`
    let target = 0; // 1 while the pointer is over the host, 0 otherwise
    let frame = 0;
    let onScreen = true;

    const readTheme = () => {
      const style = getComputedStyle(canvas);
      color = style.getPropertyValue("--color-accent").trim();
      spacing = parseFloat(style.getPropertyValue("--grid-spacing")) || 24;
    };

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      schedule();
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);
      if (strength < 0.01 || !color) return;

      ctx.fillStyle = color;
      const half = spacing / 2; // the CSS grid draws each dot in the middle of its tile
      const first = (value: number) => Math.max(0, Math.floor((value - radius - half) / spacing));
      for (let col = first(x); half + col * spacing <= Math.min(width, x + radius); col++) {
        for (let row = first(y); half + row * spacing <= Math.min(height, y + radius); row++) {
          const dx = half + col * spacing - x;
          const dy = half + row * spacing - y;
          const near = 1 - Math.hypot(dx, dy) / radius;
          if (near <= 0) continue;

          ctx.globalAlpha = near * near * strength * 0.9;
          ctx.beginPath();
          ctx.arc(half + col * spacing, half + row * spacing, 1 + near * 0.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      ctx.globalAlpha = 1;
    };

    const tick = () => {
      frame = 0;
      strength += (target - strength) * EASE;
      if (Math.abs(target - strength) < 0.01) strength = target;
      draw();
      if (strength !== target) schedule();
    };

    function schedule() {
      if (!frame && onScreen) frame = requestAnimationFrame(tick);
    }

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const rect = canvas.getBoundingClientRect();
      x = event.clientX - rect.left;
      y = event.clientY - rect.top;
      if (target === 0) readTheme();
      target = 1;
      schedule();
    };
    const onLeave = () => {
      target = 0;
      schedule();
    };

    // Stop drawing while the hero is scrolled out of view.
    const visibility = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (!onScreen) {
        cancelAnimationFrame(frame);
        frame = 0;
        strength = 0;
        target = 0;
        ctx.clearRect(0, 0, width, height);
      }
    });
    const resizing = new ResizeObserver(resize);

    readTheme();
    resize();
    visibility.observe(host);
    resizing.observe(canvas);
    host.addEventListener("pointermove", onMove);
    host.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      visibility.disconnect();
      resizing.disconnect();
      host.removeEventListener("pointermove", onMove);
      host.removeEventListener("pointerleave", onLeave);
    };
  }, [radius]);

  return <canvas ref={canvasRef} className={cn(styles.canvas, className)} aria-hidden />;
}
