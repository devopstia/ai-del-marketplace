import { Injectable } from '@nestjs/common';
import { randomInt } from 'node:crypto';
import { AuditService } from '../common/audit.service';
import type { Actor } from '../common/auth-context';
import { MediaService } from '../media/media.service';
import { PrismaService } from '../common/prisma.service';
import { SalePricingService, toPriceInput } from '../common/sale-pricing';
import { cardInclude, toCard } from './course-card';
import { DEFAULT_ROTATION, type PoolCourse, type RotationSettings, selectRotation } from './home-rotation';

const SETTINGS_KEY = 'home_rotation';
const POOL_TTL_MS = 60_000;
type Card = ReturnType<typeof toCard>;
type PoolCard = Card & PoolCourse;

/**
 * Homepage rotation (owner 2026-11-28; docs/HOMEPAGE_ROTATION.md). The eligible pool (listed courses as cards) and the
 * settings are cached for a minute, so a page view costs one in-memory selection: no per-request course queries.
 * Prices are worked out when the pool is built (a sale that starts or ends shows within a minute).
 */
@Injectable()
export class HomeRotationService {
  private pool: { at: number; cards: PoolCard[] } | null = null;
  private cfg: { at: number; value: RotationSettings } | null = null;
  /** How often each course led a place (in-process; resets on deploy, which only makes the rotation fresh again). */
  private readonly shows = new Map<string, number>();

  constructor(
    private readonly prisma: PrismaService,
    private readonly media: MediaService,
    private readonly pricing: SalePricingService,
    private readonly audit: AuditService,
  ) {}

  async settings(): Promise<RotationSettings> {
    if (this.cfg && Date.now() - this.cfg.at < POOL_TTL_MS) return this.cfg.value;
    const row = await this.prisma.platformSetting.findUnique({ where: { key: SETTINGS_KEY } });
    const stored = (row?.value ?? {}) as Partial<RotationSettings>;
    const value: RotationSettings = { ...DEFAULT_ROTATION, ...stored, intervals: { ...DEFAULT_ROTATION.intervals, ...(stored.intervals ?? {}) } };
    this.cfg = { at: Date.now(), value };
    return value;
  }

  async updateSettings(a: Actor, next: RotationSettings) {
    const before = await this.settings();
    await this.prisma.platformSetting.upsert({ where: { key: SETTINGS_KEY }, create: { key: SETTINGS_KEY, value: next as never }, update: { value: next as never } });
    this.cfg = null;
    const changed = (Object.keys(next) as (keyof RotationSettings)[]).filter((k) => JSON.stringify(next[k]) !== JSON.stringify(before[k]));
    await this.audit.log({ actorId: a.user.id, action: 'home_rotation.settings_updated', targetType: 'platform_setting', targetId: SETTINGS_KEY, ip: a.ip, meta: { changed } });
    return this.settings();
  }

  /** Every listed course (published or coming soon, not archived) as a card, cached. New courses join on their own. */
  async poolCards(): Promise<PoolCard[]> {
    if (this.pool && Date.now() - this.pool.at < POOL_TTL_MS) return this.pool.cards;
    const rows = await this.prisma.course.findMany({
      where: { status: { in: ['published', 'coming_soon'] }, archivedAt: null },
      include: cardInclude,
      orderBy: { id: 'asc' },
    });
    const prices = await this.pricing.prices(rows.map(toPriceInput));
    const cards = rows.map((r) => {
      const c = toCard(r, (k) => this.media.imageUrl(k), prices.get(r.id));
      return { ...c, categorySlug: c.category?.slug ?? null } as PoolCard;
    });
    this.pool = { at: Date.now(), cards };
    return cards;
  }

  /** The three queues for one page view. `seed` only for tests and the admin preview; normally fresh each view. */
  async featured(seed?: number, settingsOverride?: RotationSettings) {
    const settings = settingsOverride ?? (await this.settings());
    const cards = await this.poolCards();
    const s = seed ?? randomInt(0, 2 ** 31);
    // Rotation off: one stable selection (same seed every time), and the browser doesn't cycle.
    const r = selectRotation(cards, settings, { seed: settings.enabled ? s : 1, shows: settings.enabled ? this.shows : new Map() });
    if (!seed && !settingsOverride) for (const c of [r.hero[0], r.start[0], ...(r.side[0] ?? [])]) if (c) this.shows.set(c.id, (this.shows.get(c.id) ?? 0) + 1);
    const strip = ({ categorySlug: _c, ...card }: PoolCard): Card => card;
    return {
      enabled: settings.enabled,
      intervals: settings.intervals,
      hero: r.hero.map(strip),
      start: r.start.map(strip),
      side: r.side.map((pair) => pair.map(strip)),
    };
  }

  /** Admin picker: every listed course with what the rotation needs to know. */
  async adminCourses() {
    const cards = await this.poolCards();
    return cards.map((c) => ({ id: c.id, title: c.title, slug: c.slug, level: c.level, priceCents: c.listPriceCents, comingSoon: c.comingSoon, category: c.category?.name ?? null }));
  }

  invalidate() { this.pool = null; this.cfg = null; }
}
