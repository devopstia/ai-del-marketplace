import { DEFAULT_ROTATION, beginnerFriendly, eligiblePool, fairWeight, selectRotation, type PoolCourse, type RotationSettings } from './home-rotation';

type C = PoolCourse & { title: string };
let n = 0;
const course = (p: Partial<C>): C => ({ id: `00000000-0000-4000-8000-${String(++n).padStart(12, '0')}`, title: `c${n}`, level: 'intermediate', priceCents: 4999, comingSoon: false, categorySlug: 'cloud-ai', ...p });

// A catalogue shaped like production: 5 published (2 free beginner), 11 coming soon (8 free beginner AI for Everyone).
const catalogue: C[] = [
  course({ title: 'intro', level: 'beginner', priceCents: 0, categorySlug: 'ai-foundations' }),
  course({ title: 'vscode', level: 'beginner', priceCents: 0, categorySlug: 'developer-tools' }),
  course({ title: 'n8n', priceCents: 2999, categorySlug: 'automation-n8n' }),
  course({ title: 'aws', priceCents: 9999 }),
  course({ title: 'azure', priceCents: 9999 }),
  course({ title: 'tf-aws', level: 'beginner', priceCents: 4999, comingSoon: true, categorySlug: 'infrastructure-as-code' }),
  course({ title: 'tf-azure', level: 'beginner', priceCents: 4999, comingSoon: true, categorySlug: 'infrastructure-as-code' }),
  course({ title: 'k9s', priceCents: 0, comingSoon: true, categorySlug: 'kubernetes' }),
  ...Array.from({ length: 8 }, (_, i) => course({ title: `aie-${i}`, level: 'beginner', priceCents: 0, comingSoon: true, categorySlug: 'ai-for-everyone' })),
];
const S = (p: Partial<RotationSettings> = {}): RotationSettings => ({ ...DEFAULT_ROTATION, ...p });
const ids = (r: { hero: C[]; start: C[]; side: C[][] }) => [...r.hero, ...r.start, ...r.side.flat()].map((c) => c.id);

describe('homepage rotation', () => {
  it('never puts one course in two places', () => {
    for (let seed = 1; seed < 200; seed++) {
      const all = ids(selectRotation(catalogue, S(), { seed }));
      expect(new Set(all).size).toBe(all.length);
    }
  });

  it('Start here leads with a published beginner-friendly course and holds only beginner-friendly ones', () => {
    for (let seed = 1; seed < 100; seed++) {
      const r = selectRotation(catalogue, S(), { seed });
      expect(r.start[0]!.comingSoon).toBe(false);
      expect(r.start.every(beginnerFriendly)).toBe(true);
      // Paid Terraform (infrastructure-as-code) is never "our pick to start with".
      expect(r.start.some((c) => c.title.startsWith('tf-'))).toBe(false);
    }
  });

  it('gives every eligible course a turn, old and new, free and paid, published and coming soon', () => {
    const seen = new Map<string, number>();
    const shows = new Map<string, number>();
    for (let seed = 1; seed < 400; seed++) {
      const r = selectRotation(catalogue, S(), { seed, shows });
      // Every course in a queue is shown as the place rotates; the first ones count as "led" for fairness.
      for (const c of [...r.hero, ...r.start, ...r.side.flat()]) seen.set(c.title, (seen.get(c.title) ?? 0) + 1);
      for (const c of [r.hero[0], r.start[0], ...(r.side[0] ?? [])]) if (c) shows.set(c.id, (shows.get(c.id) ?? 0) + 1);
    }
    for (const c of catalogue) expect(seen.get(c.title) ?? 0).toBeGreaterThan(20);
  });

  it('varies between page views', () => {
    const firsts = new Set(Array.from({ length: 30 }, (_, i) => selectRotation(catalogue, S(), { seed: i + 1 }).hero[0]!.id));
    expect(firsts.size).toBeGreaterThan(3);
  });

  it('is stable for one seed (preview and tests)', () => {
    expect(ids(selectRotation(catalogue, S(), { seed: 7 }))).toEqual(ids(selectRotation(catalogue, S(), { seed: 7 })));
  });

  it('excludes coming soon courses when asked, and excluded or non-eligible courses always', () => {
    const r = selectRotation(catalogue, S({ includeComingSoon: false }), { seed: 3 });
    expect(ids(r).every((id) => !catalogue.find((c) => c.id === id)!.comingSoon)).toBe(true);
    const ex = catalogue[2]!.id;
    expect(eligiblePool(catalogue, S({ excluded: [ex] })).some((c) => c.id === ex)).toBe(false);
    const only = [catalogue[0]!.id, catalogue[3]!.id];
    expect(eligiblePool(catalogue, S({ eligible: only })).map((c) => c.id)).toEqual(only);
  });

  it('a new course joins automatically', () => {
    const fresh = course({ title: 'brand-new', priceCents: 1999 });
    const appeared = Array.from({ length: 80 }, (_, i) => ids(selectRotation([...catalogue, fresh], S(), { seed: i + 1 }))).some((l) => l.includes(fresh.id));
    expect(appeared).toBe(true);
  });

  it('pins lead their place until they expire', () => {
    const pin = catalogue[3]!;
    expect(selectRotation(catalogue, S({ pins: [{ courseId: pin.id, section: 'hero' }] }), { seed: 5 }).hero[0]!.id).toBe(pin.id);
    const expired = S({ pins: [{ courseId: pin.id, section: 'hero', until: '2020-01-01T00:00:00.000Z' }] });
    const leads = Array.from({ length: 20 }, (_, i) => selectRotation(catalogue, expired, { seed: i + 1 }).hero[0]!.id === pin.id).filter(Boolean).length;
    expect(leads).toBeLessThan(20);
  });

  it('balances free and paid toward the configured share', () => {
    let free = 0, total = 0;
    for (let seed = 1; seed < 100; seed++) {
      const r = selectRotation(catalogue, S({ freeSharePct: 20 }), { seed });
      for (const c of r.hero) { total++; if (c.priceCents === 0) free++; }
    }
    expect(free / total).toBeLessThan(0.6);
  });

  it('favours courses shown less often', () => {
    expect(fairWeight(0, 10)).toBeGreaterThan(fairWeight(10, 10));
    expect(fairWeight(30, 10)).toBeLessThan(1);
  });

  it('copes with a tiny catalogue without duplicates', () => {
    const tiny = catalogue.slice(0, 2);
    const all = ids(selectRotation(tiny, S(), { seed: 1 }));
    expect(new Set(all).size).toBe(all.length);
  });
});
