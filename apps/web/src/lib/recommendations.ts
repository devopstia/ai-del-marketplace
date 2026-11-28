"use client";
/**
 * Course recommendations on the web (owner 2026-11-28; docs/COURSE_PLATFORM_REFERENCE.md › Recommendations).
 * Fetching (GET /recommendations, with the guest cart) and privacy-conscious analytics: impressions once per page view,
 * clicks and add-to-cart, batched to POST /recommendations/events. The only browser id is a random value kept in
 * localStorage (hashed on the server); no third-party scripts.
 */
import { api } from "./api";
import { guestCart } from "./guest-cart";
import { list, toRelatedCourse } from "./normalize";
import type { RelatedCourse } from "./types";

export type RecLocation = "course" | "cart" | "confirmation" | "student" | "completion" | "module";

/** Relationship labels an admin or instructor can set ("" = worked out automatically). */
export const REC_LABELS: { key: string; text: string }[] = [
  { key: "", text: "Automatic" },
  { key: "next", text: "Next step" },
  { key: "other-cloud", text: "Same course on another cloud" },
  { key: "warm-up", text: "Warm-up" },
  { key: "tools", text: "Tool skills" },
  { key: "complements", text: "Pairs well" },
  { key: "explore", text: "Explore this topic further" },
];

export async function fetchRecommendations(location: RecLocation, opts: { courseIds?: string[]; sectionId?: string; withGuestCart?: boolean } = {}): Promise<RelatedCourse[]> {
  const q = new URLSearchParams({ location });
  const ids = opts.courseIds ?? [];
  if (ids.length === 1) q.set("courseId", ids[0]!);
  else if (ids.length) q.set("courseIds", ids.join(","));
  if (opts.sectionId) q.set("sectionId", opts.sectionId);
  if (opts.withGuestCart) { const c = guestCart(); if (c.length) q.set("cart", c.join(",")); }
  const r = await api(`/recommendations?${q}`);
  return list(r, "items").map(toRelatedCourse).filter((x) => x.slug);
}

const SID_KEY = "del-rec-id";
function sid(): string | undefined {
  try {
    let v = localStorage.getItem(SID_KEY);
    if (!v) {
      const b = new Uint8Array(18);
      crypto.getRandomValues(b);
      v = btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
      localStorage.setItem(SID_KEY, v);
    }
    return v;
  } catch { return undefined; }
}

interface RecEvent { kind: "impression" | "click" | "add_to_cart"; location: RecLocation; courseId: string; sourceCourseId?: string | null; relation: "manual" | "auto"; label?: string }
const queue: RecEvent[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
/** Impressions are counted once per page view (this set lives until the next full navigation). */
const seen = new Set<string>();

function flush() {
  timer = null;
  const batch = queue.splice(0, 20);
  if (!batch.length) return;
  void api("/recommendations/events", { method: "POST", body: { sid: sid(), events: batch } }).catch(() => { /* analytics never break the page */ });
  if (queue.length) timer = setTimeout(flush, 500);
}

export function trackRec(e: RecEvent) {
  if (e.kind === "impression") {
    const k = `${location.pathname}|${e.location}|${e.courseId}`;
    if (seen.has(k)) return;
    seen.add(k);
  }
  queue.push({ ...e, label: e.label?.slice(0, 20) });
  if (e.kind !== "impression") return flush();
  if (!timer) timer = setTimeout(flush, 1500);
}
