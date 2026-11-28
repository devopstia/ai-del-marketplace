import type { Prisma } from '../generated/prisma/client';
import { type CurrentPrice, toPriceInput } from '../common/sale-pricing';
import { brandOf, brandSelect } from '../common/brand';

/** Prisma include for the public course card. */
export const cardInclude = {
  instructor: { select: { id: true, name: true, instructorProfile: { select: brandSelect } } },
  category: { select: { slug: true, name: true } },
  sections: { select: { lectures: { select: { durationSec: true, isPreview: true, type: true } } } },
} satisfies Prisma.CourseInclude;

export type CardRow = Prisma.CourseGetPayload<{ include: typeof cardInclude }>;

/** Pricing inputs of a card row. */
export const cardPriceInput = (c: CardRow) => toPriceInput(c);

/** Public course card. `priceCents` is what a learner pays now; `listPriceCents` is the regular price. */
export function toCard(c: CardRow, imageUrl: (k: string | null) => string | null, price?: CurrentPrice) {
  const lectures = c.sections.flatMap((s) => s.lectures);
  // Coming soon (owner 2026-11-28): nothing can be bought yet, so no sale is shown; the price is the planned one.
  const comingSoon = c.status === 'coming_soon';
  if (comingSoon) price = undefined;
  return {
    id: c.id,
    slug: c.slug,
    title: c.title,
    subtitle: c.subtitle,
    // The generated standard cover (custom uploads are not used: owner 2026-11-25).
    thumbnailUrl: imageUrl(c.coverKey),
    // `brand`: "DevOps Easy Learning" for DEL and its official instructors (common/brand.ts); null = the instructor's own name.
    instructor: { id: c.instructor.id, name: c.instructor.name, brand: brandOf(c.instructor.instructorProfile), taughtBy: c.instructor.instructorProfile?.isPlatform ? (c.taughtBy ?? null) : null },
    category: c.category,
    priceCents: price?.priceCents ?? c.priceCents,
    listPriceCents: c.priceCents,
    sale: price?.sale ?? null,
    currency: c.currency,
    ratingAvg: Math.round(c.ratingAvg * 10) / 10,
    ratingCount: c.ratingCount,
    studentCount: c.studentCount,
    totalDurationSec: lectures.reduce((n, l) => n + l.durationSec, 0),
    lectureCount: lectures.length,
    // Video lessons (recorded or, in a Coming soon course, planned): "N lessons planned" on coming-soon cards.
    lessonCount: lectures.filter((l) => l.type === 'video').length,
    hasPreview: lectures.some((l) => l.isPreview),
    outcome: c.objectives?.[0] ?? null,
    level: c.level,
    language: c.language,
    publishedAt: c.publishedAt,
    comingSoon,
  };
}
