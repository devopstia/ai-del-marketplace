/**
 * e2e: Coming soon courses (owner 2026-11-28, docs/COMING_SOON.md). A planned course is listed and labelled with its
 * roadmap and "Notify me"; nothing can be bought, enrolled in, reviewed or certified; the waitlist is double opt-in for
 * guests; launching sends ONE email per confirmed entry. Runs against a real Postgres (E2E_DATABASE_URL).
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
import { ComingSoonService } from '../src/coming-soon/coming-soon.service';
import { JobsService } from '../src/common/jobs';
import { PrismaService } from '../src/common/prisma.service';
import { seal } from '../src/common/seal';
import { resetEnvCache } from '../src/config/env';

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

describe('e2e: Coming soon courses and the launch waitlist', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let available = false;
  const PW = 'Long-enough-pw1';
  const MFA = newSecret();
  const sendEmail = jest.fn(async (_job: any) => true);
  const mails = (template: string) => sendEmail.mock.calls.map(([j]) => j).filter((j) => j.template === template);
  const tokenIn = (url: string) => new URL(url).searchParams.get('t')!;

  beforeAll(async () => {
    const url = await prepareDatabase();
    if (!url) { console.warn('\n[e2e coming soon] SKIPPED: Postgres not reachable.\n'); return; }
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
    available = true;
  });
  afterAll(async () => { await app?.close(); });

  async function person(email: string, roles: ('student' | 'instructor' | 'admin' | 'super_admin')[] = ['student']) {
    const user = await prisma.user.create({ data: { email, name: 'Ada Lovelace', passwordHash: await argon2.hash(PW, ARGON2_OPTS), roles, mfaSecret: seal('mfa', MFA), mfaEnabledAt: new Date() } });
    const agent = request.agent(app.getHttpServer());
    const csrf: string = (await agent.get('/api/auth/me')).body.csrf;
    await agent.post('/api/auth/login').set('X-CSRF-Token', csrf).send({ email, password: PW }).expect(200);
    await prisma.user.update({ where: { id: user.id }, data: { mfaLastStep: null } });
    await agent.post('/api/auth/mfa/complete').set('X-CSRF-Token', csrf).send({ code: codeAt(MFA, stepAt()) }).expect(200);
    const send = (m: 'post' | 'put' | 'delete', url: string, body?: object) => agent[m](url).set('X-CSRF-Token', csrf).send(body ?? {});
    return { user, agent, send };
  }
  /** A guest with the CSRF cookie (the site sets it for every visitor). */
  async function guest() {
    const agent = request.agent(app.getHttpServer());
    const csrf: string = (await agent.get('/api/auth/me')).body.csrf;
    return { agent, send: (url: string, body?: object) => agent.post(url).set('X-CSRF-Token', csrf).send(body ?? {}) };
  }

  let seq = 0;
  async function planned(priceCents: number, opts: { lesson?: boolean; preview?: boolean } = {}) {
    const n = ++seq;
    const teacher = await prisma.user.create({ data: { email: `t${n}@soon-e2e.example`, name: `Teacher ${n}`, roles: ['student', 'instructor'] } });
    const c = await prisma.course.create({ data: { title: `Planned course ${n}`, slug: `planned-course-${n}`, instructorId: teacher.id, status: 'draft', priceCents } });
    let lecture: { id: string } | null = null;
    if (opts.lesson) {
      const s = await prisma.section.create({ data: { courseId: c.id, title: 'Recorded', position: 0 } });
      lecture = await prisma.lecture.create({ data: { sectionId: s.id, title: 'Install and start the lab', position: 0, type: 'article', articleMd: 'Hello', isPreview: !!opts.preview } });
    }
    return { course: c, lecture };
  }
  const ROADMAP = [{ module: 'Module 1: Get started', lessons: ['K9s in 4 minutes', 'Install and start the lab'] }, { module: 'Module 2: Navigate', lessons: ['Jump to any resource'] }];

  it('only a super admin shows a course as Coming soon (audited); it is listed, labelled and shows its roadmap', async () => {
    if (!available) return;
    const boss = await person('boss@soon-e2e.example', ['student', 'admin', 'super_admin']);
    const admin = await person('admin@soon-e2e.example', ['student', 'admin']);
    const { course: c } = await planned(4999, { lesson: true });
    await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(404); // a draft is never public
    await admin.send('post', `/api/admin/courses/${c.id}/coming-soon`, { on: true, roadmap: ROADMAP }).expect(403);
    const r = await boss.send('post', `/api/admin/courses/${c.id}/coming-soon`, { on: true, roadmap: ROADMAP }).expect(200);
    expect(r.body).toMatchObject({ status: 'coming_soon', comingSoon: true, roadmap: ROADMAP, waitlist: { confirmed: 0 } });
    expect(await prisma.auditLog.count({ where: { action: 'course.coming_soon_on', targetId: c.id } })).toBe(1);

    const list = await request(app.getHttpServer()).get('/api/courses').query({ q: c.title }).expect(200);
    const card = list.body.items.find((i: any) => i.id === c.id);
    expect(card).toMatchObject({ comingSoon: true, priceCents: 4999, sale: null });
    const page = await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(200);
    expect(page.body).toMatchObject({ status: 'coming_soon', comingSoon: true, roadmap: ROADMAP });
    expect(page.body.curriculum[0].lectures[0].title).toBe('Install and start the lab');

    // Back to draft: off the catalogue again.
    await boss.send('post', `/api/admin/courses/${c.id}/coming-soon`, { on: false }).expect(200);
    await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(404);
    // A published course can't become Coming soon (it has learners).
    const live = await planned(0, { lesson: true });
    await prisma.course.update({ where: { id: live.course.id }, data: { status: 'published', publishedAt: new Date() } });
    expect((await boss.send('post', `/api/admin/courses/${live.course.id}/coming-soon`, { on: true, roadmap: ROADMAP }).expect(409)).body.error.code).toBe('invalid_status');
    // Nothing to show: refused.
    const bare = await planned(0);
    expect((await boss.send('post', `/api/admin/courses/${bare.course.id}/coming-soon`, { on: true }).expect(400)).body.error.code).toBe('roadmap_required');
  });

  it('nothing can be bought, enrolled in, reviewed, certified or watched beyond the free preview', async () => {
    if (!available) return;
    const boss = await person('boss2@soon-e2e.example', ['student', 'admin', 'super_admin']);
    const learner = await person('learner@soon-e2e.example');
    const paid = await planned(4999, { lesson: true, preview: true });
    const free = await planned(0, { lesson: true });
    for (const p of [paid, free]) await boss.send('post', `/api/admin/courses/${p.course.id}/coming-soon`, { on: true, roadmap: ROADMAP }).expect(200);

    for (const p of [paid, free]) {
      const add = await learner.send('post', '/api/cart', { courseId: p.course.id });
      expect(add.status).toBeGreaterThanOrEqual(400);
      expect(await prisma.cartItem.count({ where: { courseId: p.course.id } })).toBe(0);
      await learner.send('post', `/api/courses/${p.course.slug}/reviews`, { rating: 5, body: 'x' }).expect(403);
      expect((await learner.send('post', `/api/courses/${p.course.slug}/certificate`).expect(403)).body.error.code).toBe('not_enrolled');
      await learner.send('post', `/api/lectures/${free.lecture!.id}/playback`).expect((res) => expect([403, 404]).toContain(res.status));
    }
    // A cart row slipped in by hand is dropped at checkout; no order, no enrolment.
    await prisma.cartItem.create({ data: { userId: learner.user.id, courseId: paid.course.id } });
    const out = await learner.send('post', '/api/checkout', { acceptTerms: true });
    expect(out.status).toBeGreaterThanOrEqual(400);
    expect(await prisma.order.count({ where: { userId: learner.user.id } })).toBe(0);
    expect(await prisma.enrollment.count({ where: { userId: learner.user.id } })).toBe(0);
    // The recorded free preview stays watchable (it is how visitors judge the course).
    const prev = await request(app.getHttpServer()).post(`/api/lectures/${paid.lecture!.id}/preview-playback`).send({});
    expect(prev.status).not.toBe(404);
    // Recommendations never suggest a Coming soon course.
    const anchor = await planned(0, { lesson: true });
    await prisma.course.update({ where: { id: anchor.course.id }, data: { status: 'published', publishedAt: new Date() } });
    await prisma.courseRelated.create({ data: { courseId: anchor.course.id, relatedCourseId: paid.course.id, position: 0 } }).catch(() => null);
    const recs = await request(app.getHttpServer()).get('/api/recommendations').query({ location: 'course', courseId: anchor.course.id }).expect(200);
    expect(recs.body.items.map((i: any) => i.id ?? i.courseId)).not.toContain(paid.course.id);
  });

  it('waitlist: signed in = one click; guest = confirmation email first; stop links work; nothing is sent twice', async () => {
    if (!available) return;
    const boss = await person('boss3@soon-e2e.example', ['student', 'admin', 'super_admin']);
    const learner = await person('waiting@soon-e2e.example');
    const { course: c } = await planned(4999, { lesson: true });
    await boss.send('post', `/api/admin/courses/${c.id}/coming-soon`, { on: true, roadmap: ROADMAP }).expect(200);
    sendEmail.mockClear();

    expect((await learner.send('post', `/api/courses/${c.slug}/waitlist`).expect(200)).body).toEqual({ state: 'on_list' });
    expect((await learner.agent.get(`/api/courses/${c.slug}/waitlist`).expect(200)).body).toEqual({ onList: true });
    expect(mails('waitlist-joined')).toHaveLength(1);
    expect((await learner.send('post', `/api/courses/${c.slug}/waitlist`).expect(200)).body).toEqual({ state: 'on_list' });
    expect(mails('waitlist-joined')).toHaveLength(1); // already on the list: no second email

    const g = await guest();
    expect((await g.send(`/api/courses/${c.slug}/waitlist`, { email: 'Guest@Example.COM' }).expect(200)).body).toEqual({ state: 'check_email' });
    const confirm = mails('waitlist-confirm');
    expect(confirm).toHaveLength(1);
    expect(confirm[0].to).toBe('guest@example.com');
    const row = await prisma.courseWaitlist.findFirstOrThrow({ where: { courseId: c.id, email: 'guest@example.com' } });
    expect(row.confirmedAt).toBeNull();
    expect(row.confirmTokenHash).not.toContain(tokenIn(confirm[0].data.confirmUrl)); // stored hashed
    await g.send(`/api/courses/${c.slug}/waitlist`, { email: 'not-an-email' }).expect(400);

    const done = await g.send('/api/waitlist/confirm', { token: tokenIn(confirm[0].data.confirmUrl) }).expect(200);
    expect(done.body).toMatchObject({ state: 'on_list', course: { slug: c.slug } });
    await g.send('/api/waitlist/confirm', { token: tokenIn(confirm[0].data.confirmUrl) }).expect(404); // single use
    // Confirmed already: asking again sends nothing more to that address.
    await g.send(`/api/courses/${c.slug}/waitlist`, { email: 'guest@example.com' }).expect(200);
    expect(mails('waitlist-confirm')).toHaveLength(1);

    // Stop from the email link (no sign-in), then the signed-in learner leaves from the page.
    const joined = mails('waitlist-joined').find((m) => m.to === 'guest@example.com')!;
    expect((await request(app.getHttpServer()).post('/api/waitlist/stop').set('X-CSRF-Token', 'x').send({ token: tokenIn(joined.data.manageUrl) })).status).toBe(403); // CSRF still applies
    await g.send('/api/waitlist/stop', { token: tokenIn(joined.data.manageUrl) }).expect(200);
    expect((await prisma.courseWaitlist.findFirstOrThrow({ where: { id: row.id } })).unsubscribedAt).not.toBeNull();
    await learner.send('delete', `/api/courses/${c.slug}/waitlist`).expect(200);
    expect((await learner.agent.get(`/api/courses/${c.slug}/waitlist`).expect(200)).body).toEqual({ onList: false });
    // A published course has no waitlist to join.
    const live = await planned(0, { lesson: true });
    await prisma.course.update({ where: { id: live.course.id }, data: { status: 'published', publishedAt: new Date() } });
    await learner.send('post', `/api/courses/${live.course.slug}/waitlist`).expect(404);
  });

  it('launch: publishing sends ONE email to each confirmed, still-subscribed entry; never again', async () => {
    if (!available) return;
    const boss = await person('boss4@soon-e2e.example', ['student', 'admin', 'super_admin']);
    const a = await person('a@soon-e2e.example');
    const b = await person('b@soon-e2e.example');
    const { course: c } = await planned(0, { lesson: true });
    await boss.send('post', `/api/admin/courses/${c.id}/coming-soon`, { on: true, roadmap: ROADMAP }).expect(200);
    await a.send('post', `/api/courses/${c.slug}/waitlist`).expect(200);
    await b.send('post', `/api/courses/${c.slug}/waitlist`).expect(200);
    await b.send('delete', `/api/courses/${c.slug}/waitlist`).expect(200); // stopped: no launch email
    await prisma.courseWaitlist.create({ data: { courseId: c.id, email: 'pending@example.com', confirmTokenHash: 'x'.repeat(64), manageTokenHash: 'y'.repeat(64) } }); // never confirmed
    expect((await boss.agent.get(`/api/admin/courses/${c.id}/coming-soon`).expect(200)).body.waitlist).toEqual({ confirmed: 1, pending: 1, stopped: 1, notified: 0 });
    const listRow = (await boss.agent.get('/api/admin/courses').query({ status: 'coming_soon' }).expect(200)).body.items.find((i: any) => i.id === c.id);
    expect(listRow.waitlist).toBe(1);
    sendEmail.mockClear();

    await boss.send('post', `/api/admin/courses/${c.id}/publish`, {}).expect(200);
    const launched = mails('course-launched');
    expect(launched).toHaveLength(1);
    expect(launched[0]).toMatchObject({ to: 'a@soon-e2e.example', data: expect.objectContaining({ slug: c.slug }) });
    expect(launched[0].dedupeKey).toMatch(/^launch:/);
    expect(await prisma.auditLog.count({ where: { action: 'course.launch_notified', targetId: c.id } })).toBe(1);
    expect((await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(200)).body.status).toBe('published');

    // Again (a retried job, a second publish click): nobody is emailed twice.
    await boss.send('post', `/api/admin/courses/${c.id}/publish`, {}).expect(200);
    expect((await app.get(ComingSoonService).notifyLaunch(c.id)).sent).toBe(0);
    expect(mails('course-launched')).toHaveLength(1);
    // After launch, the published page has no roadmap or waitlist.
    expect((await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(200)).body.roadmap).toEqual([]);
  });

  it('planned lessons: real lesson rows shown as Coming soon; launch waits until every lesson has its video', async () => {
    if (!available) return;
    const boss = await person('boss5@soon-e2e.example', ['student', 'admin', 'super_admin']);
    const { course: c } = await planned(4999);
    const s = await prisma.section.create({ data: { courseId: c.id, title: 'Module 1: Get started', position: 0 } });
    const intro = await prisma.lecture.create({ data: { sectionId: s.id, title: 'K9s in 4 minutes', position: 0, type: 'video', summary: 'Why engineers live in K9s', isPreview: true } });
    const later = await prisma.lecture.create({ data: { sectionId: s.id, title: 'Install and start the lab', position: 1, type: 'video', summary: 'One script' } });
    await boss.send('post', `/api/admin/courses/${c.id}/coming-soon`, { on: true }).expect(200); // the lessons are the plan
    const page = (await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(200)).body;
    expect(page.curriculum[0].lectures.map((l: any) => [l.title, l.planned, l.isPreview])).toEqual([['K9s in 4 minutes', true, false], ['Install and start the lab', true, false]]);
    expect(page.totals.plannedLectures).toBe(2);
    expect((await boss.send('post', `/api/admin/courses/${c.id}/publish`, {}).expect(409)).body.error.code).toBe('lessons_missing_video');

    // The intro is recorded: its video goes into the SAME lesson (same id), which stops being planned and can preview.
    const owner = await prisma.user.findUniqueOrThrow({ where: { id: c.instructorId } });
    const v1 = await prisma.videoAsset.create({ data: { ownerId: owner.id, status: 'ready', durationSec: 240 } });
    await prisma.lecture.update({ where: { id: intro.id }, data: { videoAssetId: v1.id, durationSec: 240 } });
    const after = (await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(200)).body;
    expect(after.curriculum[0].lectures.map((l: any) => [l.id, l.planned, l.isPreview])).toEqual([[intro.id, false, true], [later.id, true, false]]);
    await boss.send('post', `/api/admin/courses/${c.id}/publish`, {}).expect(409);
    const v2 = await prisma.videoAsset.create({ data: { ownerId: owner.id, status: 'ready', durationSec: 480 } });
    await prisma.lecture.update({ where: { id: later.id }, data: { videoAssetId: v2.id, durationSec: 480 } });
    await boss.send('post', `/api/admin/courses/${c.id}/publish`, {}).expect(200);
    const live = (await request(app.getHttpServer()).get(`/api/courses/${c.slug}`).expect(200)).body;
    expect(live.status).toBe('published');
    expect(live.curriculum[0].lectures.every((l: any) => l.planned === false)).toBe(true);
  });
});
