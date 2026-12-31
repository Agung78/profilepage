"use client";

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from "react";
import { useMotionPrefs } from "@/hooks/use-motion-prefs";

type IndicatorMode = "fill" | "underline";

type RectState = {
  x: number;
  y: number;
  w: number;
  h: number;
};

/**
 * Shared GPU-composited sliding indicator (`translate3d` + `scale`) for tab
 * bars, filter groups, and active navigation links.
 *
 * Stays `ready: false` during SSR and until the first valid measurement so
 * initial paint uses static active classes with zero flash. The first
 * measurement snaps into place (`animated: false`), then subsequent changes
 * glide via transform/opacity — never flying in from `(0, 0)`.
 */
export function useSlidingIndicator(
  containerRef: RefObject<HTMLElement | null>,
  activeRef: RefObject<HTMLElement | null>,
  deps: readonly unknown[],
  mode: IndicatorMode = "fill"
) {
  const reducedMotion = useMotionPrefs();
  const [rect, setRect] = useState<RectState | null>(null);
  const [visible, setVisible] = useState(false);
  const [animated, setAnimated] = useState(false);
  const hasMeasuredRef = useRef(false);
  const rafRef = useRef(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const active = activeRef.current;
      if (!active) {
        setVisible(false);
        return;
      }

      const cBox = container.getBoundingClientRect();
      const aBox = active.getBoundingClientRect();
      if (aBox.width <= 0 || aBox.height <= 0) return;

      const next: RectState = {
        x: Math.round(aBox.left - cBox.left),
        y: Math.round(aBox.top - cBox.top),
        w: Math.round(aBox.width),
        h: Math.round(aBox.height),
      };

      setRect(next);
      setVisible(true);

      if (!hasMeasuredRef.current) {
        hasMeasuredRef.current = true;
        cancelAnimationFrame(rafRef.current);
        rafRef.current = requestAnimationFrame(() => setAnimated(true));
      }
    };

    measure();

    const ro =
      typeof ResizeObserver !== "undefined" ? new ResizeObserver(measure) : null;
    ro?.observe(container);
    if (activeRef.current) ro?.observe(activeRef.current);

    let cancelled = false;
    document.fonts?.ready
      ?.then(() => {
        if (!cancelled) measure();
      })
      .catch(() => {});

    window.addEventListener("resize", measure, { passive: true });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [containerRef, activeRef, ...deps]);

  const ready = rect !== null;
  const shouldAnimate = animated && !reducedMotion;

  let transform = "translate3d(0, 0, 0) scale(0, 0)";
  if (rect) {
    transform =
      mode === "fill"
        ? `translate3d(${rect.x}px, ${rect.y}px, 0) scale(${rect.w}, ${rect.h})`
        : `translate3d(${rect.x}px, 0, 0) scaleX(${rect.w})`;
  }

  const transition = reducedMotion
    ? "opacity 150ms ease-out"
    : shouldAnimate
      ? mode === "fill"
        ? "transform 240ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease-out"
        : "transform 260ms cubic-bezier(0.16, 1, 0.3, 1), opacity 180ms ease-out"
      : "none";

  const style: CSSProperties = {
    transform,
    opacity: ready && visible ? 1 : 0,
    transition,
  };

  return { ready, visible, style };
}
