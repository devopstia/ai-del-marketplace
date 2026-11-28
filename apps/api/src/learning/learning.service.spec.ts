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
  const course = { id: 'c1', instructorId: 'teacher' };
  function build(enrollment: unknown) {
    const created: unknown[] = [];
    const prisma: any = {
      course: { findUnique: jest.fn(async () => course) },
      certificate: { findUnique: jest.fn(async () => null), create: jest.fn(async ({ data }: any) => { created.push(data); return { id: 'x', ...data }; }) },
      enrollment: { findUnique: jest.fn(async () => enrollment) },
      lecture: { findMany: jest.fn(async () => [{ id: 'l1' }, { id: 'l2' }]) },
      lectureProgress: { count: jest.fn(async () => 2) },
    };
    const audit = { log: jest.fn(async () => undefined) };
    const svc = new LearningService(prisma, {} as any, {} as any, audit as any);
    (svc as any).sendCompletionEmail = jest.fn(async () => undefined);
    return { svc, created };
  }
  const user = (id: string, roles: any[] = ['student']) => ({ id, email: '', name: '', roles });

  it('issues a certificate to a super admin who enrolled and finished every lesson', async () => {
    const { svc, created } = build({ revokedAt: null });
    await expect(svc.certificate(user('boss', ['student', 'admin', 'super_admin']), 'c')).resolves.toMatchObject({ courseId: 'c1' });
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

  it('never issues one after a refund', async () => {
    const { svc } = build({ revokedAt: new Date() });
    await expect(svc.certificate(user('s1'), 'c')).rejects.toMatchObject({ code: 'not_enrolled' });
  });
});
