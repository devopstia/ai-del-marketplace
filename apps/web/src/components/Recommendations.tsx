"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, ChevronLeft, ChevronRight, PlayCircle, ShoppingCart } from "lucide-react";
import { ApiError, api, errMsg } from "@/lib/api";
import { addGuest, guestCart } from "@/lib/guest-cart";
import { hours, levelLabel, plural } from "@/lib/format";
import { courseBy } from "@/lib/brand";
import { fetchRecommendations, trackRec, type RecLocation } from "@/lib/recommendations";
import type { RelatedCourse } from "@/lib/types";
import { CourseCover } from "./CourseCover";
import { Price } from "./CourseViews";
import { RatingInline } from "./Stars";
import { useAuth } from "./AuthProvider";
import { useToast } from "./Toast";

const HEADINGS: Record<RecLocation, [string, string]> = {
  course: ["You may also like", "Where this course leads, and what pairs well with it."],
  cart: ["Complement your learning", "Courses that pair well with what’s in your cart."],
  confirmation: ["Continue your learning journey", "Good next steps after the courses you just got."],
  student: ["Recommended for you", "Based on the courses you’re taking."],
  completion: ["What to learn next", "You’ve reached the end of this course. These build on it."],
  module: ["Explore this topic further", "This module comes from a full course that goes deeper."],
};
const NEW_FOR_DAYS = 30;
/** Cards per view by the section's own width, never more columns than cards (no empty slots). */
const COLS: Record<number, string> = {
  1: "auto-cols-[minmax(0,22rem)]",
  2: "auto-cols-[82%] @lg:auto-cols-[calc((100%-1rem)/2)]",
  3: "auto-cols-[82%] @lg:auto-cols-[calc((100%-1rem)/2)] @3xl:auto-cols-[calc((100%-2rem)/3)]",
  4: "auto-cols-[82%] @lg:auto-cols-[calc((100%-1rem)/2)] @3xl:auto-cols-[calc((100%-2rem)/3)] @6xl:auto-cols-[calc((100%-3rem)/4)]",
};
const isNew = (d?: string | null) => !!d && Date.now() - new Date(d).getTime() < NEW_FOR_DAYS * 86400_000;

/**
 * Course recommendations (owner 2026-11-28, design B "Learning path"; docs/COURSE_PLATFORM_REFERENCE.md ›
 * Recommendations). One component for every place: `section` = the course cards on a thin line, each labelled with how
 * it connects ("Next step", "Also on Azure", "Free warm-up"), arrows on desktop and swipe on phones; `compact` = rows
 * for side panels. Real data only; renders nothing when there's nothing relevant. Never inside a video, never a pop-up.
 */
export function Recommendations({ location, sourceIds = [], sectionId, initial, variant = "section", title, intro, className = "", onAdded, fallback = null, bare = false, linkLabel = "View course" }: {
  location: RecLocation;
  sourceIds?: string[];
  sectionId?: string;
  /** Server-rendered first list (course page); refined in the browser with the guest cart. */
  initial?: RelatedCourse[];
  variant?: "section" | "compact";
  title?: string;
  intro?: string;
  className?: string;
  /** A course was added to the cart from here (the cart page reloads its list). */
  onAdded?: (courseId: string) => void;
  /** Shown instead when, once loaded, there is nothing relevant to recommend. */
  fallback?: React.ReactNode;
  /** compact only: no panel of its own (it sits inside another card, e.g. the completion celebration). */
  bare?: boolean;
  /** compact only: the course link's text ("Explore course" at the end of a course). */
  linkLabel?: string;
}) {
  const { me, loading } = useAuth();
  const [items, setItems] = useState<RelatedCourse[] | null>(initial ?? null);
  const key = sourceIds.join(",");
  useEffect(() => {
    if (loading) return;
    let live = true;
    fetchRecommendations(location, { courseIds: key ? key.split(",") : [], sectionId, withGuestCart: !me }).then((r) => { if (live) setItems(r); }).catch(() => { if (live) setItems((cur) => cur ?? []); });
    return () => { live = false; };
  }, [location, key, sectionId, me, loading]);

  const box = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = box.current;
    if (!el || !items?.length) return;
    const io = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      for (const r of items) trackRec({ kind: "impression", location, courseId: r.id, sourceCourseId: sourceIds[0] ?? null, relation: r.relation, label: r.label });
      io.disconnect();
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once per list
  }, [items, location]);

  if (!items) return null;
  if (!items.length) return <>{fallback}</>;
  const [h, sub] = HEADINGS[location];
  const heading = title ?? h;
  const lead = intro ?? sub;
  const click = (r: RelatedCourse) => trackRec({ kind: "click", location, courseId: r.id, sourceCourseId: sourceIds[0] ?? null, relation: r.relation, label: r.label });
  const added = (r: RelatedCourse) => { trackRec({ kind: "add_to_cart", location, courseId: r.id, sourceCourseId: sourceIds[0] ?? null, relation: r.relation, label: r.label }); onAdded?.(r.id); };

  if (variant === "compact") {
    return (
      <section ref={box} aria-labelledby={`rec-${location}-h`} className={`${bare ? "" : "rounded-panel border border-line bg-surface p-4 sm:p-5"} ${className}`} data-testid={`recs-${location}`}>
        <h2 id={`rec-${location}-h`} className="font-display text-base font-bold text-ink">{heading}</h2>
        {lead ? <p className="mt-1 text-sm text-ink-2">{lead}</p> : null}
        <ul className="mt-3 divide-y divide-line">
          {items.map((r) => (
            <li key={r.id} className="flex items-start gap-3 py-3 first:pt-1 last:pb-0" data-testid="rec-item">
              <Link href={`/courses/${r.slug}`} className="w-24 shrink-0 sm:w-28" tabIndex={-1} aria-hidden="true" onClick={() => click(r)}>
                <CourseCover slug={r.slug} title={r.title} thumbnailUrl={r.coverUrl} size="sm" />
              </Link>
              <div className="min-w-0 flex-1">
                {r.labelText ? <p className="text-xs font-bold text-violet">{r.labelText}</p> : null}
                <Link href={`/courses/${r.slug}`} className="line-clamp-2 font-display text-sm font-bold leading-snug text-ink hover:text-violet" onClick={() => click(r)}>{r.title}</Link>
                {r.reason ? <p className="mt-0.5 line-clamp-2 text-[0.82rem] text-ink-2">{r.reason}</p> : null}
                <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                  {r.owned ? (
                    <Link href={`/learn/${r.slug}`} className="link inline-flex items-center gap-1 text-sm" onClick={() => click(r)}><PlayCircle className="size-4" />Continue learning</Link>
                  ) : (
                    <>
                      <Price cents={r.priceCents} listCents={r.listPriceCents} currency={r.currency} className="text-sm" />
                      <Link href={`/courses/${r.slug}`} className="link inline-flex items-center gap-1 text-sm" aria-label={linkLabel === "View course" ? `View ${r.title}` : `${linkLabel}: ${r.title}`} onClick={() => click(r)}>{linkLabel}<ArrowRight className="size-4" /></Link>
                    </>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    );
  }
  return <PathRow box={box} location={location} heading={heading} lead={lead} items={items} className={className} onClick={click} onAdded={added} />;
}

function PathRow({ box, location, heading, lead, items, className, onClick, onAdded }: {
  box: React.RefObject<HTMLElement | null>; location: RecLocation; heading: string; lead: string; items: RelatedCourse[]; className: string;
  onClick: (r: RelatedCourse) => void; onAdded: (r: RelatedCourse) => void;
}) {
  const row = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: true });
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const update = () => setEdges({ start: el.scrollLeft <= 2, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 2 });
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => { el.removeEventListener("scroll", update); ro.disconnect(); };
  }, [items]);
  const scroll = (d: 1 | -1) => row.current?.scrollBy({ left: d * row.current.clientWidth * 0.85, behavior: "smooth" });
  const id = `rec-${location}-h`;
  return (
    <section ref={box} aria-labelledby={id} className={className} data-testid={`recs-${location}`}>
      <div className="flex items-end justify-between gap-4">
        <div className="min-w-0">
          <h2 id={id} className="font-display text-2xl font-extrabold">{heading}</h2>
          {lead ? <p className="mt-1 max-w-2xl text-ink-2">{lead}</p> : null}
        </div>
        {edges.start && edges.end ? null : (
          <div className="hidden shrink-0 gap-2 sm:flex">
            <button type="button" className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink hover:border-violet hover:text-violet disabled:opacity-40" onClick={() => scroll(-1)} disabled={edges.start} aria-label="Previous courses"><ChevronLeft className="size-5" /></button>
            <button type="button" className="grid size-10 place-items-center rounded-full border border-line bg-surface text-ink hover:border-violet hover:text-violet disabled:opacity-40" onClick={() => scroll(1)} disabled={edges.end} aria-label="More courses"><ChevronRight className="size-5" /></button>
          </div>
        )}
      </div>
      <div className="@container relative mt-5">
        {/* The path: a thin line the steps sit on. */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[11px] h-0.5 rounded-full bg-gradient-to-r from-violet/60 via-cyan/50 to-transparent" />
        <ul ref={row} className={`-mx-1 grid snap-x snap-mandatory grid-flow-col gap-4 overflow-x-auto px-1 pb-2 pt-0 [scrollbar-width:thin] ${COLS[Math.min(items.length, 4)]}`} data-testid="rec-row">
          {items.map((r) => <PathCard key={r.id} r={r} onClick={onClick} onAdded={onAdded} />)}
        </ul>
      </div>
    </section>
  );
}

function PathCard({ r, onClick, onAdded }: { r: RelatedCourse; onClick: (r: RelatedCourse) => void; onAdded: (r: RelatedCourse) => void }) {
  const c = r.card;
  const free = r.priceCents === 0;
  return (
    <li className="flex min-w-0 snap-start flex-col pt-0" data-testid="rec-item">
      <p className="relative flex h-6 items-center gap-2 text-[0.82rem] font-bold text-violet">
        <span aria-hidden="true" className="size-3.5 shrink-0 rounded-full border-[3px] border-violet bg-paper" />
        <span className="truncate">{r.labelText || "Pairs well"}</span>
      </p>
      <article className="group mt-3 flex flex-1 flex-col overflow-hidden rounded-panel border border-line bg-surface transition duration-200 hover:-translate-y-0.5 hover:border-violet/50 motion-reduce:transform-none">
        <Link href={`/courses/${r.slug}`} tabIndex={-1} aria-hidden="true" onClick={() => onClick(r)}>
          <CourseCover slug={r.slug} title={r.title} category={c.category?.name} thumbnailUrl={r.coverUrl} className="!rounded-none" />
        </Link>
        <div className="flex flex-1 flex-col p-4">
          <p className="flex flex-wrap items-center gap-1.5 text-xs font-bold">
            {free ? <span className="rounded-full bg-mint-soft px-2 py-0.5 text-mint">Free</span> : null}
            <span className="rounded-full bg-surface-2 px-2 py-0.5 text-ink-2">{levelLabel[c.level] ?? c.level}</span>
            {c.sale ? <span className="rounded-full bg-rose-soft px-2 py-0.5 text-rose">−{c.sale.percentOff}%</span> : null}
            {!c.ratingCount && isNew(c.publishedAt) ? <span className="rounded-full bg-cyan-soft px-2 py-0.5 text-cyan-ink">New</span> : null}
          </p>
          <Link href={`/courses/${r.slug}`} className="mt-2 line-clamp-2 font-display font-bold leading-snug text-ink hover:text-violet" onClick={() => onClick(r)}>{r.title}</Link>
          {r.reason || r.subtitle ? <p className="mt-1.5 line-clamp-2 text-sm text-ink-2">{r.reason || r.subtitle}</p> : null}
          <p className="mt-2 text-[0.82rem] text-muted">
            {courseBy(c.instructor)}{c.totalDurationSec ? ` · ${hours(c.totalDurationSec)}` : ""}{c.lectureCount ? ` · ${plural(c.lectureCount, "lesson")}` : ""}
          </p>
          {c.ratingCount ? <div className="mt-1"><RatingInline avg={c.ratingAvg} count={c.ratingCount} /></div> : null}
          <div className="h-4 flex-none" aria-hidden="true" />
          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
            {r.owned ? (
              <>
                <span className="inline-flex items-center gap-1 text-sm text-mint"><Check className="size-4" />You own it</span>
                <Link href={`/learn/${r.slug}`} className="btn btn-primary btn-sm" onClick={() => onClick(r)} data-testid="rec-continue"><PlayCircle className="size-4" />Continue learning</Link>
              </>
            ) : (
              <>
                <Price cents={r.priceCents} listCents={r.listPriceCents} currency={r.currency} className="text-[1.05rem]" />
                <span className="flex items-center gap-1.5">
                  {free ? null : <AddToCart r={r} onAdded={onAdded} />}
                  <Link href={`/courses/${r.slug}`} className="btn btn-primary btn-sm" onClick={() => onClick(r)}>{free ? "Start free" : "View course"}</Link>
                </span>
              </>
            )}
          </div>
        </div>
      </article>
    </li>
  );
}

/** Adds to the cart (the account's, or the guest cart in this browser); never automatic. */
function AddToCart({ r, onAdded }: { r: RelatedCourse; onAdded: (r: RelatedCourse) => void }) {
  const { me, refreshCart } = useAuth();
  const toast = useToast();
  const [state, setState] = useState<"idle" | "busy" | "in">("idle");
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the guest cart lives in this browser
    if (!me && guestCart().includes(r.id)) setState("in");
  }, [me, r.id]);
  if (state === "in") return <Link href="/cart" className="btn btn-outline btn-sm" aria-label={`${r.title} is in your cart`}><Check className="size-4" />In cart</Link>;
  return (
    <button type="button" className="btn btn-outline btn-sm !px-2.5" aria-label={`Add ${r.title} to cart`} title="Add to cart" disabled={state === "busy"} data-testid="rec-add"
      onClick={async () => {
        setState("busy");
        try {
          if (me) await api("/cart", { method: "POST", body: { courseId: r.id } });
          else addGuest(r.id);
        } catch (e) {
          if (!(e instanceof ApiError && e.status === 409)) { toast("error", errMsg(e)); setState("idle"); return; }
        }
        setState("in");
        void refreshCart();
        onAdded(r);
        toast("ok", `${r.title} added to your cart.`);
      }}>
      <ShoppingCart className="size-4" />
    </button>
  );
}
