"use client";
import { useEffect, useRef } from "react";

/** DEL palette plus the trophy gold; drawn on a canvas, no library. */
const COLOURS = ["#4f3fb0", "#9d8fff", "#e9a81b", "#1d7a4a", "#ff6f61", "#3c8dff", "#e45aa6"];

/**
 * One confetti burst over its parent (the completion celebration, owner 2026-11-28). Plays once when `play` turns true,
 * about three seconds, then clears itself. Nothing at all with prefers-reduced-motion. Never blocks clicks.
 */
export function Confetti({ play }: { play: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    if (!play || !cv) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = cv.getContext("2d");
    if (!ctx) return;
    const r = cv.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    cv.width = r.width * dpr;
    cv.height = r.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    let seed = 7;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const W = r.width, H = r.height;
    const parts = Array.from({ length: Math.round(Math.min(140, Math.max(70, W / 6))) }, () => ({
      x: W / 2 + (rnd() - 0.5) * 140, y: 150, vx: (rnd() - 0.5) * 10, vy: -rnd() * 9 - 3,
      w: 5 + rnd() * 5, h: 8 + rnd() * 6, a: rnd() * 6, va: (rnd() - 0.5) * 0.3, c: COLOURS[Math.floor(rnd() * COLOURS.length)], life: 0,
    }));
    let raf = 0;
    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      let alive = 0;
      for (const p of parts) {
        p.life++; p.vy += 0.18; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.a += p.va;
        if (p.y > H + 20 || p.life > 260) continue;
        alive++;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.globalAlpha = Math.max(0, 1 - p.life / 260);
        ctx.fillStyle = p.c!; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      }
      if (alive) raf = requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    };
    const start = window.setTimeout(() => { raf = requestAnimationFrame(tick); }, 200);
    return () => { window.clearTimeout(start); cancelAnimationFrame(raf); };
  }, [play]);
  return <canvas ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 size-full" data-testid="confetti" />;
}

/** The trophy: original artwork in the trophy gold, a soft violet halo behind it. Decorative. */
export function Trophy({ animate, size = 132 }: { animate: boolean; size?: number }) {
  return (
    <div className="relative mx-auto grid place-items-center rounded-full" style={{ width: size, height: size, background: "radial-gradient(circle, color-mix(in srgb, var(--violet) 14%, transparent) 0 60%, transparent 61%)" }} aria-hidden="true">
      <svg viewBox="0 0 100 100" style={{ width: size * 0.73, height: size * 0.73 }} className={animate ? "trophy-pop" : undefined}>
        <path d="M28 22h44v14c0 15-10 26-22 26S28 51 28 36z" fill="#e9a81b" />
        <path d="M50 22h22v14c0 15-10 26-22 26z" fill="#c98a0c" opacity=".55" />
        <path d="M28 28H17c0 12 6 19 14 20M72 28h11c0 12-6 19-14 20" fill="none" stroke="#e9a81b" strokeWidth="5" strokeLinecap="round" />
        <rect x="45" y="61" width="10" height="12" fill="#c98a0c" />
        <rect x="33" y="73" width="34" height="9" rx="3" fill="#e9a81b" />
        <rect x="29" y="81" width="42" height="7" rx="3" fill="#b7791f" />
        <path d="M50 30l3.5 7.2 7.9 1.1-5.7 5.6 1.4 7.9L50 48.1l-7.1 3.7 1.4-7.9-5.7-5.6 7.9-1.1z" fill="#fff8e1" />
        {animate ? <path className="trophy-shine" d="M33 26h6l-9 30h-4z" fill="#fff" opacity="0" /> : null}
      </svg>
    </div>
  );
}
