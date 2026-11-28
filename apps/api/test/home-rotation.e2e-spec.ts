/**
 * e2e: homepage course rotation (owner 2026-11-28, docs/HOMEPAGE_ROTATION.md). Every listed course gets a turn, no
 * course is in two featured places at once, Start here stays beginner-friendly, hidden courses never appear, and the
 * super admin settings are validated, audited and applied. Runs against a real Postgres (E2E_DATABASE_URL).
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
import { HomeRotationService } from '../src/catalogue/home-rotation.service';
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

describe('e2e: homepage course rotation', () => {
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
    if (!url) { console.warn('\n[e2e home rotation] SKIPPED: Postgres not reachable.\n'); return; }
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

  let seq = 0;
  async function course(p: { status: 'draft' | 'published' | 'coming_soon' | 'in_review'; level?: 'beginner' | 'intermediate' | 'advanced'; priceCents?: number; archived?: boolean; category?: string }) {
    const n = ++seq;
    const teacher = await prisma.user.create({ data: { email: `rot${n}@rot-e2e.example`, name: `Teacher ${n}`, roles: ['student', 'instructor'] } });
    let categoryId: string | undefined;
    if (p.category) categoryId = (await prisma.category.upsert({ where: { slug: p.category }, create: { slug: p.category, name: p.category }, update: {} })).id;
    const c = await prisma.course.create({ data: { title: `Rotation course ${n}`, slug: `rotation-course-${n}`, instructorId: teacher.id, status: p.status, level: p.level ?? 'intermediate', priceCents: p.priceCents ?? 2999, publishedAt: p.status === 'published' ? new Date(Date.now() - n * 86400_000) : null, archivedAt: p.archived ? new Date() : null, categoryId } });
    const s = await prisma.section.create({ data: { courseId: c.id, title: 'One', position: 0 } });
    await prisma.lecture.create({ data: { sectionId: s.id, title: 'Lesson', position: 0, type: 'video', durationSec: 600 } });
    return c;
  }
  const featured = (seed: number) => request(app.getHttpServer()).get('/api/home/featured').query({ seed }).expect(200).then((r) => r.body);
  const allIds = (b: any): string[] => [...b.hero, ...b.start, ...b.side.flat()].map((c: any) => c.id);

  it('rotates through every listed course, never repeats a course across places, keeps Start here for beginners', async () => {
    if (!available) return;
    const listed = [
      await course({ status: 'published', level: 'beginner', priceCents: 0 }),
      await course({ status: 'published', level: 'beginner', priceCents: 0 }),
      await course({ status: 'published' }),
      await course({ status: 'published', priceCents: 9999 }),
      await course({ status: 'coming_soon', level: 'beginner', priceCents: 0, category: 'ai-for-everyone' }),
      await course({ status: 'coming_soon', priceCents: 4999 }),
      await course({ status: 'coming_soon', level: 'beginner', priceCents: 4999, category: 'infrastructure-as-code' }),
    ];
    const hidden = [await course({ status: 'draft' }), await course({ status: 'in_review' }), await course({ status: 'published', archived: true })];
    app.get(HomeRotationService).invalidate();

    const seen = new Set<string>();
    for (let seed = 1; seed <= 60; seed++) {
      const b = await featured(seed);
      const ids = allIds(b);
      expect(new Set(ids).size).toBe(ids.length);
      for (const id of ids) { seen.add(id); expect(hidden.some((h) => h.id === id)).toBe(false); }
      // "Our pick to start with": published and beginner-friendly first; never the paid infrastructure course.
      expect(b.start[0].comingSoon).toBe(false);
      expect(b.start.every((c: any) => c.level === 'beginner')).toBe(true);
      expect(b.start.some((c: any) => c.id === listed[6]!.id)).toBe(false);
      // Coming soon cards are labelled, carry the planned price, and are never on sale.
      for (const c of [...b.hero, ...b.start, ...b.side.flat()]) if (c.comingSoon) expect(c.sale).toBeNull();
    }
    for (const c of listed) expect(seen.has(c.id)).toBe(true);
    // Fresh page views differ.
    expect(new Set((await Promise.all([1, 2, 3, 4, 5, 6].map((s) => featured(s)))).map((b) => b.hero[0]?.id)).size).toBeGreaterThan(1);
  });

  it('a new course joins on its own; super admin settings are validated, audited and drive the rotation', async () => {
    if (!available) return;
    const fresh = await course({ status: 'published', priceCents: 1999 });
    app.get(HomeRotationService).invalidate();
    const appears = (await Promise.all(Array.from({ length: 40 }, (_, i) => featured(100 + i)))).some((b) => allIds(b).includes(fresh.id));
    expect(appears).toBe(true);

    const boss = await person('boss@rot-e2e.example', ['student', 'admin', 'super_admin']);
    const admin = await person('admin@rot-e2e.example', ['student', 'admin']);
    await admin.agent.get('/api/admin/home-rotation').expect(403);
    const cur = (await boss.agent.get('/api/admin/home-rotation').expect(200)).body;
    expect(cur.settings).toMatchObject({ enabled: true, eligible: 'all', includeComingSoon: true });
    expect(cur.courses.length).toBeGreaterThan(3);
    await boss.send('put', '/api/admin/home-rotation', { ...cur.settings, intervals: { hero: 1, start: 10, side: 9 } }).expect(400);

    const next = { ...cur.settings, includeComingSoon: false, pins: [{ courseId: fresh.id, section: 'hero', until: null }] };
    await boss.send('put', '/api/admin/home-rotation', next).expect(200);
    expect(await prisma.auditLog.count({ where: { action: 'home_rotation.settings_updated' } })).toBe(1);
    for (let seed = 1; seed <= 10; seed++) {
      const b = await featured(seed);
      expect(b.hero[0].id).toBe(fresh.id);
      expect([...b.hero, ...b.start, ...b.side.flat()].some((c: any) => c.comingSoon)).toBe(false);
    }
    // The preview uses unsaved settings and doesn't change what visitors get.
    const prev = await boss.send('post', '/api/admin/home-rotation/preview', { ...next, pins: [], includeComingSoon: true, seed: 3 }).expect(200);
    expect(allIds(prev.body).length).toBeGreaterThan(0);
    expect((await featured(3)).hero[0].id).toBe(fresh.id);
    await admin.send('post', '/api/admin/home-rotation/preview', { ...next, seed: 3 }).expect(403);
  });
});
