/**
 * e2e (owner 2026-11-28; docs/COURSE_PLATFORM_REFERENCE.md › Recommendations): the hybrid recommendation engine and its
 * rules. Manual relations first, automatic matches above the minimum score, never the current course, never an
 * unpublished one, owned courses never offered for sale (the course page shows them last as "Continue learning"),
 * cart items left out, places switched off by the Super Admin, the cache following publish and price changes, events
 * rate-limited, purchases attributed once per order line without touching the order. Real Postgres like the other suites.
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
import { JobsService } from '../src/common/jobs';
import { ALL_ADMIN_PERMISSIONS } from '../src/common/permissions';
import { PrismaService } from '../src/common/prisma.service';
import { seal } from '../src/common/seal';
import { resetEnvCache } from '../src/config/env';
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

describe('e2e: course recommendations', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let available = false;
  const PW = 'Long-enough-pw1';
  const MFA = newSecret();

  beforeAll(async () => {
    const url = await prepareDatabase();
    if (!url) { console.warn('\n[e2e recommendations] SKIPPED: Postgres not reachable.\n'); return; }
    const env = rootEnv();
    Object.assign(process.env, {
      NODE_ENV: 'test', DATABASE_URL: url, REDIS_URL: process.env.E2E_REDIS_URL ?? 'redis://127.0.0.1:6380', MFA_REQUIRED: 'true',
      STRIPE_SECRET_KEY: '', S3_ENDPOINT: process.env.E2E_S3_ENDPOINT ?? 'http://127.0.0.1:9000', S3_PUBLIC_ENDPOINT: process.env.E2E_S3_ENDPOINT ?? 'http://127.0.0.1:9000',
      S3_ACCESS_KEY: env.S3_ACCESS_KEY ?? 'test', S3_SECRET_KEY: env.S3_SECRET_KEY ?? 'test-secret', WEB_URL: 'http://127.0.0.1:3000', ANTHROPIC_API_KEY: '',
    });
    resetEnvCache();
    const moduleRef = await Test.createTestingModule({ imports: [AppModule] })
      .overrideProvider(JobsService).useValue({ processVideo: jest.fn(), packageHls: jest.fn(), sendEmail: jest.fn(), settleFee: jest.fn(), scheduleRecurring: jest.fn() })
      .compile();
    app = moduleRef.createNestApplication({ rawBody: true, logger: ['error'] });
    configureApp(app);
    await app.init();
    prisma = app.get(PrismaService);
    available = true;
  });
  afterAll(async () => { await app?.close(); });

  async function as(email: string, roles: string[]) {
    const user = await prisma.user.create({ data: { email, name: email.split('@')[0]!, passwordHash: await argon2.hash(PW, ARGON2_OPTS), roles: roles as never, adminPermissions: roles.includes('admin') ? ALL_ADMIN_PERMISSIONS : [], mfaSecret: seal('mfa', MFA), mfaEnabledAt: new Date(), emailVerifiedAt: new Date() } });
    const agent = request.agent(app.getHttpServer());
    const csrf: string = (await agent.get('/api/auth/me')).body.csrf;
    await agent.post('/api/auth/login').set('X-CSRF-Token', csrf).send({ email, password: PW }).expect(200);
    await prisma.user.update({ where: { id: user.id }, data: { mfaLastStep: null } });
    await agent.post('/api/auth/mfa/complete').set('X-CSRF-Token', csrf).send({ code: codeAt(MFA, stepAt()) }).expect(200);
    const send = (m: 'post' | 'put' | 'delete', url: string) => agent[m](url).set('X-CSRF-Token', csrf);
    return { user, agent, send };
  }

  let seq = 0;
  async function course(instructorId: string, o: { title: string; subtitle: string; cat: string; level?: 'beginner' | 'intermediate' | 'advanced'; priceCents?: number; status?: 'published' | 'draft' }) {
    const n = ++seq;
    const cat = await prisma.category.upsert({ where: { slug: o.cat }, create: { slug: o.cat, name: o.cat }, update: {} });
    const c = await prisma.course.create({ data: { title: o.title, subtitle: o.subtitle, slug: `rec-course-${n}`, instructorId, categoryId: cat.id, level: o.level ?? 'intermediate', status: o.status ?? 'published', priceCents: o.priceCents ?? 4999, publishedAt: o.status === 'draft' ? null : new Date() } });
    const s = await prisma.section.create({ data: { courseId: c.id, title: 'Start', position: 0 } });
    await prisma.lecture.create({ data: { sectionId: s.id, title: 'Welcome', position: 0, type: 'article', articleMd: 'Hi', durationSec: 600 } });
    return c;
  }
  const recs = (q: string, agent?: request.Agent) => (agent ?? request(app.getHttpServer())).get(`/api/recommendations?${q}`).expect(200).then((r) => r.body.items as { id: string; relation: string; label: string; labelText: string; owned: boolean; priceCents: number }[]);

  let catalogue: Record<string, { id: string; slug: string }> = {};
  let teacher: Awaited<ReturnType<typeof as>>;
  let boss: Awaited<ReturnType<typeof as>>;

  it('builds a realistic catalogue', async () => {
    if (!available) return;
    teacher = await as('rec-teacher@e2e.example', ['student', 'instructor']);
    boss = await as('rec-boss@e2e.example', ['student', 'super_admin']);
    const t = teacher.user.id;
    catalogue = {
      aws: await course(t, { title: 'AI for DevOps on AWS: From Fundamentals to Production', subtitle: 'Build AI chatbots, RAG systems and troubleshooting agents on Amazon Bedrock with Terraform, Docker and least-privilege IAM.', cat: 'cloud-ai', priceCents: 9999 }),
      azure: await course(t, { title: 'AI for DevOps on Azure: From Fundamentals to Production', subtitle: 'Deploy models in Microsoft Foundry, build RAG with Azure AI Search and run troubleshooting agents, with Terraform and Docker.', cat: 'cloud-ai', priceCents: 9999 }),
      n8n: await course(t, { title: 'AI-Powered DevOps Automation with n8n', subtitle: 'Deployment notifications, Kubernetes alerts and incident workflows with n8n, then AI summaries a human reviews.', cat: 'automation-n8n', priceCents: 2999 }),
      intro: await course(t, { title: 'Introduction to Artificial Intelligence for DevOps', subtitle: 'The AI words and ideas every DevOps engineer needs, and an outage fixed with an AI helper.', cat: 'ai-foundations', level: 'beginner', priceCents: 0 }),
      cooking: await course(t, { title: 'Italian cooking at home', subtitle: 'Pasta, sauces and bread for beginners.', cat: 'lifestyle', level: 'beginner', priceCents: 1999 }),
      draft: await course(t, { title: 'AI for DevOps on Google Cloud (draft)', subtitle: 'Vertex AI, RAG and agents with Terraform.', cat: 'cloud-ai', status: 'draft' }),
    };
  });

  it('automatic: relevant only, never the course itself, never a draft; AWS ↔ Azure labelled "Also on …"', async () => {
    if (!available) return;
    const items = await recs(`location=course&courseId=${catalogue.aws!.id}`);
    const ids = items.map((i) => i.id);
    expect(ids).not.toContain(catalogue.aws!.id);
    expect(ids).not.toContain(catalogue.draft!.id);
    expect(ids).not.toContain(catalogue.cooking!.id);
    const az = items.find((i) => i.id === catalogue.azure!.id);
    expect(az).toMatchObject({ relation: 'auto', label: 'other-cloud', labelText: 'Also on Azure' });
    // The free intro leads to the masterclass as its next step.
    const fromIntro = await recs(`location=course&courseId=${catalogue.intro!.id}`);
    expect(fromIntro.find((i) => i.id === catalogue.aws!.id)?.label).toBe('next');
    // Nothing relevant: the section is empty (hidden), never padded with unrelated courses.
    expect(await recs(`location=course&courseId=${catalogue.cooking!.id}`)).toEqual([]);
    // The course page's detail carries the same list.
    const detail = (await request(app.getHttpServer()).get(`/api/courses/${catalogue.aws!.slug}`).expect(200)).body;
    expect(detail.related.map((r: { id: string }) => r.id)).toEqual(ids);
  });

  it('manual relations come first, in order, with their label; only a super admin sets them for any course', async () => {
    if (!available) return;
    const student = await as('rec-student-1@e2e.example', ['student']);
    await student.send('put', `/api/admin/courses/${catalogue.aws!.id}/recommendations`).send({ items: [{ courseId: catalogue.n8n!.id }] }).expect(403);
    await teacher.send('put', `/api/admin/courses/${catalogue.aws!.id}/recommendations`).send({ items: [{ courseId: catalogue.n8n!.id }] }).expect(403);
    await boss.send('put', `/api/admin/courses/${catalogue.aws!.id}/recommendations`).send({ items: [{ courseId: catalogue.draft!.id }] }).expect(400);
    await boss.send('put', `/api/admin/courses/${catalogue.aws!.id}/recommendations`).send({ items: [{ courseId: catalogue.n8n!.id, label: 'next', reason: 'Automate what you build here' }, { courseId: catalogue.cooking!.id, label: 'complements' }] }).expect(200);
    const items = await recs(`location=course&courseId=${catalogue.aws!.id}`);
    expect(items.slice(0, 2).map((i) => [i.id, i.relation, i.labelText])).toEqual([[catalogue.n8n!.id, 'manual', 'Next step'], [catalogue.cooking!.id, 'manual', 'Pairs well']]);
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
    const audit = await prisma.auditLog.findFirst({ where: { action: 'course.related_set', targetId: catalogue.aws!.id }, orderBy: { at: 'desc' } });
    expect(audit?.actorId).toBe(boss.user.id);
    // tidy: keep only n8n by hand
    await boss.send('put', `/api/admin/courses/${catalogue.aws!.id}/recommendations`).send({ items: [{ courseId: catalogue.n8n!.id, label: 'next' }] }).expect(200);
  });

  it('owned courses are never offered for sale; cart items are left out; guests send their cart', async () => {
    if (!available) return;
    const s = await as('rec-student-2@e2e.example', ['student']);
    await prisma.enrollment.create({ data: { userId: s.user.id, courseId: catalogue.n8n!.id, source: 'admin' } });
    const page = await recs(`location=course&courseId=${catalogue.aws!.id}`, s.agent);
    const owned = page.find((i) => i.id === catalogue.n8n!.id)!;
    expect(owned.owned).toBe(true);
    expect(page[page.length - 1]!.id).toBe(catalogue.n8n!.id); // owned goes last on the course page
    // Discovery places never show an owned course
    expect((await recs(`location=cart&courseIds=${catalogue.aws!.id}`, s.agent)).map((i) => i.id)).not.toContain(catalogue.n8n!.id);
    // Signed-in cart
    await prisma.cartItem.create({ data: { userId: s.user.id, courseId: catalogue.azure!.id } });
    expect((await recs(`location=course&courseId=${catalogue.aws!.id}`, s.agent)).map((i) => i.id)).not.toContain(catalogue.azure!.id);
    // Guest cart
    expect((await recs(`location=course&courseId=${catalogue.aws!.id}&cart=${catalogue.azure!.id}`)).map((i) => i.id)).not.toContain(catalogue.azure!.id);
    // Student Studio: from the student's courses, never one they own; visitors get nothing
    const studio = await recs('location=student', s.agent);
    expect(studio.map((i) => i.id)).not.toContain(catalogue.n8n!.id);
    expect(await recs('location=student')).toEqual([]);
  });

  it('follows the catalogue: an unpublished course disappears at once and a new price shows at once', async () => {
    if (!available) return;
    const before = await recs(`location=course&courseId=${catalogue.aws!.id}`);
    expect(before.map((i) => i.id)).toContain(catalogue.azure!.id);
    await prisma.course.update({ where: { id: catalogue.azure!.id }, data: { status: 'draft' } });
    expect((await recs(`location=course&courseId=${catalogue.aws!.id}`)).map((i) => i.id)).not.toContain(catalogue.azure!.id);
    await prisma.course.update({ where: { id: catalogue.azure!.id }, data: { status: 'published', priceCents: 7999 } });
    const again = await recs(`location=course&courseId=${catalogue.aws!.id}`);
    expect(again.find((i) => i.id === catalogue.azure!.id)?.priceCents).toBe(7999);
  });

  it('the Super Admin switches places off, excludes courses and previews the scores', async () => {
    if (!available) return;
    await teacher.send('put', '/api/admin/recommendations').send({ enabled: false }).expect(403);
    await boss.send('put', '/api/admin/recommendations').send({ locations: { cart: { enabled: false, max: 3 } }, excluded: [catalogue.intro!.id] }).expect(200);
    expect(await recs(`location=cart&courseIds=${catalogue.aws!.id}`)).toEqual([]);
    expect((await recs(`location=course&courseId=${catalogue.aws!.id}`)).map((i) => i.id)).not.toContain(catalogue.intro!.id);
    const pv = (await boss.agent.get(`/api/admin/recommendations/preview/${catalogue.aws!.id}`).expect(200)).body;
    expect(pv.candidates.find((c: { courseId: string }) => c.courseId === catalogue.azure!.id).reasons.join(' ')).toMatch(/same topic on Azure/);
    expect(pv.candidates.find((c: { courseId: string }) => c.courseId === catalogue.intro!.id).excluded).toBe(true);
    await boss.send('post', '/api/admin/recommendations/restore-defaults').expect(200);
    expect((await recs(`location=cart&courseIds=${catalogue.aws!.id}`)).length).toBeGreaterThan(0);
    expect(await prisma.auditLog.count({ where: { action: { startsWith: 'recommendations.' } } })).toBeGreaterThanOrEqual(2);
  });

  it('module: a section built from another course\'s videos recommends that full course', async () => {
    if (!available) return;
    const s = await as('rec-student-3@e2e.example', ['student']);
    const vids = await Promise.all([0, 1, 2].map(() => prisma.videoAsset.create({ data: { ownerId: teacher.user.id, status: 'ready' } })));
    const fullSec = await prisma.section.create({ data: { courseId: catalogue.n8n!.id, title: 'n8n module', position: 1 } });
    const masterSec = await prisma.section.create({ data: { courseId: catalogue.aws!.id, title: 'Automate it with n8n', position: 1 } });
    for (const [i, v] of vids.entries()) {
      await prisma.lecture.create({ data: { sectionId: fullSec.id, title: `n8n ${i}`, position: i, type: 'video', videoAssetId: v.id, durationSec: 300 } });
      await prisma.lecture.create({ data: { sectionId: masterSec.id, title: `n8n ${i}`, position: i, type: 'video', videoAssetId: v.id, durationSec: 300 } });
    }
    const items = await recs(`location=module&courseId=${catalogue.aws!.id}&sectionId=${masterSec.id}`, s.agent);
    expect(items.map((i) => [i.id, i.labelText])).toEqual([[catalogue.n8n!.id, 'Explore this topic further']]);
  });

  it('events: recorded with a hashed browser id, validated and rate-limited', async () => {
    if (!available) return;
    const agent = request.agent(app.getHttpServer());
    const csrf: string = (await agent.get('/api/auth/me')).body.csrf;
    const ev = { kind: 'impression', location: 'course', courseId: catalogue.n8n!.id, sourceCourseId: catalogue.aws!.id, relation: 'manual', label: 'next' };
    const r = await agent.post('/api/recommendations/events').set('X-CSRF-Token', csrf).send({ sid: 'abcdefghijklmnop1234', events: [ev] }).expect(200);
    expect(r.body.recorded).toBe(1);
    const row = await prisma.recommendationEvent.findFirst({ where: { courseId: catalogue.n8n!.id, kind: 'impression' } });
    expect(row?.sessionHash).toMatch(/^[0-9a-f]{40}$/);
    expect(row?.sessionHash).not.toContain('abcdefghijklmnop');
    await agent.post('/api/recommendations/events').set('X-CSRF-Token', csrf).send({ events: [{ ...ev, kind: 'buy' }] }).expect(400);
    let limited = false;
    for (let i = 0; i < 65 && !limited; i++) {
      const res = await agent.post('/api/recommendations/events').set('X-CSRF-Token', csrf).send({ events: [ev] });
      limited = res.status === 429;
    }
    expect(limited).toBe(true);
  });

  it('attribution: a purchase after a click is credited once per order line, and the order is not changed', async () => {
    if (!available) return;
    const s = await as('rec-buyer@e2e.example', ['student']);
    const sid = 'buyer-browser-id-0001';
    const svc = app.get(RecommendationsService);
    // (the HTTP beacon is rate-limited per address and was exhausted by the previous test; same code path)
    await svc.record([{ kind: 'click', location: 'course', courseId: catalogue.azure!.id, sourceCourseId: catalogue.aws!.id, relation: 'auto', label: 'other-cloud' }], { userId: s.user.id, sid });
    const order = await prisma.order.create({ data: { userId: s.user.id, status: 'paid', totalCents: 7999 + 1999, provider: 'test', paidAt: new Date(Date.now() + 1000) } });
    const azLine = await prisma.orderLine.create({ data: { orderId: order.id, courseId: catalogue.azure!.id, instructorId: teacher.user.id, priceCents: 7999, commissionBps: 2000, instructorShareCents: 6399 } });
    await prisma.orderLine.create({ data: { orderId: order.id, courseId: catalogue.cooking!.id, instructorId: teacher.user.id, priceCents: 1999, commissionBps: 2000, instructorShareCents: 1599 } });
    const before = await prisma.orderLine.findMany({ where: { orderId: order.id }, orderBy: { id: 'asc' } });
    expect(await svc.attributeOrder(order.id)).toEqual({ attributed: 1 });
    expect(await svc.attributeOrder(order.id)).toEqual({ attributed: 0 });
    const attrs = await prisma.recommendationAttribution.findMany({ where: { orderId: order.id } });
    expect(attrs).toHaveLength(1);
    expect(attrs[0]).toMatchObject({ orderLineId: azLine.id, amountCents: 7999, location: 'course', relation: 'auto', label: 'other-cloud' });
    expect(await prisma.orderLine.findMany({ where: { orderId: order.id }, orderBy: { id: 'asc' } })).toEqual(before);
    const perf = (await boss.agent.get('/api/admin/recommendations/performance?range=7d').expect(200)).body;
    expect(perf.totals.purchases).toBeGreaterThanOrEqual(1);
    expect(perf.totals.revenueCents).toBeGreaterThanOrEqual(7999);
    expect(perf.byLocation.find((l: { location: string }) => l.location === 'course').clicks).toBeGreaterThanOrEqual(1);
    await s.agent.get('/api/admin/recommendations/performance').expect(403);
  });
});
