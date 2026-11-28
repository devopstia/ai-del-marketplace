import { Injectable, Logger } from '@nestjs/common';
import { z } from 'zod';
import { env } from '../config/env';
import { AuditService } from '../common/audit.service';
import type { Actor, AuthUser } from '../common/auth-context';
import { badRequest, conflict, notFound } from '../common/errors';
import { JobsService } from '../common/jobs';
import { PrismaService } from '../common/prisma.service';
import { sha256 } from '../common/seal';
import { randomToken } from '../common/util';
import type { Prisma } from '../generated/prisma/client';

/**
 * Coming soon courses (owner 2026-11-28: "Courses that are already planned should be seen at the frontend as coming
 * soon"; docs/COMING_SOON.md). A planned course is public with a "Coming soon · being recorded" label, its roadmap and
 * "Notify me"; it can't be bought, enrolled in, reviewed or certified (every one of those paths requires `published`).
 *
 * Waitlist: a signed-in learner is on the list with one click; a guest confirms by email first (double opt-in). Tokens
 * are random and stored hashed. On launch each confirmed entry gets ONE email (notifiedAt + dedupe key), audited.
 */
export const roadmapSchema = z
  .array(z.object({ module: z.string().trim().min(1).max(200), lessons: z.array(z.string().trim().min(1).max(300)).max(80) }).strict())
  .max(40);
export type Roadmap = z.infer<typeof roadmapSchema>;

/** Statuses a course can be moved to Coming soon from (never a live course: it has learners). */
const CAN_ANNOUNCE = new Set(['draft', 'changes_requested', 'unpublished', 'rejected']);
const web = () => env().WEB_URL.replace(/\/$/, '');
const manageUrl = (token: string) => `${web()}/waitlist?t=${encodeURIComponent(token)}&a=stop`;
const confirmUrl = (token: string) => `${web()}/waitlist?t=${encodeURIComponent(token)}&a=confirm`;

/** The roadmap stored on the course, validated on the way out (a bad row never breaks the page). */
export function readRoadmap(v: unknown): Roadmap {
  const r = roadmapSchema.safeParse(v);
  return r.success ? r.data : [];
}

@Injectable()
export class ComingSoonService {
  private readonly log = new Logger('ComingSoon');
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly jobs: JobsService,
  ) {}

  // ---------- Super Admin ----------

  /** Show a planned course as Coming soon (or take it back to draft). Super admin only, audited. */
  async set(a: Actor, courseId: string, input: { on: boolean; roadmap?: Roadmap; reason?: string }) {
    const c = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!c) throw notFound('Course');
    if (c.archivedAt) throw conflict('Restore the course from the archive first.', 'course_archived');
    if (input.on) {
      if (c.status !== 'coming_soon' && !CAN_ANNOUNCE.has(c.status)) throw conflict(`A ${c.status.replace('_', ' ')} course can't be shown as Coming soon.`, 'invalid_status');
      const roadmap = input.roadmap ?? readRoadmap(c.roadmap);
      if (!roadmap.length && !(await this.prisma.lecture.count({ where: { section: { courseId } } }))) {
        throw badRequest('Add the planned modules (roadmap) or at least one recorded lesson first, so the page shows what is coming.', 'roadmap_required');
      }
      await this.prisma.course.update({
        where: { id: courseId },
        data: { status: 'coming_soon', comingSoonAt: c.comingSoonAt ?? new Date(), ...(input.roadmap ? { roadmap: input.roadmap as Prisma.InputJsonValue } : {}) },
      });
    } else {
      if (c.status !== 'coming_soon') return this.state(courseId);
      await this.prisma.course.update({ where: { id: courseId }, data: { status: 'draft' } });
    }
    await this.audit.log({ actorId: a.user.id, action: input.on ? 'course.coming_soon_on' : 'course.coming_soon_off', targetType: 'course', targetId: courseId, ip: a.ip, meta: { from: c.status, reason: input.reason?.trim() || null, modules: input.roadmap?.length ?? null } });
    return this.state(courseId);
  }

  /** Replace the planned roadmap (text only; never creates lessons). Super admin, audited. */
  async setRoadmap(a: Actor, courseId: string, roadmap: Roadmap) {
    const c = await this.prisma.course.findUnique({ where: { id: courseId }, select: { id: true, roadmap: true } });
    if (!c) throw notFound('Course');
    if (JSON.stringify(readRoadmap(c.roadmap)) === JSON.stringify(roadmap)) return this.state(courseId);
    await this.prisma.course.update({ where: { id: courseId }, data: { roadmap: roadmap as Prisma.InputJsonValue } });
    await this.audit.log({ actorId: a.user.id, action: 'course.roadmap_updated', targetType: 'course', targetId: courseId, ip: a.ip, meta: { modules: roadmap.length, lessons: roadmap.reduce((n, m) => n + m.lessons.length, 0) } });
    return this.state(courseId);
  }

  async state(courseId: string) {
    const c = await this.prisma.course.findUnique({ where: { id: courseId }, select: { id: true, status: true, roadmap: true, comingSoonAt: true, launchNotifiedAt: true } });
    if (!c) throw notFound('Course');
    return { id: c.id, status: c.status, comingSoon: c.status === 'coming_soon', comingSoonAt: c.comingSoonAt, launchNotifiedAt: c.launchNotifiedAt, roadmap: readRoadmap(c.roadmap), waitlist: await this.counts(courseId) };
  }

  /** Waitlist numbers for the admin screens: confirmed (will get the launch email), waiting for a guest's click, stopped, told. */
  async counts(courseId: string) {
    const [confirmed, pending, stopped, notified] = await Promise.all([
      this.prisma.courseWaitlist.count({ where: { courseId, confirmedAt: { not: null }, unsubscribedAt: null } }),
      this.prisma.courseWaitlist.count({ where: { courseId, confirmedAt: null, unsubscribedAt: null } }),
      this.prisma.courseWaitlist.count({ where: { courseId, unsubscribedAt: { not: null } } }),
      this.prisma.courseWaitlist.count({ where: { courseId, notifiedAt: { not: null } } }),
    ]);
    return { confirmed, pending, stopped, notified };
  }

  /** Confirmed waitlist size for many courses at once (Super Admin › Courses list). */
  async confirmedByCourse(courseIds: string[]) {
    if (!courseIds.length) return new Map<string, number>();
    const rows = await this.prisma.courseWaitlist.groupBy({ by: ['courseId'], where: { courseId: { in: courseIds }, confirmedAt: { not: null }, unsubscribedAt: null }, _count: { _all: true } });
    return new Map(rows.map((r) => [r.courseId, r._count._all]));
  }

  /**
   * The course opened: one email to every confirmed, still-subscribed entry not told yet. Safe to call again (only the
   * entries without notifiedAt are sent, and the dedupe key stops a retried job). Called when a course is published.
   */
  async notifyLaunch(courseId: string, actorId?: string) {
    const c = await this.prisma.course.findUnique({ where: { id: courseId }, select: { id: true, title: true, slug: true, priceCents: true, status: true } });
    if (!c || c.status !== 'published') return { sent: 0 };
    const rows = await this.prisma.courseWaitlist.findMany({ where: { courseId, confirmedAt: { not: null }, unsubscribedAt: null, notifiedAt: null }, select: { id: true, email: true, manageTokenHash: true } });
    let sent = 0;
    for (const r of rows) {
      // The manage link needs the raw token, which is never stored: issue a fresh one for this email (hash replaced).
      const token = randomToken(24);
      const claimed = await this.prisma.courseWaitlist.updateMany({ where: { id: r.id, notifiedAt: null }, data: { notifiedAt: new Date(), manageTokenHash: sha256(token) } });
      if (!claimed.count) continue;
      await this.jobs.sendEmail({ to: r.email, template: 'course-launched', dedupeKey: `launch:${r.id}`, data: { course: c.title, slug: c.slug, priceCents: c.priceCents, manageUrl: manageUrl(token) } });
      sent++;
    }
    await this.prisma.course.update({ where: { id: courseId }, data: { launchNotifiedAt: new Date() } });
    await this.audit.log({ actorId: actorId ?? null, action: 'course.launch_notified', targetType: 'course', targetId: courseId, meta: { sent } });
    if (sent) this.log.log(`launch email queued for ${sent} waitlisted learners of ${c.slug}`);
    return { sent };
  }

  // ---------- Learners ----------

  private async comingSoonCourse(slug: string) {
    const c = await this.prisma.course.findUnique({ where: { slug }, select: { id: true, slug: true, title: true, status: true, archivedAt: true } });
    if (!c || c.archivedAt || c.status !== 'coming_soon') throw notFound('Course');
    return c;
  }

  /** Is the signed-in learner on this course's list? */
  async mine(slug: string, user?: AuthUser) {
    if (!user) return { onList: false };
    const c = await this.prisma.course.findUnique({ where: { slug }, select: { id: true } });
    if (!c) throw notFound('Course');
    const r = await this.prisma.courseWaitlist.findUnique({ where: { courseId_email: { courseId: c.id, email: user.email.toLowerCase() } } });
    return { onList: !!r && !!r.confirmedAt && !r.unsubscribedAt };
  }

  /**
   * "Notify me". Signed in: on the list now (confirmed, one "you're on the list" email). Guest: a confirmation email
   * goes to the address; nothing more is ever sent without the click. The answer never says whether an address was
   * already on the list (guests get the same reply every time).
   */
  async join(slug: string, user: AuthUser | undefined, emailIn?: string) {
    const c = await this.comingSoonCourse(slug);
    if (user) {
      const email = user.email.toLowerCase();
      const existing = await this.prisma.courseWaitlist.findUnique({ where: { courseId_email: { courseId: c.id, email } } });
      if (existing?.confirmedAt && !existing.unsubscribedAt) return { state: 'on_list' as const };
      const token = randomToken(24);
      const row = await this.prisma.courseWaitlist.upsert({
        where: { courseId_email: { courseId: c.id, email } },
        create: { courseId: c.id, userId: user.id, email, confirmedAt: new Date(), manageTokenHash: sha256(token) },
        update: { userId: user.id, confirmedAt: new Date(), unsubscribedAt: null, confirmTokenHash: null, manageTokenHash: sha256(token) },
      });
      await this.audit.log({ actorId: user.id, action: 'waitlist.joined', targetType: 'course', targetId: c.id, meta: { via: 'account' } });
      await this.jobs.sendEmail({ to: email, template: 'waitlist-joined', dedupeKey: `waitlist-joined:${row.id}:${row.confirmedAt?.getTime()}`, data: { course: c.title, slug: c.slug, manageUrl: manageUrl(token) } });
      return { state: 'on_list' as const };
    }
    const email = (emailIn ?? '').trim().toLowerCase();
    if (!z.string().email().max(254).safeParse(email).success) throw badRequest('Enter a valid email address', 'invalid_email');
    const existing = await this.prisma.courseWaitlist.findUnique({ where: { courseId_email: { courseId: c.id, email } } });
    // Already confirmed and still subscribed: send nothing (no repeated emails to someone else's address).
    if (existing?.confirmedAt && !existing.unsubscribedAt) return { state: 'check_email' as const };
    const token = randomToken(24);
    const manage = randomToken(24);
    const row = await this.prisma.courseWaitlist.upsert({
      where: { courseId_email: { courseId: c.id, email } },
      create: { courseId: c.id, email, confirmTokenHash: sha256(token), manageTokenHash: sha256(manage) },
      update: { confirmedAt: null, unsubscribedAt: null, confirmTokenHash: sha256(token), manageTokenHash: sha256(manage) },
    });
    await this.jobs.sendEmail({ to: email, template: 'waitlist-confirm', dedupeKey: `waitlist-confirm:${row.id}:${sha256(token).slice(0, 12)}`, data: { course: c.title, slug: c.slug, confirmUrl: confirmUrl(token) } });
    return { state: 'check_email' as const };
  }

  /** The guest's confirmation click (from the page, after a button press: mail scanners that open links change nothing). */
  async confirm(token: string) {
    const row = await this.prisma.courseWaitlist.findUnique({ where: { confirmTokenHash: sha256(token) }, include: { course: { select: { id: true, slug: true, title: true, status: true } } } });
    if (!row) throw notFound('Link', 'invalid_link');
    const manage = randomToken(24);
    await this.prisma.courseWaitlist.update({ where: { id: row.id }, data: { confirmedAt: new Date(), unsubscribedAt: null, confirmTokenHash: null, manageTokenHash: sha256(manage) } });
    await this.audit.log({ actorId: null, action: 'waitlist.joined', targetType: 'course', targetId: row.courseId, meta: { via: 'email' } });
    await this.jobs.sendEmail({ to: row.email, template: 'waitlist-joined', dedupeKey: `waitlist-joined:${row.id}:confirm`, data: { course: row.course.title, slug: row.course.slug, manageUrl: manageUrl(manage) } });
    return { state: 'on_list' as const, course: { slug: row.course.slug, title: row.course.title } };
  }

  /** One-click stop from any waitlist email (no sign-in). */
  async stop(token: string) {
    const row = await this.prisma.courseWaitlist.findUnique({ where: { manageTokenHash: sha256(token) }, include: { course: { select: { slug: true, title: true } } } });
    if (!row) throw notFound('Link', 'invalid_link');
    if (!row.unsubscribedAt) {
      await this.prisma.courseWaitlist.update({ where: { id: row.id }, data: { unsubscribedAt: new Date() } });
      await this.audit.log({ actorId: row.userId, action: 'waitlist.left', targetType: 'course', targetId: row.courseId, meta: { via: 'email' } });
    }
    return { state: 'stopped' as const, course: { slug: row.course.slug, title: row.course.title } };
  }

  /** The signed-in learner leaves the list from the course page. */
  async leave(slug: string, user: AuthUser) {
    const c = await this.prisma.course.findUnique({ where: { slug }, select: { id: true } });
    if (!c) throw notFound('Course');
    const r = await this.prisma.courseWaitlist.updateMany({ where: { courseId: c.id, email: user.email.toLowerCase(), unsubscribedAt: null }, data: { unsubscribedAt: new Date() } });
    if (r.count) await this.audit.log({ actorId: user.id, action: 'waitlist.left', targetType: 'course', targetId: c.id, meta: { via: 'account' } });
    return { onList: false };
  }
}
