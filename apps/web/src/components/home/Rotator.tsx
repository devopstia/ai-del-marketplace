"use client";
import { Children, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const reducedQuery = "(prefers-reduced-motion: reduce)";
function useReducedMotion() {
  return useSyncExternalStore(
    (cb) => { const m = window.matchMedia(reducedQuery); m.addEventListener("change", cb); return () => m.removeEventListener("change", cb); },
    () => window.matchMedia(reducedQuery).matches,
    () => false,
  );
}

/**
 * Homepage course rotation (docs/HOMEPAGE_ROTATION.md). Every item is rendered on the server and stacked in one grid
 * cell, so the box always has the size of the tallest item (no layout shift) and every cover is already loaded when its
 * turn comes. Only the active item is visible, focusable and announced. It rotates every `interval` seconds with a soft
 * cross-fade, pauses while the pointer, focus or a finger is on it and while the tab is hidden, can be paused and
 * stepped by hand, and never moves by itself when the visitor prefers reduced motion.
 */
export function Rotator({ children, interval, enabled = true, label, className = "", controlsClassName = "" }: { children: ReactNode; interval: number; enabled?: boolean; label: string; className?: string; controlsClassName?: string }) {
  const items = Children.toArray(children);
  const count = items.length;
  const reduced = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false);
  const [hidden, setHidden] = useState(false);
  const touchTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const onVis = () => setHidden(document.visibilityState === "hidden");
    document.addEventListener("visibilitychange", onVis);
    return () => document.removeEventListener("visibilitychange", onVis);
  }, []);

  const auto = enabled && count > 1 && !reduced && !paused && !holding && !hidden;
  useEffect(() => {
    if (!auto) return;
    const t = setInterval(() => setActive((a) => (a + 1) % count), Math.max(4, interval) * 1000);
    return () => clearInterval(t);
  }, [auto, count, interval]);

  const go = useCallback((d: number) => setActive((a) => (a + d + count) % count), [count]);
  const onTouch = () => {
    setHolding(true);
    if (touchTimer.current) clearTimeout(touchTimer.current);
    touchTimer.current = setTimeout(() => setHolding(false), 8000);
  };

  if (count === 0) return null;
  return (
    <div className={className} role="region" aria-roledescription="carousel" aria-label={label} data-testid="rotator" data-active={active}>
      <div
        className="grid"
        onMouseEnter={() => setHolding(true)}
        onMouseLeave={() => setHolding(false)}
        onFocusCapture={() => setHolding(true)}
        onBlurCapture={() => setHolding(false)}
        onTouchStart={onTouch}
      >
        {items.map((it, i) => (
          <div
            key={i}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={i !== active}
            inert={i !== active}
            data-testid="rotator-item"
            className={`[grid-area:1/1] ${reduced ? "" : "transition-opacity duration-500 ease-out"} ${i === active ? "opacity-100" : "pointer-events-none opacity-0"}`}
          >
            {it}
          </div>
        ))}
      </div>
      {count > 1 ? (
        <div className={`mt-2 flex items-center gap-1 ${controlsClassName}`} data-testid="rotator-controls">
          <button type="button" onClick={() => go(-1)} aria-label={`Previous: ${label}`} className="grid size-7 place-items-center rounded-full text-ink-2 hover:bg-surface-2 hover:text-violet"><ChevronLeft className="size-4" /></button>
          <span className="min-w-[2.5rem] text-center text-xs tabular-nums text-muted" aria-live={auto ? "off" : "polite"} aria-atomic="true">{active + 1} / {count}</span>
          <button type="button" onClick={() => go(1)} aria-label={`Next: ${label}`} className="grid size-7 place-items-center rounded-full text-ink-2 hover:bg-surface-2 hover:text-violet"><ChevronRight className="size-4" /></button>
          {enabled && !reduced ? (
            <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? `Play: ${label}` : `Pause: ${label}`} aria-pressed={paused} data-testid="rotator-pause" className="grid size-7 place-items-center rounded-full text-ink-2 hover:bg-surface-2 hover:text-violet">
              {paused ? <Play className="size-3.5" /> : <Pause className="size-3.5" />}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
