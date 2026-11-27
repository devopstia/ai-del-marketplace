import { Injectable, Logger } from '@nestjs/common';
import { createHmac } from 'node:crypto';
import { hasAccess } from '../access/access';
import { cardInclude, toCard } from '../catalogue/course-card';
import { AuditService } from '../common/audit.service';
import type { Actor, AuthUser } from '../common/auth-context';
import { badRequest, notFound } from '../common/errors';
import { PrismaService } from '../common/prisma.service';
import { SalePricingService } from '../common/sale-pricing';
import { env } from '../config/env';
import { MediaService } from '../media/media.service';
import { type CourseMeta, type RecLabel, REC_LABELS, cloudOf, labelText, scorePair } from './recommend-score';

/**
 * Course recommendations (owner 2026-11-28; docs/COURSE_PLATFORM_REFERENCE.md › Recommendations). One engine for every
 * place a recommendation appears. Hybrid: the course's manual relations first (admin/instructor order, label, reason),
 * then automatic matches scored from course metadata (recommend-score.ts) above a minimum score. The ranking per course
 * is cached and rebuilt when the published catalogue, the relations or the settings change; prices, ownership and the
 * cart are applied per request after the cache, so they are always current.
 */

export const REC_LOCATIONS = ['course', 'cart', 'confirmation', 'student', 'completion', 'module'] as const;
export type RecLocation = (typeof REC_LOCATIONS)[number];

export interface RecSettings {
  enabled: boolean;
  automatic: boolean;
  /** Automatic matches below this score are never shown (nothing irrelevant just to fill space). */
  minScore: number;
  /** A purchase is credited to a recommendation click this many days back at most. */
  attributionDays: number;
  /** Courses never recommended anywhere. */
  excluded: string[];
  locations: Record<RecLocation, { enabled: boolean; max: number }>;
}

export const DEFAULT_REC_SETTINGS: RecSettings = {
  enabled: true,
  automatic: true,
  minScore: 4,
  attributionDays: 7,
  excluded: [],
  locations: {
    course: { enabled: true, max: 4 },
    cart: { enabled: true, max: 3 },
    confirmation: { enabled: true, max: 3 },
    student: { enabled: true, max: 3 },
    completion: { enabled: true, max: 3 },
    module: { enabled: true, max: 1 },
  },
};
export const LOCATION_MAX = 6;
const SETTINGS_KEY = 'recommendations';

/** Merge stored settings over the defaults, clamping every number. Pure: unit-tested. */
export function mergeRecSettings(raw: unknown): RecSettings {
  const o = (raw && typeof raw === 'object' ? raw : {}) as Partial<RecSettings>;
  const num = (v: unknown, d: number, lo: number, hi: number) => (typeof v === 'number' && Number.isFinite(v) ? Math.min(hi, Math.max(lo, Math.round(v))) : d);
  const locations = {} as RecSettings['locations'];
  for (const l of REC_LOCATIONS) {
    const d = DEFAULT_REC_SETTINGS.locations[l];
    const v = (o.locations as Record<string, { enabled?: unknown; max?: unknown }> | undefined)?.[l] ?? {};
    locations[l] = { enabled: typeof v.enabled === 'boolean' ? v.enabled : d.enabled, max: num(v.max, d.max, 1, LOCATION_MAX) };
  }
  return {
    enabled: typeof o.enabled === 'boolean' ? o.enabled : DEFAULT_REC_SETTINGS.enabled,
    automatic: typeof o.automatic === 'boolean' ? o.automatic : DEFAULT_REC_SETTINGS.automatic,
    minScore: num(o.minScore, DEFAULT_REC_SETTINGS.minScore, 1, 30),
    attributionDays: num(o.attributionDays, DEFAULT_REC_SETTINGS.attributionDays, 1, 30),
    excluded: Array.isArray(o.excluded) ? [...new Set(o.excluded.filter((x): x is string => typeof x === 'string'))] : [],
    locations,
  };
}

interface Ranked { courseId: string; relation: 'manual' | 'auto'; label: RecLabel; cloud?: string; reason: string; score: number; reasons: string[] }

interface Snapshot {
  sig: string;
  meta: Map<string, CourseMeta & { title: string }>;
  manual: Map<string, { courseId: string; label: string; reason: string }[]>;
  paths: Map<string, [string, number][]>;
  ranked: Map<string, Ranked[]>;
}

export interface RecCard extends ReturnType<typeof toCard> {
  /** Same as thumbnailUrl; kept for the older related-courses components. */
  coverUrl: string | null;
  owned: boolean;
  relation: 'manual' | 'auto';
  label: RecLabel;
  labelText: string;
  reason: string;
}

export interface RecQuery {
  location: RecLocation;
  sourceIds: string[];
  viewer?: AuthUser | null;
  /** Guest cart (course ids kept in the browser). Signed-in carts are read from the database. */
  cartIds?: string[];
  /** `module`: the section the learner just finished. */
  sectionId?: string;
}

const PUBLISHED = { status: 'published' as const, archivedAt: null };

@Injectable()
export class RecommendationsService {
  private readonly log = new Logger('Recommendations');
  private snap: Snapshot | null = null;
  private building: Promise<Snapshot> | null = null;

  constructor(
    private readonly prisma: PrismaService,
    private readonly media: MediaService,
    private readonly pricing: SalePricingService,
    private readonly audit: AuditService,
  ) {}

  // ---------------- settings ----------------
  async settings(): Promise<RecSettings> {
    const row = await this.prisma.platformSetting.findUnique({ where: { key: SETTINGS_KEY } });
    return mergeRecSettings(row?.value);
  }

  async updateSettings(a: Actor, patch: Partial<RecSettings>) {
    const before = await this.settings();
    const next = mergeRecSettings({ ...before, ...patch, locations: { ...before.locations, ...(patch.locations ?? {}) } });
    if (next.excluded.length) {
      const found = await this.prisma.course.count({ where: { id: { in: next.excluded } } });
      if (found !== next.excluded.length) throw badRequest('One of the excluded courses does not exist', 'invalid_course');
    }
    const value = JSON.parse(JSON.stringify(next));
    await this.prisma.platformSetting.upsert({ where: { key: SETTINGS_KEY }, create: { key: SETTINGS_KEY, value }, update: { value } });
    const changed = (Object.keys(next) as (keyof RecSettings)[]).filter((k) => JSON.stringify(before[k]) !== JSON.stringify(next[k]));
    await this.audit.log({ actorId: a.user.id, action: 'recommendations.settings_updated', targetType: 'platform_setting', targetId: SETTINGS_KEY, ip: a.ip, meta: { changed } });
    this.snap = null;
    return next;
  }

  async restoreDefaults(a: Actor) {
    const value = JSON.parse(JSON.stringify(DEFAULT_REC_SETTINGS));
    await this.prisma.platformSetting.upsert({ where: { key: SETTINGS_KEY }, create: { key: SETTINGS_KEY, value }, update: { value } });
    await this.audit.log({ actorId: a.user.id, action: 'recommendations.settings_restored', targetType: 'platform_setting', targetId: SETTINGS_KEY, ip: a.ip });
    this.snap = null;
    return DEFAULT_REC_SETTINGS;
  }

  // ---------------- ranking (cached) ----------------
  /** A cheap fingerprint of everything the ranking depends on: published courses, relations, career paths, settings. */
  private async signature(s: RecSettings): Promise<string> {
    const [c, r, p] = await Promise.all([
      this.prisma.course.aggregate({ where: PUBLISHED, _max: { updatedAt: true }, _count: { _all: true } }),
      this.prisma.courseRelated.aggregate({ _max: { createdAt: true }, _count: { _all: true } }),
      this.prisma.careerPathStep.count({ where: { path: { status: 'published' } } }),
    ]);
    return [c._count._all, c._max.updatedAt?.getTime() ?? 0, r._count._all, r._max.createdAt?.getTime() ?? 0, p, JSON.stringify([s.automatic, s.minScore, s.excluded])].join('|');
  }

  private async snapshot(s: RecSettings): Promise<Snapshot> {
    const sig = await this.signature(s);
    if (this.snap?.sig === sig) return this.snap;
    if (this.building) return this.building;
    this.building = this.build(sig, s).finally(() => { this.building = null; });
    this.snap = await this.building;
    return this.snap;
  }

  /** Drop the cache now (after relation edits); the signature also catches every other change. */
  invalidate() { this.snap = null; }

  private async build(sig: string, s: RecSettings): Promise<Snapshot> {
    const [courses, rel, steps] = await Promise.all([
      this.prisma.course.findMany({ where: PUBLISHED, select: { id: true, title: true, subtitle: true, objectives: true, level: true, priceCents: true, category: { select: { slug: true } } } }),
      this.prisma.courseRelated.findMany({ orderBy: [{ courseId: 'asc' }, { position: 'asc' }], select: { courseId: true, relatedCourseId: true, label: true, reason: true } }),
      this.prisma.careerPathStep.findMany({ where: { path: { status: 'published' } }, select: { pathId: true, courseId: true, position: true } }),
    ]);
    const meta = new Map(courses.map((c) => [c.id, { id: c.id, title: c.title, categorySlug: c.category?.slug ?? null, level: c.level, priceCents: c.priceCents, text: [c.title, c.subtitle, ...c.objectives].join(' \n ') }]));
    const manual = new Map<string, { courseId: string; label: string; reason: string }[]>();
    for (const r of rel) manual.set(r.courseId, [...(manual.get(r.courseId) ?? []), { courseId: r.relatedCourseId, label: r.label, reason: r.reason }]);
    const paths = new Map<string, [string, number][]>();
    for (const st of steps) paths.set(st.courseId, [...(paths.get(st.courseId) ?? []), [st.pathId, st.position]]);
    const excluded = new Set(s.excluded);
    const ranked = new Map<string, Ranked[]>();
    for (const src of meta.values()) {
      const out: Ranked[] = [];
      const seen = new Set<string>([src.id]);
      for (const m of manual.get(src.id) ?? []) {
        const t = meta.get(m.courseId);
        if (!t || excluded.has(t.id) || seen.has(t.id)) continue;
        seen.add(t.id);
        const auto = scorePair(src, t, { paths });
        const label = (REC_LABELS as string[]).includes(m.label) ? (m.label as RecLabel) : auto.label;
        out.push({ courseId: t.id, relation: 'manual', label, cloud: auto.cloud ?? cloudOf(t.text), reason: m.reason, score: auto.score, reasons: ['set by an admin or the instructor', ...auto.reasons] });
      }
      if (s.automatic) {
        const autos: Ranked[] = [];
        for (const t of meta.values()) {
          if (seen.has(t.id) || excluded.has(t.id)) continue;
          const sc = scorePair(src, t, { paths });
          if (sc.score >= s.minScore) autos.push({ courseId: t.id, relation: 'auto', label: sc.label, cloud: sc.cloud, reason: '', score: sc.score, reasons: sc.reasons });
        }
        autos.sort((a, b) => b.score - a.score || meta.get(a.courseId)!.title.localeCompare(meta.get(b.courseId)!.title));
        out.push(...autos);
      }
      ranked.set(src.id, out);
    }
    this.log.log(`ranking rebuilt: ${meta.size} published courses`);
    return { sig, meta, manual, paths, ranked };
  }

  // ---------------- recommending ----------------
  /** Recommendations for one place. Empty when switched off, or when nothing relevant is left after the filters. */
  async recommend(q: RecQuery): Promise<RecCard[]> {
    const s = await this.settings();
    if (!s.enabled || !s.locations[q.location]?.enabled) return [];
    const max = s.locations[q.location].max;
    const snap = await this.snapshot(s);
    const viewerId = q.viewer?.id;
    const [enrolments, cartRows] = await Promise.all([
      viewerId ? this.prisma.enrollment.findMany({ where: { userId: viewerId }, select: { courseId: true, revokedAt: true, accessExpiresAt: true } }) : Promise.resolve([]),
      viewerId ? this.prisma.cartItem.findMany({ where: { userId: viewerId }, select: { courseId: true } }) : Promise.resolve([]),
    ]);
    const owned = new Set(enrolments.filter((e) => hasAccess(e)).map((e) => e.courseId));
    const inCart = new Set([...(q.cartIds ?? []), ...cartRows.map((c) => c.courseId)]);
    let sources = q.sourceIds.filter((id) => snap.meta.has(id) || q.location === 'student' || q.location === 'confirmation');
    if (q.location === 'student') sources = [...owned];
    const exclude = new Set([...q.sourceIds, ...sources, ...inCart]);
    // Discovery places never show what the learner already has; the course page and its end keep it as "Continue learning".
    const hideOwned = q.location !== 'course';

    let picked: Ranked[];
    if (q.location === 'module') picked = await this.forModule(snap, q.sourceIds[0] ?? '', q.sectionId ?? '', s);
    else picked = mergeRankings(sources.map((id) => snap.ranked.get(id) ?? []));
    picked = picked.filter((r) => !exclude.has(r.courseId) && !(hideOwned && owned.has(r.courseId)));
    // Owned courses go last on the course page (never offered for sale; they show "Continue learning").
    picked = [...picked.filter((r) => !owned.has(r.courseId)), ...picked.filter((r) => owned.has(r.courseId))].slice(0, max);
    return this.cards(picked, owned);
  }

  /** The full course a module's lessons come from (lessons shared between courses: the same video). */
  private async forModule(snap: Snapshot, courseId: string, sectionId: string, s: RecSettings): Promise<Ranked[]> {
    const section = await this.prisma.section.findFirst({ where: { id: sectionId, courseId }, select: { lectures: { select: { videoAssetId: true } } } });
    const vids = (section?.lectures ?? []).map((l) => l.videoAssetId).filter((v): v is string => !!v);
    if (vids.length < 2) return [];
    const others = await this.prisma.lecture.groupBy({
      by: ['sectionId'],
      where: { videoAssetId: { in: vids }, section: { course: { ...PUBLISHED, id: { not: courseId } } } },
      _count: { _all: true },
    });
    if (!others.length) return [];
    const secs = await this.prisma.section.findMany({ where: { id: { in: others.map((o) => o.sectionId) } }, select: { id: true, courseId: true } });
    const byCourse = new Map<string, number>();
    for (const o of others) { const c = secs.find((x) => x.id === o.sectionId)?.courseId; if (c) byCourse.set(c, (byCourse.get(c) ?? 0) + o._count._all); }
    const excluded = new Set(s.excluded);
    // Most of this module comes from that course: recommend the full course.
    return [...byCourse.entries()]
      .filter(([c, n]) => n >= Math.ceil(vids.length / 2) && !excluded.has(c) && snap.meta.has(c))
      .sort((a, b) => b[1] - a[1])
      .map(([c, n]) => ({ courseId: c, relation: 'auto' as const, label: 'explore' as RecLabel, reason: '', score: n, reasons: [`${n} of ${vids.length} lessons of this module come from it`] }));
  }

  private async cards(picked: Ranked[], owned: Set<string>): Promise<RecCard[]> {
    if (!picked.length) return [];
    const ids = picked.map((p) => p.courseId);
    const [rows, prices] = await Promise.all([
      this.prisma.course.findMany({ where: { id: { in: ids }, ...PUBLISHED }, include: cardInclude }),
      this.pricing.pricesForIds(ids),
    ]);
    const byId = new Map(rows.map((r) => [r.id, r]));
    return picked.flatMap((p) => {
      const r = byId.get(p.courseId);
      if (!r) return [];
      const card = toCard(r, (k) => this.media.imageUrl(k), prices.get(r.id));
      return [{ ...card, coverUrl: card.thumbnailUrl, owned: owned.has(r.id), relation: p.relation, label: p.label, labelText: labelText(p.label, { cloud: p.cloud, free: card.priceCents === 0 }), reason: p.reason }];
    });
  }

  /** Super Admin preview: what a visitor sees, plus every candidate with its score and reasons (also below the bar). */
  async preview(courseId: string) {
    const s = await this.settings();
    const snap = await this.snapshot(s);
    const src = snap.meta.get(courseId);
    if (!src) {
      const exists = await this.prisma.course.findUnique({ where: { id: courseId }, select: { id: true } });
      if (!exists) throw notFound('Course');
      return { published: false, settings: s, items: [], candidates: [] };
    }
    const items = await this.recommend({ location: 'course', sourceIds: [courseId] });
    const manualIds = new Set((snap.manual.get(courseId) ?? []).map((m) => m.courseId));
    const candidates = [...snap.meta.values()].filter((t) => t.id !== courseId).map((t) => {
      const sc = scorePair(src, t, { paths: snap.paths });
      return { courseId: t.id, title: t.title, score: sc.score, label: sc.label, labelText: labelText(sc.label, { cloud: sc.cloud, free: t.priceCents === 0 }), reasons: sc.reasons, manual: manualIds.has(t.id), excluded: s.excluded.includes(t.id), shown: items.some((i) => i.id === t.id) };
    }).sort((a, b) => Number(b.manual) - Number(a.manual) || b.score - a.score);
    return { published: true, settings: s, items, candidates };
  }

  // ---------------- relations (Super Admin, any course) ----------------
  /** Every course an admin can configure (drafts too, so relations can be ready before publishing). */
  async adminCourses() {
    const rows = await this.prisma.course.findMany({ where: { archivedAt: null }, orderBy: { title: 'asc' }, select: { id: true, slug: true, title: true, status: true, _count: { select: { relatedTo: true } } } });
    return { items: rows.map((r) => ({ id: r.id, slug: r.slug, title: r.title, status: r.status, manual: r._count.relatedTo })) };
  }

  async adminRelations(courseId: string) {
    const c = await this.prisma.course.findUnique({ where: { id: courseId }, select: { id: true, title: true } });
    if (!c) throw notFound('Course');
    const rows = await this.prisma.courseRelated.findMany({ where: { courseId }, orderBy: { position: 'asc' }, select: { label: true, reason: true, relatedCourse: { select: { id: true, slug: true, title: true, status: true } } } });
    const candidates = await this.prisma.course.findMany({ where: { id: { not: courseId }, archivedAt: null, status: 'published' }, orderBy: { title: 'asc' }, select: { id: true, slug: true, title: true } });
    return { course: c, labels: REC_LABELS.map((key) => ({ key, text: labelText(key, {}) })), items: rows.map((r) => ({ courseId: r.relatedCourse.id, slug: r.relatedCourse.slug, title: r.relatedCourse.title, status: r.relatedCourse.status, label: r.label, reason: r.reason })), candidates };
  }

  // ---------------- analytics ----------------
  /** Record impressions, clicks and add-to-cart (batched). Never during support sessions or agent requests. */
  async record(events: RecEventInput[], ctx: { userId?: string | null; sid?: string | null; skip?: boolean }) {
    if (ctx.skip || !events.length) return { recorded: 0 };
    const known = new Set((await this.prisma.course.findMany({ where: { id: { in: [...new Set(events.flatMap((e) => [e.courseId, e.sourceCourseId].filter((x): x is string => !!x)))] } }, select: { id: true } })).map((c) => c.id));
    const sessionHash = ctx.sid ? hashSid(ctx.sid) : null;
    const data = events.filter((e) => known.has(e.courseId)).map((e) => ({
      kind: e.kind, location: e.location, courseId: e.courseId, sourceCourseId: e.sourceCourseId && known.has(e.sourceCourseId) ? e.sourceCourseId : null,
      relation: e.relation, label: e.label ?? '', userId: ctx.userId ?? null, sessionHash,
    }));
    if (data.length) await this.prisma.recommendationEvent.createMany({ data });
    return { recorded: data.length };
  }

  /**
   * Credit an order's lines to the learner's last recommendation click on that course within the window (same account,
   * or the same browser before signing in). One attribution per order line (unique), so a repeated call never double
   * counts. Reads the order; never changes it or anything financial.
   */
  async attributeOrder(orderId: string) {
    const order = await this.prisma.order.findUnique({ where: { id: orderId }, select: { id: true, userId: true, paidAt: true, currency: true, lines: { select: { id: true, courseId: true, priceCents: true } } } });
    if (!order?.paidAt || !order.lines.length) return { attributed: 0 };
    const s = await this.settings();
    const since = new Date(order.paidAt.getTime() - s.attributionDays * 86400_000);
    const sids = (await this.prisma.recommendationEvent.findMany({ where: { userId: order.userId, sessionHash: { not: null }, createdAt: { gte: since } }, distinct: ['sessionHash'], select: { sessionHash: true } })).map((x) => x.sessionHash!);
    const data = [];
    for (const line of order.lines) {
      const click = await this.prisma.recommendationEvent.findFirst({
        where: { kind: 'click', courseId: line.courseId, createdAt: { gte: since, lte: order.paidAt }, OR: [{ userId: order.userId }, ...(sids.length ? [{ sessionHash: { in: sids } }] : [])] },
        orderBy: { createdAt: 'desc' },
      });
      if (click) data.push({ orderLineId: line.id, orderId: order.id, courseId: line.courseId, clickEventId: click.id, location: click.location, sourceCourseId: click.sourceCourseId, relation: click.relation, label: click.label, amountCents: line.priceCents, currency: order.currency });
    }
    if (!data.length) return { attributed: 0 };
    const r = await this.prisma.recommendationAttribution.createMany({ data, skipDuplicates: true });
    return { attributed: r.count };
  }

  /** Super Admin › Course Recommendations › Performance. Real events only; revenue is the attributed lines' paid price. */
  async performance(from: Date, to: Date) {
    const range = { gte: from, lt: to };
    const [byKindLoc, attrs, events] = await Promise.all([
      this.prisma.recommendationEvent.groupBy({ by: ['kind', 'location'], where: { createdAt: range }, _count: { _all: true } }),
      this.prisma.recommendationAttribution.findMany({ where: { createdAt: range }, select: { courseId: true, sourceCourseId: true, location: true, amountCents: true, currency: true, createdAt: true } }),
      this.prisma.recommendationEvent.findMany({ where: { createdAt: range, kind: { in: ['impression', 'click'] } }, select: { kind: true, courseId: true, sourceCourseId: true, location: true, createdAt: true, userId: true } }),
    ]);
    const count = (kind: string, loc?: string) => byKindLoc.filter((g) => g.kind === kind && (!loc || g.location === loc)).reduce((n, g) => n + g._count._all, 0);
    const clickers = events.filter((e) => e.kind === 'click' && e.userId);
    const enrolments = clickers.length ? await this.prisma.enrollment.findMany({ where: { OR: clickers.map((c) => ({ userId: c.userId!, courseId: c.courseId })), createdAt: { gte: from } }, select: { userId: true, courseId: true, createdAt: true } }) : [];
    const s = await this.settings();
    const enrolled = new Set(enrolments.filter((en) => clickers.some((c) => c.userId === en.userId && c.courseId === en.courseId && en.createdAt >= c.createdAt && en.createdAt.getTime() - c.createdAt.getTime() <= s.attributionDays * 86400_000)).map((en) => `${en.userId}:${en.courseId}`));
    const revenue = attrs.reduce((n, a) => n + a.amountCents, 0);
    const totals = { impressions: count('impression'), clicks: count('click'), addToCart: count('add_to_cart'), purchases: attrs.length, revenueCents: revenue, enrollments: enrolled.size };
    // Day series
    const day = (d: Date) => d.toISOString().slice(0, 10);
    const series = new Map<string, { date: string; impressions: number; clicks: number; purchases: number }>();
    for (let t = new Date(from); t < to; t = new Date(t.getTime() + 86400_000)) series.set(day(t), { date: day(t), impressions: 0, clicks: 0, purchases: 0 });
    for (const e of events) { const r = series.get(day(e.createdAt)); if (r) r[e.kind === 'click' ? 'clicks' : 'impressions']++; }
    for (const a of attrs) { const r = series.get(day(a.createdAt)); if (r) r.purchases++; }
    const byLocation = REC_LOCATIONS.map((l) => {
      const la = attrs.filter((a) => a.location === l);
      return { location: l, impressions: count('impression', l), clicks: count('click', l), addToCart: count('add_to_cart', l), purchases: la.length, revenueCents: la.reduce((n, a) => n + a.amountCents, 0) };
    });
    const ids = [...new Set([...events.map((e) => e.courseId), ...events.map((e) => e.sourceCourseId), ...attrs.map((a) => a.courseId), ...attrs.map((a) => a.sourceCourseId)].filter((x): x is string => !!x))];
    const titles = new Map((ids.length ? await this.prisma.course.findMany({ where: { id: { in: ids } }, select: { id: true, title: true } }) : []).map((c) => [c.id, c.title]));
    const agg = (key: (x: { courseId: string; sourceCourseId: string | null }) => string | null) => {
      const m = new Map<string, { impressions: number; clicks: number; purchases: number; revenueCents: number }>();
      const get = (k: string) => m.get(k) ?? (m.set(k, { impressions: 0, clicks: 0, purchases: 0, revenueCents: 0 }), m.get(k)!);
      for (const e of events) { const k = key(e); if (k) get(k)[e.kind === 'click' ? 'clicks' : 'impressions']++; }
      for (const a of attrs) { const k = key(a); if (k) { const r = get(k); r.purchases++; r.revenueCents += a.amountCents; } }
      return m;
    };
    const byCourse = [...agg((x) => x.courseId).entries()].map(([id, v]) => ({ courseId: id, title: titles.get(id) ?? 'Removed course', ...v })).sort((a, b) => b.clicks - a.clicks || b.impressions - a.impressions).slice(0, 20);
    const byRelation = [...agg((x) => (x.sourceCourseId ? `${x.sourceCourseId}>${x.courseId}` : null)).entries()].map(([k, v]) => {
      const [src, dst] = k.split('>') as [string, string];
      return { from: titles.get(src) ?? 'Removed course', to: titles.get(dst) ?? 'Removed course', ...v };
    }).sort((a, b) => b.purchases - a.purchases || b.clicks - a.clicks).slice(0, 20);
    return { from, to, currency: attrs[0]?.currency ?? 'usd', totals, series: [...series.values()], byLocation, byCourse, byRelation };
  }
}

export interface RecEventInput { kind: 'impression' | 'click' | 'add_to_cart'; location: RecLocation; courseId: string; sourceCourseId?: string | null; relation: 'manual' | 'auto'; label?: string }

/** The browser's random recommendation id, hashed with the server secret (never stored raw). */
export function hashSid(sid: string) {
  return createHmac('sha256', env().SESSION_SECRET).update(`rec:${sid}`).digest('hex').slice(0, 40);
}

/** Several sources (cart, enrolments): every manual relation first (source order), then the best automatic scores. Pure. */
export function mergeRankings(lists: Ranked[][]): Ranked[] {
  const seen = new Set<string>();
  const manual = lists.flatMap((l) => l.filter((r) => r.relation === 'manual'));
  const auto = lists.flatMap((l) => l.filter((r) => r.relation === 'auto')).sort((a, b) => b.score - a.score);
  const out: Ranked[] = [];
  for (const r of [...manual, ...auto]) { if (seen.has(r.courseId)) continue; seen.add(r.courseId); out.push(r); }
  return out;
}
export type { Ranked };
