/**
 * Homepage course rotation (owner 2026-11-28; docs/HOMEPAGE_ROTATION.md). Pure selection logic, no I/O.
 *
 * Three featured places share one eligible pool and never show the same course at the same time: each place gets its
 * own disjoint queue, and the browser cycles inside that queue. Order comes from a seeded, weighted shuffle (fresh seed
 * per page view, so refreshes and return visits differ) with a fairness weight that favours courses shown less often.
 */

export type RotationSection = 'hero' | 'start' | 'side';

export interface RotationSettings {
  enabled: boolean;
  /** Seconds between rotations, per place. */
  intervals: Record<RotationSection, number>;
  includeComingSoon: boolean;
  /** 'all' = every listed course joins automatically; otherwise only the listed course ids. */
  eligible: 'all' | string[];
  /** Never featured. */
  excluded: string[];
  /** Shown first in their place until `until` (ISO date), if given. */
  pins: { courseId: string; section: RotationSection; until?: string | null }[];
  /** Target share of free courses in the hero and side places (0–100). */
  freeSharePct: number;
}

export const DEFAULT_ROTATION: RotationSettings = {
  enabled: true,
  intervals: { hero: 8, start: 10, side: 9 },
  includeComingSoon: true,
  eligible: 'all',
  excluded: [],
  pins: [],
  freeSharePct: 50,
};

/** Categories whose beginner courses suit "Start here" even when paid (learner levels: docs/COURSE_STANDARD.md §1a). */
export const START_CATEGORIES = ['ai-for-everyone', 'ai-foundations', 'developer-tools'];

export const QUEUE = { hero: 5, start: 4, sidePairs: 3 } as const;

export interface PoolCourse {
  id: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  priceCents: number;
  comingSoon: boolean;
  categorySlug: string | null;
}

export interface RotationResult<T> {
  hero: T[];
  start: T[];
  /** Pairs of courses for the two small cards; a pair rotates as one. */
  side: T[][];
}

/** Mulberry32: small, fast, deterministic. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function seedFrom(text: string) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
  return h >>> 0;
}

/** Weighted random order (Efraimidis–Spirakis): key = u^(1/w), highest first. */
export function weightedShuffle<T>(items: T[], weight: (t: T) => number, rand: () => number): T[] {
  return items
    .map((t) => ({ t, k: Math.pow(Math.max(rand(), 1e-12), 1 / Math.max(weight(t), 1e-6)) }))
    .sort((a, b) => b.k - a.k)
    .map((x) => x.t);
}

/** Fair exposure: a course shown less than average gets more weight (1 at average, up to 3 when never shown). */
export function fairWeight(shows: number, mean: number) {
  if (mean <= 0) return 1;
  return Math.min(3, Math.max(0.34, (mean + 1) / (shows + 1)));
}

export const beginnerFriendly = (c: PoolCourse) =>
  c.level === 'beginner' && (c.priceCents === 0 || (c.categorySlug !== null && START_CATEGORIES.includes(c.categorySlug)));

export function eligiblePool<T extends PoolCourse>(courses: T[], s: RotationSettings): T[] {
  return courses.filter((c) =>
    (s.includeComingSoon || !c.comingSoon) &&
    !s.excluded.includes(c.id) &&
    (s.eligible === 'all' || s.eligible.includes(c.id)));
}

/** Take up to n, alternating free/paid toward the target share, alternating published/coming soon, avoiding
 *  the same category twice in a row where possible. */
function balancedTake<T extends PoolCourse>(ordered: T[], n: number, freeSharePct: number): T[] {
  const left = [...ordered];
  const out: T[] = [];
  while (out.length < n && left.length) {
    const frees = out.filter((c) => c.priceCents === 0).length;
    const wantFree = out.length === 0 ? freeSharePct >= 50 : frees / out.length < freeSharePct / 100;
    const prev = out[out.length - 1];
    // Price balance matters most, then mixing published with coming soon, then category variety.
    const score = (c: T) => ((c.priceCents === 0) === wantFree ? 0 : 2);
    const pick = (c: T) => score(c) + (prev && c.comingSoon === prev.comingSoon ? 1 : 0) + (prev && c.categorySlug && c.categorySlug === prev.categorySlug ? 1 : 0);
    let best = 0;
    for (let i = 1; i < left.length; i++) if (pick(left[i]!) < pick(left[best]!)) best = i;
    out.push(left.splice(best, 1)[0]!);
  }
  return out;
}

export function selectRotation<T extends PoolCourse>(
  courses: T[],
  settings: RotationSettings,
  opts: { seed: number; now?: Date; shows?: Map<string, number> },
): RotationResult<T> {
  const now = opts.now ?? new Date();
  const pool = eligiblePool(courses, settings);
  const rand = rng(opts.seed);
  const shows = opts.shows ?? new Map<string, number>();
  const mean = pool.length ? pool.reduce((n, c) => n + (shows.get(c.id) ?? 0), 0) / pool.length : 0;
  let order = weightedShuffle(pool, (c) => fairWeight(shows.get(c.id) ?? 0, mean), rand);

  const used = new Set<string>();
  const take = (c: T) => { used.add(c.id); return c; };
  // Pins first, so no other place can take a pinned course.
  const livePins = settings.pins.filter((p) => !p.until || new Date(p.until) > now);
  const pinnedIn: Record<RotationSection, T[]> = { hero: [], start: [], side: [] };
  for (const p of livePins) {
    const c = pool.find((x) => x.id === p.courseId);
    if (c && !used.has(c.id)) pinnedIn[p.section].push(take(c));
  }

  // Start here: "Our pick to start with" prefers a published beginner course people can start today.
  const start = [...pinnedIn.start];
  const startFriendly = order.filter((c) => !used.has(c.id) && beginnerFriendly(c));
  for (const c of [...startFriendly.filter((c) => !c.comingSoon), ...startFriendly.filter((c) => c.comingSoon)]) {
    if (start.length >= QUEUE.start) break;
    if (!used.has(c.id)) start.push(take(c));
  }

  // Hero: any level, balanced free/paid and published/coming soon. It takes a fair share of what is left, so the side
  // cards still get a turn with every kind of course.
  order = order.filter((c) => !used.has(c.id));
  const hero = [...pinnedIn.hero];
  const heroRoom = Math.max(0, Math.min(QUEUE.hero - hero.length, Math.ceil(order.length / 2)));
  for (const c of balancedTake(order, heroRoom, settings.freeSharePct)) hero.push(take(c));

  // Side cards (part of Start here): beginner-friendly first, then beginner level, then the rest; balanced.
  order = order.filter((c) => !used.has(c.id));
  const sideFlat = [...pinnedIn.side];
  const sideCandidates = [
    ...order.filter((c) => beginnerFriendly(c)),
    ...order.filter((c) => !beginnerFriendly(c) && c.level === 'beginner'),
    ...order.filter((c) => c.level !== 'beginner'),
  ];
  for (const c of balancedTake(sideCandidates, QUEUE.sidePairs * 2 - sideFlat.length, settings.freeSharePct)) sideFlat.push(take(c));
  const side: T[][] = [];
  for (let i = 0; i + 1 < sideFlat.length; i += 2) side.push([sideFlat[i]!, sideFlat[i + 1]!]);

  return { hero, start, side };
}
