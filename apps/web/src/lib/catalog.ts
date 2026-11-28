import "server-only";
import { serverGet } from "./server-api";
import { list, paged, toCategory, toCourseCard, toCourseDetail, toInstructor, toReviewSummary, obj } from "./normalize";
import type { CatalogueFacets, Category, CourseCard, CourseDetail, InstructorSummary, Paged, ReviewSummary } from "./types";
import { qs } from "./qs";

export async function getCategories(): Promise<Category[]> {
  const r = await serverGet("/categories");
  return r.ok ? list(r.data, "categories").map(toCategory) : [];
}

export async function getCourses(query: Record<string, string | string[] | number | undefined>): Promise<Paged<CourseCard> & { ok: boolean; facets: CatalogueFacets | null }> {
  const r = await serverGet(`/courses${qs(query)}`);
  if (!r.ok) return { ok: false, items: [], total: 0, page: 1, pageSize: 12, facets: null };
  const f = (r.data as { facets?: CatalogueFacets } | null)?.facets;
  const facets = f && typeof f === "object" ? { category: f.category ?? {}, level: f.level ?? {}, price: { free: f.price?.free ?? 0, paid: f.price?.paid ?? 0 }, onSale: f.onSale ?? 0 } : null;
  return { ok: true, ...paged(r.data, toCourseCard, "courses"), facets };
}

export async function getCourse(slug: string): Promise<CourseDetail | null> {
  const r = await serverGet(`/courses/${encodeURIComponent(slug)}`);
  return r.ok ? toCourseDetail(r.data) : null;
}

export async function getReviews(slug: string, fallback: { ratingAvg: number; ratingCount: number }): Promise<ReviewSummary> {
  const r = await serverGet(`/courses/${encodeURIComponent(slug)}/reviews`);
  return toReviewSummary(r.ok ? r.data : [], fallback);
}

export async function getInstructor(id: string): Promise<{ instructor: InstructorSummary; courses: CourseCard[] } | null> {
  const r = await serverGet(`/instructors/${encodeURIComponent(id)}`);
  if (!r.ok) return null;
  const o = obj(r.data);
  const base = obj(o.instructor ?? o);
  return { instructor: toInstructor(base), courses: list(o.courses ?? base.courses).map(toCourseCard) };
}

/** Approved instructors with published courses and correct per-instructor counts (never derive these from course lists). */
export async function getFeaturedInstructors(limit = 3): Promise<InstructorSummary[]> {
  const r = await serverGet(`/instructors/featured${qs({ limit })}`);
  return r.ok ? list(r.data).map(toInstructor) : [];
}

export interface DealsSummary {
  onSaleCount: number;
  maxPercentOff: number;
  promotions: { id: string; name: string; percentOff: number; endsAt: string; scope: "all" | "categories" | "courses" }[];
}

/** What is on sale right now (banner, Deals link, /deals). Null when the API is unreachable. */
export async function getDeals(): Promise<DealsSummary | null> {
  const r = await serverGet("/deals");
  if (!r.ok) return null;
  const o = obj(r.data);
  return {
    onSaleCount: Number(o.onSaleCount ?? 0),
    maxPercentOff: Number(o.maxPercentOff ?? 0),
    promotions: list(o.promotions).map((p) => {
      const x = obj(p);
      return { id: String(x.id), name: String(x.name ?? "Sale"), percentOff: Number(x.percentOff ?? 0), endsAt: String(x.endsAt), scope: (x.scope as DealsSummary["promotions"][number]["scope"]) ?? "all" };
    }),
  };
}

/** Public marketplace terms (revenue share, price range). Null when the API is unreachable. */
export async function getTerms(): Promise<{ instructorSharePercent: number; minCents: number; maxCents: number } | null> {
  const r = await serverGet("/platform/terms");
  if (!r.ok) return null;
  const o = obj(r.data);
  const p = obj(o.pricing);
  return { instructorSharePercent: Number(o.instructorSharePercent ?? 80), minCents: Number(p.minCents ?? 499), maxCents: Number(p.maxCents ?? 99999) };
}

/** Homepage featured places (docs/HOMEPAGE_ROTATION.md): one disjoint queue per place, fresh for every page view. */
export interface HomeFeatured { ok: boolean; enabled: boolean; intervals: { hero: number; start: number; side: number }; hero: CourseCard[]; start: CourseCard[]; side: CourseCard[][] }
export async function getHomeFeatured(): Promise<HomeFeatured> {
  const r = await serverGet("/home/featured");
  const empty: HomeFeatured = { ok: false, enabled: false, intervals: { hero: 8, start: 10, side: 9 }, hero: [], start: [], side: [] };
  if (!r.ok) return empty;
  const o = obj(r.data);
  const iv = obj(o.intervals);
  const n = (v: unknown, d: number) => (typeof v === "number" && v >= 4 ? v : d);
  return {
    ok: true,
    enabled: o.enabled === true,
    intervals: { hero: n(iv.hero, 8), start: n(iv.start, 10), side: n(iv.side, 9) },
    hero: list(o.hero).map(toCourseCard),
    start: list(o.start).map(toCourseCard),
    side: list(o.side).map((pair) => list(pair).map(toCourseCard)).filter((p) => p.length === 2),
  };
}
