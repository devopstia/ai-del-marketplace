import { LearningService } from './learning.service';

describe('LearningService access to paid content', () => {
  const lecture = {
    id: 'l1',
    isPreview: false,
    durationSec: 30,
    videoAsset: { id: 'a1', status: 'ready' },
    section: { courseId: 'c1', course: { id: 'c1', instructorId: 'teacher', slug: 'c' } },
  };
  function build(enrollment: unknown) {
    const prisma: any = {
      lecture: { findUnique: jest.fn(async () => lecture) },
      enrollment: { findUnique: jest.fn(async () => enrollment) },
    };
    const media = { playback: jest.fn(async () => ({ url: 'signed', expiresAt: 'x', format: 'mp4' })) };
    return { svc: new LearningService(prisma, media as any, {} as any, {} as any), media };
  }
  const user = (id: string, roles: any[] = ['student']) => ({ id, email: '', name: '', roles });

  it('refuses playback without an enrolment', async () => {
    const { svc, media } = build(null);
    await expect(svc.playback(user('s1'), 'l1')).rejects.toMatchObject({ code: 'not_enrolled' });
    expect(media.playback).not.toHaveBeenCalled();
  });

  it('refuses playback after a refund (revoked enrolment)', async () => {
    const { svc } = build({ revokedAt: new Date() });
    await expect(svc.playback(user('s1'), 'l1')).rejects.toMatchObject({ code: 'not_enrolled' });
  });

  it.each([
    ['an enrolled student', user('s1'), { revokedAt: null }],
    ['the course owner', user('teacher', ['student', 'instructor']), null],
    ['an admin', user('boss', ['student', 'admin']), null],
  ])('issues a signed URL to %s', async (_l, u, enr) => {
    const { svc, media } = build(enr);
    await expect(svc.playback(u, 'l1')).resolves.toMatchObject({ url: 'signed' });
    expect(media.playback).toHaveBeenCalled();
  });
});

describe('LearningService certificates', () => {
  const course = { id: 'c1', instructorId: 'teacher', title: 'Intro', slug: 'c' };
  function build(enrollment: unknown, opts: { existing?: any; jobs?: boolean; queueOk?: boolean; missing?: any[] } = {}) {
    const created: any[] = [];
    const updates: any[] = [];
    const audits: any[] = [];
    const emails: any[] = [];
    let cert: any = opts.existing ?? null;
    const prisma: any = {
      course: { findUnique: jest.fn(async () => course) },
      certificate: {
        findUnique: jest.fn(async () => cert),
        create: jest.fn(async ({ data }: any) => { const c = { id: `cert${created.length + 1}`, issuedAt: new Date('2026-11-28T10:00:00Z'), revokedAt: null, celebratedAt: null, emailResends: 0, ...data }; created.push(c); cert = c; return c; }),
        update: jest.fn(async ({ data }: any) => { updates.push(data); cert = { ...cert, ...data }; return cert; }),
      },
      enrollment: { findUnique: jest.fn(async () => enrollment) },
      lecture: { findMany: jest.fn(async () => [{ id: 'l1' }, { id: 'l2' }]) },
      lectureProgress: { count: jest.fn(async () => 2) },
      user: { findUnique: jest.fn(async () => ({ id: 'u1', email: 'u1@x.test', name: 'Amina Okafor', status: 'active', roles: ['student'] })) },
      review: { findUnique: jest.fn(async () => null) },
      $queryRaw: jest.fn(async () => opts.missing ?? []),
    };
    const audit = { log: jest.fn(async (e: any) => { audits.push(e); }) };
    const jobs = { sendEmail: jest.fn(async (j: any) => { emails.push(j); return opts.queueOk !== false; }) };
    const recs = { recommend: jest.fn(async () => [{ title: 'AWS', slug: 'aws', priceCents: 9999, currency: 'usd', reason: 'Next step', owned: false }, { title: 'Owned', slug: 'own', priceCents: 1, owned: true }]) };
    const svc = new LearningService(prisma, { imageUrl: () => null } as any, {} as any, audit as any, undefined, undefined, opts.jobs === false ? undefined : (jobs as any), recs as any);
    return { svc, created, updates, audits, emails, prisma };
  }
  const user = (id: string, roles: any[] = ['student']) => ({ id, email: '', name: '', roles });

  it('issues a certificate to a super admin who enrolled and finished every lesson', async () => {
    const { svc, created } = build({ revokedAt: null });
    await expect(svc.certificate(user('boss', ['student', 'admin', 'super_admin']), 'c')).resolves.toMatchObject({ status: 'valid', celebratedAt: null });
    expect(created).toHaveLength(1);
  });

  it('never issues one to an admin without an enrolment', async () => {
    const { svc, created } = build(null);
    await expect(svc.certificate(user('boss', ['student', 'admin']), 'c')).rejects.toMatchObject({ code: 'not_enrolled' });
    expect(created).toHaveLength(0);
  });

  it("never issues one to the course's own instructor", async () => {
    const { svc, created } = build({ revokedAt: null });
    await expect(svc.certificate(user('teacher', ['student', 'instructor']), 'c')).rejects.toMatchObject({ code: 'not_enrolled' });
    expect(created).toHaveLength(0);
  });

  it('never issues one after a refund or once access has ended', async () => {
    await expect(build({ revokedAt: new Date() }).svc.certificate(user('s1'), 'c')).rejects.toMatchObject({ code: 'not_enrolled' });
    await expect(build({ revokedAt: null, accessExpiresAt: new Date(Date.now() - 1000) }).svc.certificate(user('s1'), 'c')).rejects.toMatchObject({ code: 'not_enrolled' });
  });

  it('keeps an earned certificate after access ends (no new record, no email)', async () => {
    const existing = { id: 'old', code: 'DEL-OLD', issuedAt: new Date(), revokedAt: null, celebratedAt: new Date() };
    const { svc, created, emails } = build({ revokedAt: null, accessExpiresAt: new Date(Date.now() - 1000) }, { existing });
    await expect(svc.certificate(user('s1'), 'c')).resolves.toMatchObject({ code: 'DEL-OLD', status: 'valid' });
    expect(created).toHaveLength(0);
    expect(emails).toHaveLength(0);
  });

  it('returns only the learner view of the record (no email bookkeeping)', async () => {
    const { svc } = build({ revokedAt: null });
    const r = await svc.certificate(user('s1'), 'c');
    expect(Object.keys(r).sort()).toEqual(['celebratedAt', 'code', 'issuedAt', 'status']);
  });

  it('queues one completion email with the certificate, PDF, date, dashboard and only courses not owned', async () => {
    const { svc, emails, updates } = build({ revokedAt: null });
    await svc.certificate(user('s1'), 'c');
    await svc.certificate(user('s1'), 'c'); // refresh: the existing certificate comes back, no second email
    expect(emails).toHaveLength(1);
    const e = emails[0];
    expect(e).toMatchObject({ template: 'course-completed', dedupeKey: 'completed:cert1', track: { certificateId: 'cert1' } });
    expect(e.data.pdfUrl).toMatch(/\/api\/certificates\/DEL-[A-Z0-9]+\/certificate\.pdf$/);
    expect(e.data.completedOn).toBe('2026-11-28T10:00:00.000Z');
    expect(e.data.dashboardUrl).toMatch(/\/student$/);
    expect(e.data.next.map((n: any) => n.title)).toEqual(['AWS']);
    expect(updates[0]).toMatchObject({ emailStatus: 'queued' });
  });

  it('marks the email failed when the queue is unavailable (the certificate is still issued)', async () => {
    const { svc, created, updates } = build({ revokedAt: null }, { queueOk: false });
    await svc.certificate(user('s1'), 'c');
    expect(created).toHaveLength(1);
    expect(updates[0]).toMatchObject({ emailStatus: 'failed' });
  });

  it('resends with a new dedupe key and never touches the certificate code', async () => {
    const existing = { id: 'k1', userId: 'u1', courseId: 'c1', code: 'DEL-K1', issuedAt: new Date(), revokedAt: null, emailResends: 0 };
    const { svc, emails, created, audits } = build({ revokedAt: null }, { existing });
    await expect(svc.resendCompletionEmail('admin', 'DEL-K1')).resolves.toMatchObject({ code: 'DEL-K1', queued: true, resend: 1 });
    await svc.resendCompletionEmail('admin', 'DEL-K1');
    expect(emails.map((e) => e.dedupeKey)).toEqual(['completed:k1:resend:1', 'completed:k1:resend:2']);
    expect(created).toHaveLength(0);
    expect(audits.filter((a) => a.action === 'certificate.email_resent')).toHaveLength(2);
  });

  it('refuses to resend for a revoked certificate', async () => {
    const existing = { id: 'k1', userId: 'u1', courseId: 'c1', code: 'DEL-K1', issuedAt: new Date(), revokedAt: new Date(), emailResends: 0 };
    await expect(build({ revokedAt: null }, { existing }).svc.resendCompletionEmail('admin', 'DEL-K1')).rejects.toMatchObject({ code: 'revoked' });
  });

  it('records the celebration once', async () => {
    const existing = { id: 'k1', celebratedAt: null };
    const { svc, updates } = build({ revokedAt: null }, { existing });
    const first = await svc.celebrated(user('s1'), 'c');
    expect(first.celebratedAt).toBeInstanceOf(Date);
    await svc.celebrated(user('s1'), 'c');
    expect(updates).toHaveLength(1);
  });

  it('celebration needs the learner’s own certificate', async () => {
    await expect(build({ revokedAt: null }).svc.celebrated(user('s2'), 'c')).rejects.toMatchObject({ code: 'not_found' });
  });

  it('recovers missing certificates dated at completion, only for active enrolments, and audits the run', async () => {
    const done = new Date('2026-11-20T09:00:00Z');
    const { svc, created, audits } = build({ revokedAt: null }, { missing: [{ userId: 'u1', courseId: 'c1', completedAt: done }] });
    await expect(svc.recoverCertificates('admin', true)).resolves.toMatchObject({ found: 1, issued: 0 });
    expect(created).toHaveLength(0);
    await expect(svc.recoverCertificates('admin')).resolves.toMatchObject({ found: 1, issued: 1 });
    expect(created[0]).toMatchObject({ userId: 'u1', courseId: 'c1', issuedBy: 'recovered', issuedAt: done });
    expect(audits.map((a) => a.action)).toEqual(expect.arrayContaining(['certificate.recovered', 'certificate.recovery_run']));
  });

  it('recovery skips learners whose access ended', async () => {
    const { svc, created } = build({ revokedAt: new Date() }, { missing: [{ userId: 'u1', courseId: 'c1', completedAt: new Date() }] });
    await expect(svc.recoverCertificates('admin')).resolves.toMatchObject({ found: 0, issued: 0 });
    expect(created).toHaveLength(0);
  });
});
