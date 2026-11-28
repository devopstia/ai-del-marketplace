import { CoversService } from './covers.service';
import { PALETTES } from './cover-templates';

/** The FREE COURSE tag follows the price (owner 2026-11-28): free covers carry it, paid never; a price change redraws. */
describe('CoversService free tag', () => {
  function build(priceCents: number) {
    const course = { id: 'c1', title: 'K9s Masterclass: Master Kubernetes Navigation and Troubleshooting', priceCents, coverTemplateId: 't1', coverKey: null as string | null, coverHash: null as string | null, category: { slug: 'kubernetes', name: 'Kubernetes' }, coverTemplate: { id: 't1', layout: 'night-blueprint', motif: 'k9s-term', palette: PALETTES['k9s-ember'] } };
    const prisma: any = {
      course: { findUnique: jest.fn(async () => course), update: jest.fn(async ({ data }: any) => Object.assign(course, data)) },
    };
    const put = jest.fn(async () => undefined);
    const svc = new CoversService(prisma, { put } as any, {} as any, {} as any);
    return { svc, course, put };
  }

  it('a free and a paid course get different covers, and changing the price redraws it', async () => {
    const free = build(0);
    const paid = build(4999);
    const kFree = await free.svc.ensureCover('c1');
    const kPaid = await paid.svc.ensureCover('c1');
    expect(kFree).not.toBe(kPaid);
    expect(free.course.coverHash!.startsWith('r2:')).toBe(true);
    expect(await free.svc.ensureCover('c1')).toBe(kFree); // unchanged: no redraw
    expect(free.put).toHaveBeenCalledTimes(1);
    free.course.priceCents = 4999;
    expect(await free.svc.ensureCover('c1')).toBe(kPaid); // same inputs as the paid one now
    expect(free.put).toHaveBeenCalledTimes(2);
  });
});
