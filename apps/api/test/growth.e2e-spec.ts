/**
 * e2e (owner 2026-11-28, improvements #4 and #8): the checkout return-page safety net, and the free-course learning
 * emails, completion email and opt-out. Runs against a real Postgres like the other e2e suites (E2E_DATABASE_URL);
 * Stripe is a fake client on the real StripeService, so no network call is made.
 */
import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import * as argon2 from 'argon2';
import { Client } from 'pg';
import request from 'supertest';
import { AppModule } from '../src/app.module';
import { ARGON2_OPTS } from '../src/auth/auth.service';
import { codeAt, newSecret, stepAt } from '../src/auth/totp';
import { configureApp } from '../src/bootstrap';
import { StripeService } from '../src/commerce/stripe.service';
import { WebhooksService } from '../src/commerce/webhooks.service';
import { JobsService } from '../src/common/jobs';
import { PrismaService } from '../src/common/prisma.service';
import { seal } from '../src/common/seal';
import { resetEnvCache } from '../src/config/env';
import { optOutToken, sendLearningNudges } from '../src/learning/nudges';
import { RecommendationsService } from '../src/recommendations/recommendations.service';

const API_DIR = join(__dirname, '..');
const ROOT_ENV = join(API_DIR, '..', '..', '.env');
const rootEnv = (): Record<string, string> => (existsSync(ROOT_ENV) ? Object.fromEntries(readFileSync(ROOT_ENV, 'utf8').split('\n').filter((l) => /^[A-Z0-9_]+=/.test(l)).map((l) => [l.slice(0, l.indexOf('=')), l.slice(l.indexOf('=') + 1)])) : {});

async function prepareDatabase(): Promise<string | null> {
  const env = rootEnv();
  const url = process.env.E2E_DATABASE_URL ?? (env.POSTGRES_PASSWORD ? `postgresql://del:${encodeURIComponent(env.POSTGRES_PASSWORD)}@127.0.0.1:5433/marketplace_e2e` : null);
  if (!url) return null;
  const admin = new URL(url);
  const dbName = admin.pathname.slice(1);
  admin.pathname = '/postgres';
  const c = new Client({ connectionString: admin.toString(), connectionTimeoutMillis: 3000 });
  try { await c.connect(); } catch { return null; }
  if (!(await c.query('select 1 from pg_database where datname = $1', [dbName])).rowCount) await c.query(`create database "${dbName.replace(/"/g, '')}"`);
  await c.end();
  execFileSync(join(API_DIR, '..', '..', 'node_modules', '.bin', 'prisma'), ['migrate', 'deploy'], { cwd: API_DIR, env: { ...process.env, DATABASE_URL: url }, stdio: 'pipe' });
  const db = new Client({ connectionString: url });
  await db.connect();
  const tables = await db.query(`select tablename from pg_tables where schemaname='public' and tablename <> '_prisma_migrations'`);
  await db.query(`truncate ${tables.rows.map((r) => `"${r.tablename}"`).join(', ')} cascade`);
  await db.end();
  return url;
}

describe('e2e: checkout safety net and free-course growth', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let available = false;
  const PW = 'Long-enough-pw1';
  const MFA = newSecret();
  const sendEmail = jest.fn(async (_job: any) => true);
  // Fake Stripe: one session per test, controlled by `session`.
  let session: Record<string, any> = {};
  const stripeClient = {
    checkout: { sessions: { retrieve: jest.fn(async () => session) } },
    paymentIntents: { retrieve: jest.fn(async () => ({ latest_charge: 'ch_e2e' })) },
    charges: { retrieve: jest.fn(async () => { throw new Error('fee later'); }) },
  };

  beforeAll(async () => {
    const url = await prepareDatabase();
    if (!url) { console.warn('\n[e2e growth] SKIPPED: Postgres not reachable.\n'); return; }
    const env = rootEnv();
    Object.assign(process.env, {
      NODE_ENV: 'test', DATABASE_URL: url, REDIS_URL: process.env.E2E_REDIS_URL ?? 'redis://127.0.0.1:6380', DEV_TEST_PAYMENTS: 'true', MFA_REQUIRED: 'true',
      STRIPE_SECRET_KEY: '', S3_ENDPOINT: process.env.E2E_S3_ENDPOINT ?? 'http://127.0.0.1:9000', S3_PUBLIC_ENDPOINT: process.env.E2E_S3_ENDPOINT ?? 'http://127.0.0.1:9000',
      S3_ACCESS_KEY: env.S3_ACCESS_KEY ?? 'test', S3_SECRET_KEY: env.S3_SECRET_KEY ?? 'test-secret', WEB_URL: 'http://127.0.0.1:3000', ANTHROPIC_API_KEY: '',
    });
    resetEnvCache();
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(JobsService).useValue({ processVideo: jest.fn(), packageHls: jest.fn(), sendEmail, settleFee: jest.fn(), scheduleRecurring: jest.fn() })
      .compile();
    app = moduleRef.createNestApplication({ rawBody: true, logger: ['error'] });
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    const stripe = app.get(StripeService);
    Object.defineProperty(stripe, 'configured', { get: () => true });
    Object.defineProperty(stripe, 'client', { get: () => stripeClient });
    available = true;
  });
  afterAll(async () => { await app?.close(); });

  async function student(email: string, roles: ('student' | 'instructor' | 'admin' | 'super_admin')[] = ['student']) {
    const user = await prisma.user.create({ data: { email, name: 'Grace Hopper', passwordHash: await argon2.hash(PW, ARGON2_OPTS), roles, mfaSecret: seal('mfa', MFA), mfaEnabledAt: new Date() } });
    const agent = request.agent(app.getHttpServer());
    const csrf: string = (await agent.get('/api/auth/me')).body.csrf;
    await agent.post('/api/auth/login').set('X-CSRF-Token', csrf).send({ email, password: PW }).expect(200);
    await prisma.user.update({ where: { id: user.id }, data: { mfaLastStep: null } });
    await agent.post('/api/auth/mfa/complete').set('X-CSRF-Token', csrf).send({ code: codeAt(MFA, stepAt()) }).expect(200);
    const send = (m: 'post' | 'put', url: string, body?: object) => agent[m](url).set('X-CSRF-Token', csrf).send(body ?? {});
    return { user, agent, send };
  }

  let seq = 0;
  async function course(priceCents: number, extra: { articleMd?: string; slug?: string } = {}) {
    const n = ++seq;
    const teacher = await prisma.user.create({ data: { email: `t${n}@growth-e2e.example`, name: `Teacher ${n}`, roles: ['student', 'instructor'] } });
    const c = await prisma.course.create({ data: { title: `Growth course ${n}`, slug: extra.slug ?? `growth-course-${n}`, instructorId: teacher.id, status: 'published', priceCents, publishedAt: new Date() } });
    const s = await prisma.section.create({ data: { courseId: c.id, title: 'One', position: 0 } });
    const l1 = await prisma.lecture.create({ data: { sectionId: s.id, title: 'First lesson', position: 0, type: 'article', articleMd: 'Hello' } });
    if (extra.articleMd) await prisma.lecture.create({ data: { sectionId: s.id, title: 'Next steps', position: 1, type: 'article', articleMd: extra.articleMd } });
    return { course: c, lecture: l1 };
  }

  async function pendingOrder(userId: string, c: { id: string; instructorId: string }, total = 2999, sessionId = `cs_e2e_${++seq}`) {
    return prisma.order.create({ data: { userId, status: 'pending', provider: 'stripe', totalCents: total, currency: 'usd', stripeCheckoutSessionId: sessionId, lines: { create: [{ courseId: c.id, instructorId: c.instructorId, priceCents: total, commissionBps: 10000, instructorShareCents: 0 }] } } });
  }
  const paidSession = (o: { id: string; stripeCheckoutSessionId: string | null; totalCents: number }, over: Record<string, any> = {}) => ({ id: o.stripeCheckoutSessionId, payment_status: 'paid', amount_total: o.totalCents, currency: 'usd', metadata: { orderId: o.id }, payment_intent: `pi_${o.id.slice(0, 8)}`, ...over });

  it('#4 confirm first: fulfils once, the later webhook changes nothing', async () => {
    if (!available) return;
    const s = await student('confirm-first@growth-e2e.example');
    const { course: c } = await course(2999);
    const o = await pendingOrder(s.user.id, c);
    session = paidSession(o);
    const r = await s.send('post', `/api/orders/${o.id}/confirm`, { sessionId: o.stripeCheckoutSessionId }).expect(200);
    expect(r.body).toEqual({ orderId: o.id, status: 'paid', confirmed: true });
    await app.get(WebhooksService).handle({ id: `evt_${o.id}`, type: 'checkout.session.completed', data: { object: session } });
    expect(await prisma.enrollment.count({ where: { userId: s.user.id, courseId: c.id } })).toBe(1);
    expect(await prisma.auditLog.count({ where: { action: 'order.paid', targetId: o.id } })).toBe(1);
    const paid = await prisma.auditLog.findFirst({ where: { action: 'order.paid', targetId: o.id } });
    expect((paid!.meta as any).via).toBe('checkout_confirm');
    expect(sendEmail.mock.calls.filter(([j]) => j.template === 'order-receipt' && j.dedupeKey === `receipt:${o.id}`)).toHaveLength(1);
  });

  it('#4 webhook first: confirm is a no-op and does not ask Stripe', async () => {
    if (!available) return;
    const s = await student('webhook-first@growth-e2e.example');
    const { course: c } = await course(2999);
    const o = await pendingOrder(s.user.id, c);
    session = paidSession(o);
    await app.get(WebhooksService).handle({ id: `evt_${o.id}`, type: 'checkout.session.completed', data: { object: session } });
    stripeClient.checkout.sessions.retrieve.mockClear();
    expect((await s.send('post', `/api/orders/${o.id}/confirm`, {}).expect(200)).body).toEqual({ orderId: o.id, status: 'paid', confirmed: false });
    expect(stripeClient.checkout.sessions.retrieve).not.toHaveBeenCalled();
    expect(await prisma.auditLog.count({ where: { action: 'order.paid', targetId: o.id } })).toBe(1);
  });

  it('#4 unpaid stays pending; mismatches are refused and logged; another user gets 404', async () => {
    if (!available) return;
    const s = await student('mismatch@growth-e2e.example');
    const other = await student('stranger@growth-e2e.example');
    const { course: c } = await course(2999);
    const o = await pendingOrder(s.user.id, c);
    session = paidSession(o, { payment_status: 'unpaid' });
    expect((await s.send('post', `/api/orders/${o.id}/confirm`, {}).expect(200)).body.status).toBe('pending');
    session = paidSession(o, { amount_total: 100 });
    expect((await s.send('post', `/api/orders/${o.id}/confirm`, {}).expect(409)).body.error.code).toBe('amount_mismatch');
    expect((await s.send('post', `/api/orders/${o.id}/confirm`, { sessionId: 'cs_forged' }).expect(409)).body.error.code).toBe('session_mismatch');
    expect(await prisma.auditLog.count({ where: { action: 'order.confirm_refused', targetId: o.id } })).toBe(2);
    await other.send('post', `/api/orders/${o.id}/confirm`, {}).expect(404);
    expect((await prisma.order.findUniqueOrThrow({ where: { id: o.id } })).status).toBe('pending');
    await request(app.getHttpServer()).post(`/api/orders/${o.id}/confirm`).send({}).expect((res) => expect([401, 403]).toContain(res.status));
  });

  it('#8 free enrolment: welcome email, opt-out link stops the series, completion email with certificate and rating ask', async () => {
    if (!available) return;
    const paid = await course(4999, { slug: 'growth-paid-next' });
    const { course: free, lecture } = await course(0, { articleMd: 'Next: [the paid course](https://example.test/courses/growth-paid-next)' });
    const s = await student('free-learner@growth-e2e.example');
    // A free enrolment (the checkout path is covered by the app suite; the emails are what this test checks).
    await prisma.enrollment.create({ data: { userId: s.user.id, courseId: free.id, source: 'free' } });

    const jobs = { sendEmail: jest.fn() } as any;
    await sendLearningNudges(prisma, jobs, new Date());
    expect(jobs.sendEmail).toHaveBeenCalledWith(expect.objectContaining({ to: 'free-learner@growth-e2e.example', template: 'learn-welcome', dedupeKey: `nudge:welcome:${s.user.id}:${free.id}` }));
    await sendLearningNudges(prisma, jobs, new Date());
    expect(jobs.sendEmail).toHaveBeenCalledTimes(1); // once

    // Day 7: the paid course the free course links to.
    const day7 = new Date(Date.now() + 7.5 * 86_400_000);
    await sendLearningNudges(prisma, jobs, day7);
    expect(jobs.sendEmail).toHaveBeenLastCalledWith(expect.objectContaining({ template: 'learn-next-courses', data: expect.objectContaining({ courses: [expect.objectContaining({ slug: paid.course.slug })] }) }));

    // One-click opt-out (signed link, no sign-in) stops the series; a bad token is refused.
    await request(app.getHttpServer()).post('/api/email/learning-emails/link').send({ u: s.user.id, t: 'x'.repeat(32), on: false }).expect(403);
    await request(app.getHttpServer()).post('/api/email/learning-emails/link').send({ u: s.user.id, t: optOutToken(s.user.id), on: false }).expect(200, { enabled: false });
    expect((await s.agent.get('/api/email/learning-emails').expect(200)).body).toEqual({ enabled: false });
    await prisma.enrollment.update({ where: { userId_courseId: { userId: s.user.id, courseId: free.id } }, data: { nudgesSent: [] } });
    jobs.sendEmail.mockClear();
    await sendLearningNudges(prisma, jobs, new Date());
    expect(jobs.sendEmail).not.toHaveBeenCalled();

    // Completing every lesson issues the certificate and sends one completion email with the rating ask.
    sendEmail.mockClear();
    const lectures = await prisma.lecture.findMany({ where: { section: { courseId: free.id } } });
    for (const l of lectures) await s.send('put', `/api/lectures/${l.id}/progress`, { positionSec: 0, completed: true }).expect(200);
    const done = sendEmail.mock.calls.map(([j]) => j).filter((j) => j.template === 'course-completed');
    expect(done).toHaveLength(1);
    expect(done[0]).toMatchObject({ to: 'free-learner@growth-e2e.example', data: expect.objectContaining({ reviewed: false, code: expect.stringMatching(/^DEL-/), linkedInUrl: expect.stringContaining('linkedin.com') }) });
    // Asking for the certificate again doesn't send another email.
    await s.send('post', `/api/courses/${free.slug}/certificate`).expect((res) => expect([200, 201]).toContain(res.status));
    expect(sendEmail.mock.calls.filter(([j]) => j.template === 'course-completed')).toHaveLength(1);
    void lecture;
  });

  // ---------- Course completion and certificates (owner 2026-11-28; docs/CERTIFICATES.md) ----------
  const completed = () => sendEmail.mock.calls.map(([j]) => j).filter((j) => j.template === 'course-completed');
  async function finish(send: (m: 'post' | 'put', url: string, body?: object) => request.Test, courseId: string) {
    const lectures = await prisma.lecture.findMany({ where: { section: { courseId } }, orderBy: { position: 'asc' } });
    let last: any;
    for (const l of lectures) last = (await send('put', `/api/lectures/${l.id}/progress`, { positionSec: 0, completed: true }).expect(200)).body;
    return last;
  }

  it('completion: a super admin who bought and finished a paid course gets the certificate, one email, the celebration once', async () => {
    if (!available) return;
    const next = await course(2999, { slug: 'completion-next' });
    const { course: paid } = await course(4999, { slug: 'completion-paid' });
    await prisma.courseRelated.create({ data: { courseId: paid.id, relatedCourseId: next.course.id, position: 0, reason: 'The next step' } });
    app.get(RecommendationsService).invalidate();
    const boss = await student('boss-learner@growth-e2e.example', ['student', 'admin', 'super_admin']);
    await prisma.enrollment.create({ data: { userId: boss.user.id, courseId: paid.id, source: 'purchase', accessExpiresAt: new Date(Date.now() + 365 * 86_400_000) } });
    sendEmail.mockClear();
    const last = await finish(boss.send, paid.id);
    // The last lesson issues it (the 2026-11-28 report: "Only enrolled students earn certificates" for an enrolled admin).
    expect(last.certificateCode).toMatch(/^DEL-/);
    const cert = (await boss.send('post', `/api/courses/${paid.slug}/certificate`).expect(200)).body;
    expect(cert).toEqual({ code: last.certificateCode, issuedAt: expect.any(String), celebratedAt: null, status: 'valid' });
    // Refresh / a second request: same certificate, still one email.
    await boss.send('post', `/api/courses/${paid.slug}/certificate`).expect(200);
    expect(await prisma.certificate.count({ where: { userId: boss.user.id, courseId: paid.id } })).toBe(1);
    expect(completed()).toHaveLength(1);
    const mail = completed()[0];
    expect(mail).toMatchObject({ dedupeKey: expect.stringMatching(/^completed:/), track: { certificateId: expect.any(String) } });
    expect(mail.data).toMatchObject({ code: cert.code, pdfUrl: expect.stringContaining(`/api/certificates/${cert.code}/certificate.pdf`), completedOn: expect.any(String), dashboardUrl: 'http://127.0.0.1:3000/student' });
    expect(mail.data.next).toEqual(expect.arrayContaining([expect.objectContaining({ title: next.course.title, url: `http://127.0.0.1:3000/courses/${next.course.slug}`, priceCents: 2999 })]));
    expect((await prisma.certificate.findUnique({ where: { code: cert.code } }))!.emailStatus).toBe('queued');

    // The celebration plays once: recorded on the server, idempotent.
    const c1 = (await boss.send('post', `/api/courses/${paid.slug}/certificate/celebrated`).expect(200)).body;
    const c2 = (await boss.send('post', `/api/courses/${paid.slug}/certificate/celebrated`).expect(200)).body;
    expect(c2.celebratedAt).toBe(c1.celebratedAt);
    expect((await boss.send('post', `/api/courses/${paid.slug}/certificate`).expect(200)).body.celebratedAt).toBe(c1.celebratedAt);

    // Someone else can't mark it, has no certificate here, and never sees it in their list.
    const other = await student('other-learner@growth-e2e.example');
    await other.send('post', `/api/courses/${paid.slug}/certificate/celebrated`).expect(404);
    expect((await other.send('post', `/api/courses/${paid.slug}/certificate`).expect(403)).body.error.code).toBe('not_enrolled');
    expect((await other.agent.get('/api/me/certificates').expect(200)).body.items).toEqual([]);

    // My certificates: links for sharing; public verification works signed out.
    const mine = (await boss.agent.get('/api/me/certificates').expect(200)).body.items;
    expect(mine[0]).toMatchObject({ code: cert.code, status: 'valid', url: `http://127.0.0.1:3000/certificates/${cert.code}`, linkedInUrl: expect.stringContaining('linkedin.com'), course: { slug: paid.slug, title: paid.title } });
    await request(app.getHttpServer()).get(`/api/certificates/${cert.code}`).expect(200);

    // Access ends: the certificate stays, no new record, no new email.
    await prisma.enrollment.update({ where: { userId_courseId: { userId: boss.user.id, courseId: paid.id } }, data: { accessExpiresAt: new Date(Date.now() - 1000) } });
    expect((await boss.send('post', `/api/courses/${paid.slug}/certificate`).expect(200)).body.code).toBe(cert.code);
    expect((await boss.agent.get('/api/me/certificates').expect(200)).body.items).toHaveLength(1);
    expect(completed()).toHaveLength(1);
  });

  it('completion: a passing quiz as the last lesson issues the certificate; the instructor never certifies themselves', async () => {
    if (!available) return;
    const { course: c, lecture } = await course(0);
    const ql = await prisma.lecture.create({ data: { sectionId: lecture.sectionId, title: 'Quiz', position: 5, type: 'quiz' } });
    await prisma.quiz.create({ data: { lectureId: ql.id, questions: [{ q: 'Two plus two?', options: ['3', '4', '5'], correct: 1, why: 'Arithmetic.' }] } });
    const s = await student('quiz-finisher@growth-e2e.example');
    await prisma.enrollment.create({ data: { userId: s.user.id, courseId: c.id, source: 'free' } });
    await s.send('put', `/api/lectures/${lecture.id}/progress`, { positionSec: 0, completed: true }).expect(200);
    const failed = (await s.send('post', `/api/lectures/${ql.id}/quiz`, { answers: [0] }).expect(200)).body;
    expect(failed.passed).toBe(false);
    expect(failed.certificateCode).toBeUndefined();
    const passed = (await s.send('post', `/api/lectures/${ql.id}/quiz`, { answers: [1] }).expect(200)).body;
    expect(passed.certificateCode).toMatch(/^DEL-/);

    // The course's own instructor: enrolled or not, no certificate.
    const owner = await prisma.user.findUniqueOrThrow({ where: { id: c.instructorId } });
    await prisma.user.update({ where: { id: owner.id }, data: { email: 'growth-owner@growth-e2e.example' } });
    const t = await student('teacher-learner@growth-e2e.example', ['student', 'instructor']);
    const own = await prisma.course.create({ data: { title: 'Own course', slug: 'own-course-cert', instructorId: t.user.id, status: 'published', priceCents: 0, publishedAt: new Date() } });
    const sec = await prisma.section.create({ data: { courseId: own.id, title: 'One', position: 0 } });
    const ol = await prisma.lecture.create({ data: { sectionId: sec.id, title: 'Only', position: 0, type: 'article', articleMd: 'x' } });
    await prisma.enrollment.create({ data: { userId: t.user.id, courseId: own.id, source: 'free' } });
    expect((await t.send('put', `/api/lectures/${ol.id}/progress`, { positionSec: 0, completed: true }).expect(200)).body.certificateCode).toBeNull();
    expect(await prisma.certificate.count({ where: { userId: t.user.id } })).toBe(0);
  });

  it('completion: super admin sees the workflow, recovers missing certificates once and resends an email', async () => {
    if (!available) return;
    const { course: c, lecture } = await course(0);
    const s = await student('missing-cert@growth-e2e.example');
    await prisma.enrollment.create({ data: { userId: s.user.id, courseId: c.id, source: 'free' } });
    // Finished before the fix: progress complete, no certificate.
    const doneAt = new Date('2026-11-20T09:00:00Z');
    await prisma.lectureProgress.create({ data: { userId: s.user.id, lectureId: lecture.id, completed: true, updatedAt: doneAt } });
    await prisma.$executeRaw`UPDATE lecture_progress SET "updatedAt" = ${doneAt} WHERE "userId" = ${s.user.id}`;
    // A learner whose access ended is not a candidate.
    const gone = await student('gone-learner@growth-e2e.example');
    await prisma.enrollment.create({ data: { userId: gone.user.id, courseId: c.id, source: 'free', revokedAt: new Date() } });
    await prisma.lectureProgress.create({ data: { userId: gone.user.id, lectureId: lecture.id, completed: true } });

    const boss = await student('boss-admin@growth-e2e.example', ['student', 'admin', 'super_admin']);
    const plainAdmin = await student('plain-admin@growth-e2e.example', ['student', 'admin']);
    await plainAdmin.agent.get('/api/admin/certificates/summary').expect(403);
    await plainAdmin.send('post', '/api/admin/certificates/recover', {}).expect(403);
    await s.agent.get('/api/admin/certificates/summary').expect(403);

    const before = (await boss.agent.get('/api/admin/certificates/summary').expect(200)).body;
    expect(before.missing).toBeGreaterThanOrEqual(1);
    expect((await boss.send('post', '/api/admin/certificates/recover', { dryRun: true }).expect(200)).body).toMatchObject({ issued: 0 });
    expect(await prisma.certificate.count({ where: { userId: s.user.id } })).toBe(0);
    sendEmail.mockClear();
    const run = (await boss.send('post', '/api/admin/certificates/recover', {}).expect(200)).body;
    expect(run.issued).toBeGreaterThanOrEqual(1);
    const rec = await prisma.certificate.findUniqueOrThrow({ where: { userId_courseId: { userId: s.user.id, courseId: c.id } } });
    expect(rec.issuedBy).toBe('recovered');
    expect(rec.issuedAt.toISOString()).toBe(doneAt.toISOString());
    expect(await prisma.certificate.count({ where: { userId: gone.user.id } })).toBe(0);
    expect(completed().filter((j) => j.data.code === rec.code)).toHaveLength(1);
    // Running it again issues nothing new and sends nothing.
    expect((await boss.send('post', '/api/admin/certificates/recover', {}).expect(200)).body.issued).toBe(0);
    expect(completed().filter((j) => j.data.code === rec.code)).toHaveLength(1);
    expect(await prisma.auditLog.count({ where: { action: 'certificate.recovered', targetId: rec.id } })).toBe(1);

    // The worker marked an email failed: the summary lists it; a resend uses a new key, the certificate is unchanged.
    await prisma.certificate.update({ where: { id: rec.id }, data: { emailStatus: 'failed', emailError: 'SES throttled' } });
    const sum = (await boss.agent.get('/api/admin/certificates/summary').expect(200)).body;
    expect(sum.email.failed).toBeGreaterThanOrEqual(1);
    expect(sum.failedEmails.map((f: any) => f.code)).toContain(rec.code);
    await plainAdmin.send('post', `/api/admin/certificates/${rec.code}/resend-email`).expect(403);
    const r1 = (await boss.send('post', `/api/admin/certificates/${rec.code}/resend-email`).expect(200)).body;
    expect(r1).toMatchObject({ code: rec.code, queued: true, resend: 1 });
    expect(completed().at(-1)).toMatchObject({ dedupeKey: `completed:${rec.id}:resend:1` });
    const after = await prisma.certificate.findUniqueOrThrow({ where: { id: rec.id } });
    expect(after).toMatchObject({ code: rec.code, emailStatus: 'queued', emailResends: 1 });
    await boss.send('post', '/api/admin/certificates/DEL-NOSUCHCODE/resend-email').expect(404);
  });
});
