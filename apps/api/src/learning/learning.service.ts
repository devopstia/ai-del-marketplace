import { Injectable, Optional } from '@nestjs/common';
import { accessState, daysLeft, hasAccess } from '../access/access';
import { mergeRanges, parseRanges, rangeSeconds, reviewerWatch, watchOf } from '../access/consumption';
import { QUIZ_PASS_PERCENT, certificateUrl, linkedInAddUrl } from '../catalogue/certificate-share';
import { JobsService } from '../common/jobs';
import { env } from '../config/env';
import { sizesOf } from '../protection/data-saver';
import { ProtectionService } from '../protection/protection.service';
import { AuditService } from '../common/audit.service';
import { AuthUser, isAdmin } from '../common/auth-context';
import { badRequest, conflict, forbidden, notFound } from '../common/errors';
import { PrismaService } from '../common/prisma.service';
import type { Prisma } from '../generated/prisma/client';
import { StorageService } from '../common/storage.service';
import { randomToken } from '../common/util';
import { draw, questionId, signDraw, verifyDraw, type AttemptAnswersV2, type QuizQuestion, type QuizSettings } from './quiz-model';
import { MediaService } from '../media/media.service';
import { learningAiEnabled } from '../study/ai-client';
import { RefundsService } from '../commerce/refunds.service';
import { refundConsumption } from '../access/consumption';
import { RecommendationsService } from '../recommendations/recommendations.service';

export type { QuizQuestion } from './quiz-model';

/** What a learner sees of their certificate record (no email bookkeeping). */
function certView(c: { code: string; issuedAt: Date; revokedAt: Date | null; celebratedAt?: Date | null }) {
  return { code: c.code, issuedAt: c.issuedAt, celebratedAt: c.celebratedAt ?? null, status: c.revokedAt ? 'revoked' : 'valid' };
}
interface PoolQuestion { id: string; q: QuizQuestion; lectureId: string; own: boolean }

export type Access = 'enrolled' | 'owner' | 'admin';

@Injectable()
export class LearningService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly media: MediaService,
    private readonly storage: StorageService,
    private readonly audit: AuditService,
    @Optional() private readonly protection?: ProtectionService,
    @Optional() private readonly refunds?: RefundsService,
    @Optional() private readonly jobs?: JobsService,
    @Optional() private readonly recs?: RecommendationsService,
  ) {}

  /** Who may open the paid content of a course: an active enrolment, the course owner, or an admin. */
  async access(user: AuthUser, course: { id: string; instructorId: string }): Promise<Access | null> {
    if (course.instructorId === user.id) return 'owner';
    if (isAdmin(user)) return 'admin';
    const e = await this.prisma.enrollment.findUnique({ where: { userId_courseId: { userId: user.id, courseId: course.id } } });
    // Enforced here for every lecture, video, resource, quiz and progress call: an expired year means no access.
    return hasAccess(e) ? 'enrolled' : null;
  }

  async accessBySlug(user: AuthUser, slug: string): Promise<Access | null> {
    const c = await this.prisma.course.findUnique({ where: { slug }, select: { id: true, instructorId: true } });
    return c ? this.access(user, c) : null;
  }

  private async lectureWithCourse(lectureId: string) {
    const l = await this.prisma.lecture.findUnique({
      where: { id: lectureId },
      include: { videoAsset: true, section: { select: { courseId: true, course: { select: { id: true, instructorId: true, slug: true } } } } },
    });
    if (!l) throw notFound('Lecture');
    return l;
  }

  private async requireLectureAccess(user: AuthUser, lectureId: string, opts: { allowPreview?: boolean } = {}) {
    const l = await this.lectureWithCourse(lectureId);
    const access = await this.access(user, l.section.course);
    if (!access && !(opts.allowPreview && l.isPreview)) throw forbidden('Enrol in this course to open this lecture', 'not_enrolled');
    return { lecture: l, access };
  }

  /** Study material downloads are recorded for the student's history and refund reviews (never for the refund measure). */
  private async recordDownload(userId: string, courseId: string, f: { resourceId?: string; courseResourceId?: string; title: string }) {
    await this.prisma.resourceDownload.create({ data: { userId, courseId, resourceId: f.resourceId ?? null, courseResourceId: f.courseResourceId ?? null, title: f.title.slice(0, 300) } }).catch(() => undefined);
  }

  /**
   * One course's report for the student (owner 2026-11-26): purchase and enrolment dates, completion, video watched
   * (unique seconds; free previews counted in "all video", left out of the refund measure), last access, downloads and
   * the refund position. Only the student's own data; needs an enrolment (also an expired one).
   */
  async courseReport(userId: string, slug: string) {
    const course = await this.prisma.course.findUnique({ where: { slug }, select: { id: true, slug: true, title: true, coverKey: true, taughtBy: true, instructor: { select: { name: true } } } });
    if (!course) throw notFound('Course');
    const e = await this.prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId: course.id } } });
    if (!e || e.revokedAt) throw notFound('Enrolment');
    const lectures = await this.prisma.lecture.findMany({
      where: { section: { courseId: course.id } },
      select: { id: true, type: true, isPreview: true, durationSec: true, progress: { where: { userId }, select: { watchedSec: true, completed: true, updatedAt: true } } },
    });
    const videos = lectures.filter((l) => l.type === 'video');
    const totalVideoSec = videos.reduce((a, l) => a + l.durationSec, 0);
    const uniqueWatchedSec = videos.reduce((a, l) => a + Math.min(l.durationSec, l.progress[0]?.watchedSec ?? 0), 0);
    const completed = lectures.filter((l) => l.progress[0]?.completed).length;
    const lastAccessAt = lectures.reduce<Date | null>((m, l) => { const t = l.progress[0]?.updatedAt; return t && (!m || t > m) ? t : m; }, null);
    const line = e.orderLineId ? await this.prisma.orderLine.findUnique({ where: { id: e.orderLineId }, select: { paidVideoSecAtPurchase: true, order: { select: { id: true, paidAt: true } } } }) : null;
    const paid = await refundConsumption(this.prisma, userId, course.id, line?.paidVideoSecAtPurchase ?? null);
    const downloads = await this.prisma.resourceDownload.findMany({ where: { userId, courseId: course.id }, orderBy: { at: 'desc' }, take: 100, select: { title: true, at: true } });
    const refund = (await this.refunds?.courseStatus(userId, [course.id]))?.get(course.id);
    return {
      course: { id: course.id, slug: course.slug, title: course.title, thumbnailUrl: this.media.imageUrl(course.coverKey), instructor: { name: course.taughtBy || course.instructor.name } },
      purchasedAt: line?.order.paidAt ?? null,
      orderId: line?.order.id ?? null,
      enrolledAt: e.createdAt,
      accessUntil: e.accessExpiresAt,
      lessons: { total: lectures.length, completed, percent: lectures.length ? Math.round((completed / lectures.length) * 100) : 0 },
      video: {
        totalSec: totalVideoSec,
        uniqueWatchedSec,
        percent: totalVideoSec ? Math.round((uniqueWatchedSec / totalVideoSec) * 1000) / 10 : 0,
        paidSec: paid.totalSec,
        paidWatchedSec: paid.watchedSec,
        paidPercent: paid.percent,
      },
      lastAccessAt,
      downloads: { count: downloads.length, items: downloads },
      refund: refundSummary(refund),
    };
  }

  private async progressFor(userId: string, courseId: string) {
    const lectures = await this.prisma.lecture.findMany({ where: { section: { courseId } }, select: { id: true } });
    const done = await this.prisma.lectureProgress.count({ where: { userId, completed: true, lectureId: { in: lectures.map((l) => l.id) } } });
    return { total: lectures.length, completed: done, percent: lectures.length ? Math.round((done / lectures.length) * 100) : 0 };
  }

  async myReviews(userId: string) {
    const [reviews, enrolled] = await Promise.all([
      this.prisma.review.findMany({
        where: { userId }, orderBy: { updatedAt: 'desc' },
        include: { course: { select: { id: true, slug: true, title: true, coverKey: true, ratingAvg: true, ratingCount: true } } },
      }),
      this.prisma.enrollment.findMany({ where: { userId, revokedAt: null }, select: { course: { select: { id: true, slug: true, title: true, coverKey: true, instructorId: true } } } }),
    ]);
    const reviewed = new Set(reviews.map((r) => r.courseId));
    const card = (c: { id: string; slug: string; title: string; coverKey: string | null }) => ({ id: c.id, slug: c.slug, title: c.title, thumbnailUrl: this.media.imageUrl(c.coverKey) });
    const watch = await reviewerWatch(this.prisma, reviews.map((r) => ({ userId, courseId: r.courseId })));
    return {
      items: reviews.map((r) => ({ id: r.id, rating: r.rating, body: r.body, status: r.status, instructorReply: r.instructorReply, createdAt: r.createdAt, updatedAt: r.updatedAt, ...watchOf(watch, userId, r.courseId), course: { ...card(r.course), ratingAvg: r.course.ratingAvg, ratingCount: r.course.ratingCount } })),
      toReview: enrolled.filter((e) => !reviewed.has(e.course.id) && e.course.instructorId !== userId).map((e) => card(e.course)),
    };
  }

  async myLearning(userId: string) {
    const enrolments = await this.prisma.enrollment.findMany({
      where: { userId, revokedAt: null },
      orderBy: { createdAt: 'desc' },
      include: { course: { select: { id: true, slug: true, title: true, coverKey: true, taughtBy: true, instructor: { select: { name: true } } } } },
    });
    const items = [];
    // The refund position per course, without asking for a refund (owner 2026-11-26).
    const refund = (await this.refunds?.courseStatus(userId, enrolments.map((e) => e.courseId))) ?? new Map();
    for (const e of enrolments) {
      const progress = await this.progressFor(userId, e.courseId);
      const last = await this.prisma.lectureProgress.findFirst({
        where: { userId, lecture: { section: { courseId: e.courseId } } },
        orderBy: { updatedAt: 'desc' },
        select: { positionSec: true, updatedAt: true, lecture: { select: { id: true, title: true } } },
      });
      const cert = await this.prisma.certificate.findUnique({ where: { userId_courseId: { userId, courseId: e.courseId } }, select: { code: true } });
      const line = e.orderLineId ? await this.prisma.orderLine.findUnique({ where: { id: e.orderLineId }, select: { order: { select: { paidAt: true } } } }) : null;
      const state = accessState(e);
      items.push({
        course: { id: e.course.id, slug: e.course.slug, title: e.course.title, thumbnailUrl: this.media.imageUrl(e.course.coverKey), instructor: { name: e.course.taughtBy || e.course.instructor.name } },
        enrolledAt: e.createdAt,
        // One-year access (owner 2026-11-25): when it was bought, when it ends, days left; expired courses keep progress.
        access: { state, purchasedAt: line?.order.paidAt ?? e.createdAt, expiresAt: e.accessExpiresAt, daysLeft: daysLeft(e.accessExpiresAt), canRenew: state === 'expiring' || state === 'expired' },
        progress,
        lastLecture: last ? { id: last.lecture.id, title: last.lecture.title, positionSec: last.positionSec, at: last.updatedAt } : null,
        certificateCode: cert?.code ?? null,
        refund: refundSummary(refund.get(e.courseId)),
      });
    }
    return { items: items.filter((i) => i.access.state !== 'expired'), expired: items.filter((i) => i.access.state === 'expired') };
  }

  /** The learner's access dates for the player (null for owners, admins and courses without an end date). */
  private async accessInfo(userId: string, courseId: string) {
    const e = await this.prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
    if (!e?.accessExpiresAt) return null;
    const state = accessState(e);
    return { state, expiresAt: e.accessExpiresAt, daysLeft: daysLeft(e.accessExpiresAt), canRenew: state === 'expiring' || state === 'expired' };
  }

  /** Full curriculum for someone with access (no URLs: playback/download go through signed-URL endpoints). */
  async courseForLearner(user: AuthUser, slug: string) {
    const c = await this.prisma.course.findUnique({
      where: { slug },
      include: {
        instructor: { select: { id: true, name: true } },
        sections: {
          orderBy: { position: 'asc' },
          include: {
            lectures: {
              orderBy: { position: 'asc' },
              include: {
                resources: { select: { id: true, title: true, sizeBytes: true, mime: true } },
                quiz: { select: { id: true } },
                videoAsset: { select: { status: true, captionsKey: true, hlsStatus: true, hlsSizes: true } },
              },
            },
          },
        },
      },
    });
    if (!c) throw notFound('Course');
    const access = await this.access(user, c);
    if (!access) throw forbidden('You are not enrolled in this course', 'not_enrolled');
    const lectureIds = c.sections.flatMap((s) => s.lectures.map((l) => l.id));
    const progress = await this.prisma.lectureProgress.findMany({ where: { userId: user.id, lectureId: { in: lectureIds } } });
    const byLecture = new Map(progress.map((p) => [p.lectureId, p]));
    const last = [...progress].sort((a, b) => +b.updatedAt - +a.updatedAt)[0];
    const done = progress.filter((p) => p.completed).length;
    const [cert, review] = await Promise.all([
      this.prisma.certificate.findUnique({ where: { userId_courseId: { userId: user.id, courseId: c.id } }, select: { code: true, issuedAt: true } }),
      this.prisma.review.findUnique({ where: { userId_courseId: { userId: user.id, courseId: c.id } }, select: { id: true, rating: true, body: true, status: true, instructorReply: true, createdAt: true, updatedAt: true } }),
    ]);
    return {
      id: c.id,
      slug: c.slug,
      title: c.title,
      subtitle: c.subtitle,
      instructor: { ...c.instructor, taughtBy: c.taughtBy ?? null },
      thumbnailUrl: this.media.imageUrl(c.coverKey),
      access,
      progress: { total: lectureIds.length, completed: done, percent: lectureIds.length ? Math.round((done / lectureIds.length) * 100) : 0 },
      lastLectureId: last?.lectureId ?? null,
      certificate: cert,
      myReview: review,
      // Reviews inside the learning view (owner 2026-11-25): the same numbers as the public course page.
      rating: { average: Math.round(c.ratingAvg * 10) / 10, count: c.ratingCount },
      accessInfo: await this.accessInfo(user.id, c.id),
      packageFiles: await this.prisma.courseResource.findMany({ where: { courseId: c.id }, orderBy: { position: 'asc' }, select: { id: true, title: true, sizeBytes: true, mime: true } }),
      canReview: access === 'enrolled',
      // Search inside videos needs captions only; the assistant and study notes exist only with an AI key (docs/AI_LEARNING.md).
      study: { search: c.sections.some((s) => s.lectures.some((l) => !!l.videoAsset?.captionsKey)), assistant: learningAiEnabled(), notes: learningAiEnabled() },
      sections: c.sections.map((s) => ({
        id: s.id,
        title: s.title,
        lectures: s.lectures.map((l) => ({
          id: l.id,
          title: l.title,
          type: l.type,
          summary: l.summary,
          durationSec: l.durationSec,
          isPreview: l.isPreview,
          articleMd: l.type === 'article' ? l.articleMd : undefined,
          videoStatus: l.videoAsset?.status ?? null,
          hasCaptions: !!l.videoAsset?.captionsKey,
          // data saver: about how many bytes the lesson takes at each setting (packaged videos only)
          sizes: l.videoAsset?.hlsStatus === 'ready' ? sizesOf(l.videoAsset.hlsSizes) ?? null : null,
          hasQuiz: !!l.quiz,
          resources: l.resources,
          progress: { positionSec: byLecture.get(l.id)?.positionSec ?? 0, completed: byLecture.get(l.id)?.completed ?? false },
        })),
      })),
    };
  }

  async playback(user: AuthUser, lectureId: string, ctx: { ip?: string | null; userAgent?: string | null } = {}) {
    const { lecture, access } = await this.requireLectureAccess(user, lectureId, { allowPreview: true });
    if (!lecture.videoAsset) throw badRequest('This lecture has no video', 'no_video');
    if (lecture.videoAsset.status !== 'ready') throw badRequest('This video is still processing', 'video_not_ready');
    // Paid content for enrolled learners, owners and admins: encrypted HLS through a session (content protection).
    // Free previews and videos not packaged yet: the short-lived signed file, as before.
    if (access) {
      const p = await this.protection?.session(lecture.videoAsset, user, { lectureId, ...ctx });
      if (p) return p;
    }
    return this.media.playback(lecture.videoAsset, user.id);
  }

  async saveProgress(user: AuthUser, lectureId: string, input: { positionSec: number; completed?: boolean; played?: [number, number][] }) {
    const { lecture, access } = await this.requireLectureAccess(user, lectureId);
    if (!access) throw forbidden('Enrol in this course to track progress', 'not_enrolled');
    const pos = lecture.durationSec > 0 ? Math.min(input.positionSec, lecture.durationSec) : input.positionSec;
    const existing = await this.prisma.lectureProgress.findUnique({ where: { userId_lectureId: { userId: user.id, lectureId } } });
    const completed = (existing?.completed ?? false) || !!input.completed; // completion is sticky
    // Unique seconds watched: merged with what was already played, so replays never add (docs/ACCESS_AND_REFUNDS.md).
    const ranges = mergeRanges([...parseRanges(existing?.watchedRanges), ...(input.played ?? [])], lecture.durationSec);
    const watched = { watchedRanges: ranges as unknown as object, watchedSec: rangeSeconds(ranges) };
    const row = await this.prisma.lectureProgress.upsert({
      where: { userId_lectureId: { userId: user.id, lectureId } },
      create: { userId: user.id, lectureId, positionSec: pos, completed, ...watched },
      update: { positionSec: pos, completed, ...watched },
    });
    const course = await this.progressFor(user.id, lecture.section.courseId);
    const certificateCode = row.completed ? await this.issueIfComplete(user, lecture.section.courseId, course) : null;
    return { lectureId, positionSec: row.positionSec, completed: row.completed, courseProgress: course, certificateCode };
  }

  async resources(user: AuthUser, lectureId: string) {
    await this.requireLectureAccess(user, lectureId);
    const items = await this.prisma.resource.findMany({ where: { lectureId }, select: { id: true, title: true, sizeBytes: true, mime: true }, orderBy: { createdAt: 'asc' } });
    return { items };
  }

  async download(user: AuthUser, resourceId: string) {
    const r = await this.prisma.resource.findUnique({ where: { id: resourceId } });
    if (!r) throw notFound('Resource');
    const { lecture } = await this.requireLectureAccess(user, r.lectureId);
    await this.recordDownload(user.id, lecture.section.courseId, { resourceId: r.id, title: r.title });
    const ttl = 300;
    const filename = r.storageKey.split('/').pop() ?? 'download';
    return { url: await this.storage.presignGet(r.storageKey, ttl, { downloadName: filename }), expiresAt: new Date(Date.now() + ttl * 1000).toISOString(), filename };
  }

  /** Complete course package file: same rule as lesson files (owner, admin, or an active enrolment). */
  async downloadPackageFile(user: AuthUser, id: string) {
    const r = await this.prisma.courseResource.findUnique({ where: { id }, include: { course: { select: { id: true, instructorId: true } } } });
    if (!r) throw notFound('File');
    if (!(await this.access(user, r.course))) throw forbidden('Enrol in this course to download its files', 'not_enrolled');
    await this.recordDownload(user.id, r.course.id, { courseResourceId: r.id, title: r.title });
    const ttl = 300;
    const filename = r.storageKey.split('/').pop() ?? 'download';
    return { url: await this.storage.presignGet(r.storageKey, ttl, { downloadName: filename }), expiresAt: new Date(Date.now() + ttl * 1000).toISOString(), filename };
  }

  private async quizFor(user: AuthUser, lectureId: string) {
    await this.requireLectureAccess(user, lectureId);
    const quiz = await this.prisma.quiz.findUnique({ where: { lectureId } });
    if (!quiz) throw notFound('Quiz');
    return quiz;
  }

  /**
   * The questions a student sees for one attempt (owner 2026-11-28): the quiz's own bank, plus the lesson quizzes of the
   * module or course for pooled assessments, sampled when `sampleSize` is set. Answers are never sent before an attempt.
   * The draw is signed so a sampled attempt is graded on exactly the questions handed out.
   */
  async getQuiz(user: AuthUser, lectureId: string) {
    const quiz = await this.quizFor(user, lectureId);
    const settings = (quiz.settings ?? {}) as QuizSettings;
    const pool = await this.quizPool(quiz);
    const drawn = draw(pool, settings.sampleSize);
    const [last, best, attempts, marks] = await Promise.all([
      this.prisma.quizAttempt.findFirst({ where: { userId: user.id, quizId: quiz.id }, orderBy: { at: 'desc' }, select: { score: true, at: true } }),
      this.prisma.quizAttempt.aggregate({ where: { userId: user.id, quizId: quiz.id }, _max: { score: true } }),
      this.prisma.quizAttempt.count({ where: { userId: user.id, quizId: quiz.id } }),
      this.prisma.quizBookmark.findMany({ where: { userId: user.id, quizId: quiz.id }, select: { questionId: true } }),
    ]);
    return {
      id: quiz.id,
      lectureId,
      kind: settings.kind ?? 'lesson',
      scenario: settings.scenario ?? null,
      scenarioCode: settings.scenarioCode ?? null,
      poolSize: pool.length,
      draw: signDraw(env().SESSION_SECRET, user.id, quiz.id, drawn.map((p) => p.id)),
      questions: drawn.map((p, i) => ({
        index: i,
        id: p.id,
        q: p.q.q,
        options: p.q.options,
        ...(p.q.code ? { code: p.q.code } : {}),
        ...(p.q.type ? { type: p.q.type } : {}),
        ...(p.q.difficulty ? { difficulty: p.q.difficulty } : {}),
        ...(p.q.topic ? { topic: p.q.topic } : {}),
        ...(p.q.fixedOrder ? { fixedOrder: true } : {}),
      })),
      lastAttempt: last,
      bestScore: best._max.score ?? null,
      attempts,
      bookmarks: marks.map((m) => m.questionId),
    };
  }

  /**
   * Grades an attempt. Two forms: the original `answers` (one per question, in order) and, since 2026-11-28,
   * `responses` by question id with the signed draw. `mode: "retry"` grades a practice round on missed questions:
   * explained like any attempt, but not recorded and never completes the lesson (scores stay comparable).
   */
  async submitQuiz(user: AuthUser, lectureId: string, input: number[] | { responses: { id: string; choice: number }[]; draw?: string; mode?: 'full' | 'retry' }) {
    const quiz = await this.quizFor(user, lectureId);
    const pool = await this.quizPool(quiz);
    const byId = new Map(pool.map((p) => [p.id, p]));
    let asked: { p: PoolQuestion; chosen: number }[];
    let mode: 'full' | 'retry' = 'full';
    if (Array.isArray(input)) {
      const own = pool.filter((p) => p.own);
      if (input.length !== own.length) throw badRequest(`Expected ${own.length} answers`, 'answer_count');
      asked = own.map((p, i) => ({ p, chosen: input[i]! }));
    } else {
      mode = input.mode ?? 'full';
      const seen = new Set<string>();
      asked = input.responses.map((r) => {
        const p = byId.get(r.id);
        if (!p) throw badRequest('That question is not part of this quiz', 'unknown_question');
        if (seen.has(r.id)) throw badRequest('A question was answered twice', 'answer_count');
        seen.add(r.id);
        return { p, chosen: r.choice };
      });
      if (mode === 'full') {
        const ids = input.draw ? verifyDraw(env().SESSION_SECRET, user.id, quiz.id, input.draw) : null;
        if (!ids) throw badRequest('This attempt has expired: reload the quiz', 'invalid_draw');
        if (ids.length !== seen.size || ids.some((id) => !seen.has(id))) throw badRequest(`Expected ${ids.length} answers`, 'answer_count');
      }
    }
    const videoOf = await this.videoLessons(pool);
    // An assessment question names the lesson it comes from; a lesson quiz belongs to the video before it.
    const watchOf = (p: PoolQuestion) => (p.q.lessonId ? (videoOf.get(p.q.lessonId) === p.q.lessonId ? p.q.lessonId : undefined) : videoOf.get(p.lectureId));
    const results = asked.map(({ p, chosen }, index) => ({
      index,
      id: p.id,
      chosen,
      correct: p.q.correct,
      isCorrect: chosen === p.q.correct,
      why: p.q.why,
      ...(p.q.explanations ? { explanations: p.q.explanations } : {}),
      ...(p.q.takeaway ? { takeaway: p.q.takeaway } : {}),
      ...(p.q.topic ? { topic: p.q.topic } : {}),
      ...(p.q.difficulty ? { difficulty: p.q.difficulty } : {}),
      ...(p.q.timestamp !== undefined && watchOf(p) ? { timestamp: p.q.timestamp, videoLectureId: watchOf(p)! } : {}),
      ...(p.q.related?.length ? { related: p.q.related.filter((r) => videoOf.get(r.lessonId) === r.lessonId).map((r) => ({ videoLectureId: r.lessonId, timestamp: r.timestamp })) } : {}),
    }));
    const right = results.filter((r) => r.isCorrect).length;
    const score = results.length ? Math.round((right / results.length) * 100) : 0;
    const byTopic = new Map<string, { topic: string; correct: number; total: number }>();
    for (const r of results) {
      if (!r.topic) continue;
      const t = byTopic.get(r.topic) ?? { topic: r.topic, correct: 0, total: 0 };
      t.total++;
      if (r.isCorrect) t.correct++;
      byTopic.set(r.topic, t);
    }
    const topics = [...byTopic.values()];
    if (mode === 'retry') return { score, passed: false, practice: true, results, topics };

    const answers: AttemptAnswersV2 | number[] = Array.isArray(input) ? input : { v: 2, mode: 'full', items: results.map((r) => ({ id: r.id, chosen: r.chosen, correct: r.isCorrect })) };
    await this.prisma.quizAttempt.create({ data: { userId: user.id, quizId: quiz.id, score, answers: answers as unknown as Prisma.InputJsonValue } });
    const best = await this.prisma.quizAttempt.aggregate({ where: { userId: user.id, quizId: quiz.id }, _max: { score: true } });
    const passed = score >= QUIZ_PASS_PERCENT;
    const base = { score, passed, results, topics, bestScore: best._max.score ?? score };
    if (passed) {
      await this.prisma.lectureProgress.upsert({
        where: { userId_lectureId: { userId: user.id, lectureId } },
        create: { userId: user.id, lectureId, completed: true },
        update: { completed: true },
      });
      const lecture = await this.prisma.lecture.findUnique({ where: { id: lectureId }, select: { section: { select: { courseId: true } } } });
      if (lecture) {
        const certificateCode = await this.issueIfComplete(user, lecture.section.courseId, await this.progressFor(user.id, lecture.section.courseId));
        return { ...base, certificateCode };
      }
    }
    return base;
  }

  /** Marks or unmarks a question to review again (only questions of this quiz). */
  async bookmarkQuestion(user: AuthUser, lectureId: string, questionId: string, on: boolean) {
    const quiz = await this.quizFor(user, lectureId);
    if (!(await this.quizPool(quiz)).some((p) => p.id === questionId)) throw notFound('Question');
    const key = { userId: user.id, quizId: quiz.id, questionId };
    if (on) await this.prisma.quizBookmark.upsert({ where: { userId_quizId_questionId: key }, create: key, update: {} });
    else await this.prisma.quizBookmark.deleteMany({ where: key });
    return { questionId, bookmarked: on };
  }

  /** The quiz's own questions, then (pooled assessments) the lesson quizzes of its module or course. */
  private async quizPool(quiz: { id: string; lectureId: string; questions: unknown; settings: unknown }): Promise<PoolQuestion[]> {
    const own: PoolQuestion[] = ((quiz.questions ?? []) as QuizQuestion[]).map((q) => ({ id: questionId(q), q, lectureId: quiz.lectureId, own: true }));
    const settings = (quiz.settings ?? {}) as QuizSettings;
    if (settings.pool !== 'module' && settings.pool !== 'course') return own;
    const lecture = await this.prisma.lecture.findUniqueOrThrow({ where: { id: quiz.lectureId }, select: { sectionId: true, section: { select: { courseId: true } } } });
    const others = await this.prisma.quiz.findMany({
      where: { id: { not: quiz.id }, lecture: settings.pool === 'module' ? { sectionId: lecture.sectionId } : { section: { courseId: lecture.section.courseId } } },
      select: { id: true, lectureId: true, questions: true, settings: true },
      orderBy: [{ lecture: { section: { position: 'asc' } } }, { lecture: { position: 'asc' } }],
    });
    const seen = new Set(own.map((p) => p.id));
    const out: PoolQuestion[] = [...own];
    for (const o of others) {
      const kind = ((o.settings ?? {}) as QuizSettings).kind;
      if (kind && kind !== 'lesson') continue;
      for (const q of (o.questions ?? []) as unknown as QuizQuestion[]) {
        const id = `${o.id.slice(0, 8)}.${questionId(q)}`;
        if (seen.has(id)) continue;
        seen.add(id);
        out.push({ id, q, lectureId: o.lectureId, own: false });
      }
    }
    return out;
  }

  /**
   * For "Watch this part": the video lesson each quiz belongs to (the nearest video before it in its module), and the
   * named lessons of assessment questions (kept only when they are video lessons of the same course: id → itself).
   */
  private async videoLessons(pool: PoolQuestion[]): Promise<Map<string, string>> {
    const quizLectures = [...new Set(pool.filter((p) => p.q.timestamp !== undefined && !p.q.lessonId).map((p) => p.lectureId))];
    const named = [...new Set(pool.flatMap((p) => [p.q.lessonId, ...(p.q.related ?? []).map((r) => r.lessonId)]).filter((x): x is string => !!x))];
    const out = new Map<string, string>();
    if (named.length && pool[0]) {
      const course = await this.prisma.lecture.findUnique({ where: { id: pool[0].lectureId }, select: { section: { select: { courseId: true } } } });
      const ok = await this.prisma.lecture.findMany({ where: { id: { in: named }, type: 'video', section: { courseId: course?.section.courseId ?? '' } }, select: { id: true } });
      for (const l of ok) out.set(l.id, l.id);
    }
    if (!quizLectures.length) return out;
    const rows = await this.prisma.lecture.findMany({ where: { id: { in: quizLectures } }, select: { id: true, sectionId: true, position: true } });
    const siblings = await this.prisma.lecture.findMany({ where: { sectionId: { in: [...new Set(rows.map((r) => r.sectionId))] }, type: 'video' }, select: { id: true, sectionId: true, position: true } });
    for (const r of rows) {
      const before = siblings.filter((x) => x.sectionId === r.sectionId && x.position < r.position).sort((a, b) => b.position - a.position)[0];
      if (before) out.set(r.id, before.id);
    }
    return out;
  }

  async review(user: AuthUser, slug: string, input: { rating: number; body: string }) {
    const c = await this.prisma.course.findUnique({ where: { slug }, select: { id: true, instructorId: true } });
    if (!c) throw notFound('Course');
    const e = await this.prisma.enrollment.findUnique({ where: { userId_courseId: { userId: user.id, courseId: c.id } } });
    if (!e || e.revokedAt) throw forbidden('Only enrolled students can review this course', 'not_enrolled');
    const review = await this.prisma.review.upsert({
      where: { userId_courseId: { userId: user.id, courseId: c.id } },
      create: { userId: user.id, courseId: c.id, rating: input.rating, body: input.body },
      update: { rating: input.rating, body: input.body },
    });
    await recalcRating(this.prisma, c.id);
    const course = await this.prisma.course.findUniqueOrThrow({ where: { id: c.id }, select: { ratingAvg: true, ratingCount: true } });
    // An edit never un-hides a review an admin hid (moderation stays in force); the student sees its status.
    return { ...review, rating: review.rating, courseRating: { average: Math.round(course.ratingAvg * 10) / 10, count: course.ratingCount } };
  }

  async certificate(user: AuthUser, slug: string) {
    const c = await this.prisma.course.findUnique({ where: { slug }, select: { id: true, instructorId: true } });
    if (!c) throw notFound('Course');
    // An earned certificate is kept for good: new lessons or the end of the access period never take it away.
    const existing = await this.prisma.certificate.findUnique({ where: { userId_courseId: { userId: user.id, courseId: c.id } } });
    if (existing) return certView(existing);
    if (!(await this.earnsCertificate(user, c))) throw forbidden('Only enrolled students earn certificates', 'not_enrolled');
    const p = await this.progressFor(user.id, c.id);
    if (p.total === 0 || p.completed < p.total) throw conflict(`Complete every lecture first (${p.completed}/${p.total})`, 'not_complete');
    return certView(await this.issue(user.id, c.id));
  }

  /** Creates the certificate (one per learner and course, enforced by the unique key) and queues the completion email. */
  private async issue(userId: string, courseId: string, opts: { issuedAt?: Date; issuedBy?: 'recovered'; actorId?: string } = {}) {
    try {
      const cert = await this.prisma.certificate.create({ data: { userId, courseId, code: `DEL-${randomToken(9).replace(/[-_]/g, 'X').toUpperCase()}`, ...(opts.issuedAt ? { issuedAt: opts.issuedAt } : {}), ...(opts.issuedBy ? { issuedBy: opts.issuedBy } : {}) } });
      await this.audit.log({ actorId: opts.actorId ?? userId, action: opts.issuedBy === 'recovered' ? 'certificate.recovered' : 'certificate.issued', targetType: 'certificate', targetId: cert.id, meta: { courseId, code: cert.code, userId } });
      await this.sendCompletionEmail(cert).catch(() => undefined);
      return cert;
    } catch (e) {
      // Two requests finishing the course at once: the unique (user, course) keeps one certificate.
      const again = await this.prisma.certificate.findUnique({ where: { userId_courseId: { userId, courseId } } });
      if (again) return again;
      throw e;
    }
  }

  /**
   * The completion email (owner 2026-11-28; docs/CERTIFICATES.md › Completion email): congratulations, completion date,
   * the certificate (page, PDF, verification link, LinkedIn), 2–3 next courses from the recommendation engine (owned ones
   * never), the dashboard, and a rating ask when the learner hasn't reviewed. The dedupe key makes it one email per
   * certificate whatever retries happen; a super admin's resend uses `completed:<id>:resend:<n>`. The worker records
   * sent / failed on the certificate (emailStatus).
   */
  private async sendCompletionEmail(cert: { id: string; userId: string; courseId: string; code: string; issuedAt: Date }, dedupeKey = `completed:${cert.id}`) {
    if (!this.jobs) return false;
    const { userId, courseId } = cert;
    const [user, course, review] = await Promise.all([
      this.prisma.user.findUnique({ where: { id: userId }, select: { id: true, email: true, name: true, status: true, roles: true } }),
      this.prisma.course.findUnique({ where: { id: courseId }, select: { title: true, slug: true } }),
      this.prisma.review.findUnique({ where: { userId_courseId: { userId, courseId } }, select: { id: true } }),
    ]);
    if (!user || user.status !== 'active' || !course) {
      await this.prisma.certificate.update({ where: { id: cert.id }, data: { emailStatus: 'skipped', emailError: 'Account not active' } }).catch(() => undefined);
      return false;
    }
    const web = env().WEB_URL.replace(/\/+$/, '');
    const certUrl = certificateUrl(web, cert.code);
    const next = this.recs
      ? await this.recs.recommend({ location: 'completion', sourceIds: [courseId], viewer: { id: user.id, email: user.email, name: user.name, roles: user.roles } as AuthUser }).catch(() => [])
      : [];
    const queued = await this.jobs.sendEmail({
      to: user.email,
      template: 'course-completed',
      dedupeKey,
      track: { certificateId: cert.id },
      data: {
        name: user.name, course: course.title, slug: course.slug, code: cert.code, certUrl,
        pdfUrl: `${env().API_URL.replace(/\/$/, '')}/api/certificates/${encodeURIComponent(cert.code)}/certificate.pdf`,
        completedOn: cert.issuedAt.toISOString(),
        dashboardUrl: `${web}/student`,
        linkedInUrl: linkedInAddUrl({ courseTitle: course.title, issuedAt: cert.issuedAt, code: cert.code, certUrl }),
        reviewed: !!review,
        next: next.filter((r) => !r.owned).slice(0, 3).map((r) => ({ title: r.title, url: `${web}/courses/${r.slug}`, priceCents: r.priceCents, currency: r.currency, reason: r.reason })),
      },
    });
    await this.prisma.certificate.update({
      where: { id: cert.id },
      data: queued ? { emailStatus: 'queued', emailQueuedAt: new Date(), emailError: null } : { emailStatus: 'failed', emailError: 'The email queue was unavailable' },
    }).catch(() => undefined);
    return queued;
  }

  /**
   * A certificate is earned by the learner's own active enrolment, whatever other roles they hold: an admin or super
   * admin who enrolled and finished gets one (access() answers 'admin' first, so it can't be used here; root cause of
   * the 2026-11-28 "Only enrolled students earn certificates" report). A course's own instructor never certifies
   * themselves; an admin without an enrolment never gets one; a refunded or expired enrolment earns nothing new (a
   * certificate already earned is kept for good).
   */
  private async earnsCertificate(user: { id: string }, course: { id: string; instructorId: string }) {
    if (course.instructorId === user.id) return false;
    const e = await this.prisma.enrollment.findUnique({ where: { userId_courseId: { userId: user.id, courseId: course.id } } });
    return hasAccess(e);
  }

  /**
   * Automatic issuance (owner 2026-11-27): the moment an enrolled learner has completed every lesson, the certificate is
   * created (code, date, verification record); nobody has to request or sign it. Returns its code, or null.
   */
  private async issueIfComplete(user: AuthUser, courseId: string, progress: { total: number; completed: number }) {
    if (progress.total === 0 || progress.completed < progress.total) return null;
    const existing = await this.prisma.certificate.findUnique({ where: { userId_courseId: { userId: user.id, courseId } }, select: { code: true } });
    if (existing) return existing.code;
    const c = await this.prisma.course.findUnique({ where: { id: courseId }, select: { id: true, instructorId: true } });
    if (!c || !(await this.earnsCertificate(user, c))) return null;
    return (await this.issue(user.id, courseId)).code;
  }

  /** The celebration played (owner 2026-11-28: once, on any device). Only the certificate's owner; idempotent. */
  async celebrated(user: AuthUser, slug: string) {
    const c = await this.prisma.course.findUnique({ where: { slug }, select: { id: true } });
    if (!c) throw notFound('Course');
    const cert = await this.prisma.certificate.findUnique({ where: { userId_courseId: { userId: user.id, courseId: c.id } }, select: { id: true, celebratedAt: true } });
    if (!cert) throw notFound('Certificate');
    if (cert.celebratedAt) return { celebratedAt: cert.celebratedAt };
    const row = await this.prisma.certificate.update({ where: { id: cert.id }, data: { celebratedAt: new Date() }, select: { celebratedAt: true } });
    return { celebratedAt: row.celebratedAt };
  }

  /**
   * Learners who finished every lesson of a course with an active enrolment but have no certificate (before the
   * 2026-11-28 eligibility fix, admins who enrolled). The course's own instructor is never a candidate.
   */
  async missingCertificates() {
    const rows = await this.prisma.$queryRaw<{ userId: string; courseId: string; completedAt: Date }[]>`
      WITH totals AS (
        SELECT s."courseId", count(l.id)::int AS total FROM lectures l JOIN sections s ON s.id = l."sectionId" GROUP BY s."courseId"
      ), done AS (
        SELECT p."userId", s."courseId", count(*)::int AS done, max(p."updatedAt") AS "completedAt"
        FROM lecture_progress p JOIN lectures l ON l.id = p."lectureId" JOIN sections s ON s.id = l."sectionId"
        WHERE p.completed GROUP BY p."userId", s."courseId"
      )
      SELECT d."userId", d."courseId", d."completedAt" FROM done d
      JOIN totals t ON t."courseId" = d."courseId" AND t.total > 0 AND d.done >= t.total
      JOIN courses c ON c.id = d."courseId" AND c."instructorId" <> d."userId"
      WHERE NOT EXISTS (SELECT 1 FROM certificates x WHERE x."userId" = d."userId" AND x."courseId" = d."courseId")
      LIMIT 500`;
    const out: { userId: string; courseId: string; completedAt: Date }[] = [];
    for (const r of rows) {
      const e = await this.prisma.enrollment.findUnique({ where: { userId_courseId: { userId: r.userId, courseId: r.courseId } } });
      if (hasAccess(e)) out.push(r);
    }
    return out;
  }

  /**
   * Issues the missing certificates (super admin, or `npm run certificates:recover`). Idempotent: the unique key keeps one
   * certificate per learner and course, so running it twice issues nothing new. The certificate is dated when the learner
   * finished (their last completed lesson); each gets the completion email once (same dedupe key). Audited per
   * certificate (certificate.recovered) and per run.
   */
  async recoverCertificates(actorId: string | null, dryRun = false) {
    const missing = await this.missingCertificates();
    const issued: { code: string; userId: string; courseId: string }[] = [];
    if (!dryRun) {
      for (const m of missing) {
        const cert = await this.issue(m.userId, m.courseId, { issuedAt: m.completedAt, issuedBy: 'recovered', actorId: actorId ?? undefined });
        issued.push({ code: cert.code, userId: m.userId, courseId: m.courseId });
      }
      await this.audit.log({ actorId, action: 'certificate.recovery_run', targetType: 'certificate', targetId: null, meta: { found: missing.length, issued: issued.length } });
    }
    return { found: missing.length, issued: issued.length, codes: issued.map((i) => i.code) };
  }

  /** Super admin: send the completion email again (a new dedupe key per resend; the certificate never changes). */
  async resendCompletionEmail(actorId: string, code: string) {
    const cert = await this.prisma.certificate.findUnique({ where: { code } });
    if (!cert) throw notFound('Certificate');
    if (cert.revokedAt) throw conflict('This certificate is revoked; restore it before sending the email', 'revoked');
    const n = cert.emailResends + 1;
    await this.prisma.certificate.update({ where: { id: cert.id }, data: { emailResends: n } });
    const queued = await this.sendCompletionEmail(cert, `completed:${cert.id}:resend:${n}`);
    await this.audit.log({ actorId, action: 'certificate.email_resent', targetType: 'certificate', targetId: cert.id, meta: { code, resend: n, queued } });
    return { code, queued, resend: n };
  }

  /** Super Admin › Certificates: the completion workflow at a glance (real records only). */
  async completionSummary(days = 30) {
    const since = new Date(Date.now() - days * 86400_000);
    const [total, recent, revoked, recovered, byStatus, celebrated, missing, failed] = await Promise.all([
      this.prisma.certificate.count(),
      this.prisma.certificate.count({ where: { issuedAt: { gte: since } } }),
      this.prisma.certificate.count({ where: { revokedAt: { not: null } } }),
      this.prisma.certificate.count({ where: { issuedBy: 'recovered' } }),
      this.prisma.certificate.groupBy({ by: ['emailStatus'], _count: { _all: true } }),
      this.prisma.certificate.count({ where: { celebratedAt: { not: null } } }),
      this.missingCertificates(),
      this.prisma.certificate.findMany({
        where: { emailStatus: 'failed' }, orderBy: { issuedAt: 'desc' }, take: 20,
        select: { code: true, issuedAt: true, emailError: true, user: { select: { name: true } }, course: { select: { title: true } } },
      }),
    ]);
    const email: Record<string, number> = { sent: 0, queued: 0, failed: 0, skipped: 0, unknown: 0 };
    for (const r of byStatus) email[r.emailStatus ?? 'unknown'] = (email[r.emailStatus ?? 'unknown'] ?? 0) + r._count._all;
    return { days, certificates: { total, recent, revoked, recovered, celebrated }, email, missing: missing.length, failedEmails: failed };
  }

  async myCertificates(userId: string) {
    const rows = await this.prisma.certificate.findMany({
      where: { userId },
      orderBy: { issuedAt: 'desc' },
      select: { code: true, issuedAt: true, revokedAt: true, course: { select: { id: true, slug: true, title: true, coverKey: true } } },
    });
    const web = env().WEB_URL;
    // Kept for good: also for courses whose access has ended; revoked ones are listed as revoked (no sharing links).
    return {
      items: rows.map(({ revokedAt, course, ...r }) => {
        const url = certificateUrl(web, r.code);
        const valid = !revokedAt;
        return {
          ...r, status: valid ? 'valid' : 'revoked', url,
          linkedInUrl: valid ? linkedInAddUrl({ courseTitle: course.title, issuedAt: r.issuedAt, code: r.code, certUrl: url }) : null,
          course: { slug: course.slug, title: course.title, thumbnailUrl: this.media.imageUrl(course.coverKey) },
        };
      }),
    };
  }
}

export async function recalcRating(prisma: PrismaService, courseId: string) {
  const agg = await prisma.review.aggregate({ where: { courseId, status: 'visible' }, _avg: { rating: true }, _count: { _all: true } });
  await prisma.course.update({ where: { id: courseId }, data: { ratingAvg: agg._avg.rating ?? 0, ratingCount: agg._count._all } });
}

type CourseRefund = Awaited<ReturnType<RefundsService['courseStatus']>> extends Map<string, infer V> ? V : never;

/** The refund block the Student Studio shows (null when the course wasn't bought, e.g. free or granted). */
function refundSummary(r: CourseRefund | undefined) {
  if (!r) return null;
  return {
    state: r.state, orderId: r.orderId, purchasedAt: r.purchasedAt, deadline: r.deadline, daysLeft: r.daysLeft, watchedPercent: r.watchedPercent,
    maxWatchedPercent: r.maxWatchedPercent, windowDays: r.windowDays, reasons: r.reasons, message: r.message, policyVersion: r.policyVersion,
  };
}
