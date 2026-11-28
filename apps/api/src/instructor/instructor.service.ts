import { ownsResourceKey } from '../common/storage-keys';
import { quizProblems, type QuizQuestion, type QuizSettings } from '../learning/quiz-model';
import { reviewerWatch, watchOf } from '../access/consumption';
import { env } from '../config/env';
import { JobsService } from '../common/jobs';
import { Injectable, Optional } from '@nestjs/common';
import { CoversService } from '../covers/covers.service';
import { Prisma } from '../generated/prisma/client';
import type { LectureType } from '../generated/prisma/enums';
import { AuditService } from '../common/audit.service';
import { Actor } from '../common/auth-context';
import { can } from '../common/permissions';
import { badRequest, conflict, notFound } from '../common/errors';
import { PrismaService } from '../common/prisma.service';
import { StorageService } from '../common/storage.service';
import { slugify } from '../common/util';
import { MediaService } from '../media/media.service';
import * as T from './course-tree';
import { OPEN_REVISION, RevisionsService } from './revisions.service';

export interface CourseInput {
  title?: string;
  subtitle?: string;
  description?: string;
  language?: string;
  level?: 'beginner' | 'intermediate' | 'advanced';
  objectives?: string[];
  requirements?: string[];
  priceCents?: number;
  categoryId?: string | null;
  thumbnailKey?: string | null;
  promoVideoAssetId?: string | null;
  taughtBy?: string | null;
}

export interface LectureInput {
  title?: string;
  type?: LectureType;
  isPreview?: boolean;
  articleMd?: string | null;
  summary?: string;
  videoAssetId?: string | null;
  sectionId?: string;
}

export type QuizQuestionInput = QuizQuestion;

const EDITABLE_LOCKED = new Set(['in_review']);

type Version = 'live' | 'draft';

/**
 * Instructor studio. EVERY query is scoped by the caller's user id (ownership is enforced here, in the service
 * layer, not only in controllers): another instructor's course simply does not exist for you (404).
 *
 * Published courses are never edited in place: every edit goes to the course's draft revision (RevisionsService),
 * which an admin reviews; the live course only changes when the revision is approved. Other statuses (draft,
 * changes requested, rejected, unpublished) are edited directly, as before.
 */
@Injectable()
export class InstructorService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly audit: AuditService,
    private readonly media: MediaService,
    private readonly storage: StorageService,
    private readonly revisions: RevisionsService,
    @Optional() private readonly covers?: CoversService,
    @Optional() private readonly jobs?: JobsService,
  ) {}

  // ---------- profile ----------
  /**
   * Any signed-in student applies; DEL (a super admin, or an admin with instructors.review) decides. One open application
   * at a time; after "needs more information" or a rejection the applicant updates it and sends it again.
   */
  async apply(a: Actor, input: { headline: string; bio: string; website?: string | null; expertise: string[]; experience: string; plannedCourses: string; extraInfo?: string }) {
    const existing = await this.prisma.instructorProfile.findUnique({ where: { userId: a.user.id } });
    if (existing?.status === 'approved') throw conflict('You are already an instructor', 'already_instructor');
    if (existing?.status === 'pending' || existing?.status === 'under_review') throw conflict('Your application is already under review', 'already_applied');
    const data = {
      headline: input.headline, bio: input.bio, website: input.website ?? null,
      expertise: Array.from(new Set(input.expertise.map((x) => x.trim()))), experience: input.experience, plannedCourses: input.plannedCourses, extraInfo: input.extraInfo ?? '',
      status: 'pending' as const, submittedAt: new Date(),
    };
    const profile = await this.prisma.instructorProfile.upsert({
      where: { userId: a.user.id },
      create: { userId: a.user.id, ...data },
      update: { ...data, reviewedById: null, reviewedAt: null },
    });
    await this.audit.log({ actorId: a.user.id, action: 'instructor.applied', targetType: 'instructor', targetId: a.user.id, ip: a.ip, meta: { resubmitted: !!existing } });
    if (this.jobs) {
      const web = env().WEB_URL;
      await this.jobs.sendEmail({ to: a.user.email, template: 'instructor-application-received', data: { name: a.user.name, link: `${web}/student/teach` } });
      const setting = await this.prisma.platformSetting.findUnique({ where: { key: 'notify_instructor_applications' } });
      if (!setting || setting.value === true || setting.value === 'true') {
        const staff = await this.prisma.user.findMany({ where: { roles: { has: 'super_admin' }, status: 'active' }, select: { email: true, name: true } });
        for (const s of staff) await this.jobs.sendEmail({ to: s.email, template: 'staff-instructor-application', data: { staffName: s.name, name: a.user.name, headline: input.headline, link: `${web}/admin/instructors` } });
      }
    }
    return profile;
  }

  async profile(userId: string) {
    const p = await this.prisma.instructorProfile.findUnique({ where: { userId } });
    if (!p) throw notFound('Instructor profile');
    const { stripeAccountId, ...rest } = p;
    return { ...rest, stripeConnected: !!stripeAccountId };
  }

  async updateProfile(userId: string, input: { headline?: string; bio?: string; website?: string | null }) {
    const r = await this.prisma.instructorProfile.updateMany({ where: { userId }, data: input });
    if (!r.count) throw notFound('Instructor profile');
    return this.profile(userId);
  }

  // ---------- courses ----------
  /** The single ownership gate: course must belong to `userId`. */
  async ownCourse(userId: string, courseId: string) {
    const c = await this.prisma.course.findFirst({ where: { id: courseId, instructorId: userId } });
    if (!c) throw notFound('Course');
    return c;
  }

  private async editableCourse(userId: string, courseId: string) {
    const c = await this.ownCourse(userId, courseId);
    if (EDITABLE_LOCKED.has(c.status)) throw conflict('The course is in review and cannot be edited right now', 'course_locked');
    return c;
  }

  async listCourses(userId: string) {
    const rows = await this.prisma.course.findMany({
      where: { instructorId: userId },
      orderBy: { updatedAt: 'desc' },
      include: {
        _count: { select: { enrollments: { where: { revokedAt: null } }, sections: true } },
        category: { select: { name: true, slug: true } },
        revisions: { where: { status: { in: OPEN_REVISION } }, orderBy: { createdAt: 'desc' }, take: 1, select: { id: true, status: true, reviewNote: true, submittedAt: true, updatedAt: true } },
      },
    });
    return {
      items: rows.map(({ _count, revisions, ...c }) => ({
        id: c.id,
        slug: c.slug,
        title: c.title,
        status: c.status,
        reviewNote: c.reviewNote,
        priceCents: c.priceCents,
        category: c.category,
        thumbnailUrl: this.media.imageUrl(c.coverKey),
        students: _count.enrollments,
        ratingAvg: c.ratingAvg,
        ratingCount: c.ratingCount,
        updatedAt: c.updatedAt,
        publishedAt: c.publishedAt,
        revision: c.status === 'published' ? (revisions[0] ?? null) : null,
      })),
    };
  }

  private async uniqueSlug(title: string) {
    const base = slugify(title);
    for (let i = 0; i < 50; i++) {
      const slug = i === 0 ? base : `${base}-${i + 1}`;
      if (!(await this.prisma.course.findUnique({ where: { slug }, select: { id: true } }))) return slug;
    }
    return `${base}-${Date.now().toString(36)}`;
  }

  private async validateCourseInput(userId: string, input: CourseInput) {
    if (input.categoryId && !(await this.prisma.category.findUnique({ where: { id: input.categoryId } }))) {
      throw badRequest('Choose a category from the list', 'invalid_category', [{ field: 'categoryId', message: 'Choose a category from the list' }]);
    }
    if (input.thumbnailKey && !input.thumbnailKey.startsWith(`images/${userId}/`)) {
      throw badRequest('Upload the thumbnail again', 'invalid_thumbnail', [{ field: 'thumbnailKey', message: 'Upload the thumbnail again' }]);
    }
    if (input.promoVideoAssetId) await this.media.ownedAsset(userId, input.promoVideoAssetId);
    // "Taught by" is for DEL's own courses: an instructor's course always shows the instructor (owner 2026-11-26).
    if (input.taughtBy) {
      const p = await this.prisma.instructorProfile.findUnique({ where: { userId }, select: { isPlatform: true } });
      if (!p?.isPlatform) throw badRequest('Only DevOps Easy Learning courses can show another instructor name', 'taught_by_platform_only', [{ field: 'taughtBy', message: 'Only for DEL courses' }]);
    }
    if (input.taughtBy !== undefined) input.taughtBy = input.taughtBy?.trim() || null;
  }

  async createCourse(a: Actor, input: CourseInput & { title: string }) {
    await this.validateCourseInput(a.user.id, input);
    const course = await this.prisma.course.create({
      data: { ...input, slug: await this.uniqueSlug(input.title), instructorId: a.user.id, status: 'draft' },
    });
    await this.audit.log({ actorId: a.user.id, action: 'course.created', targetType: 'course', targetId: course.id, ip: a.ip });
    // Every new course gets a standard cover straight away (template picked for its topic; changeable in the studio).
    await this.covers?.ensureCover(course.id);
    return this.courseDetail(a.user.id, course.id);
  }

  /**
   * InstructorCourse. For a published course with draft changes the content is the DRAFT (what the studio edits)
   * unless `version: 'live'` is asked for; `version` and `revision` say which one this is.
   */
  async courseDetail(userId: string, courseId: string, want?: Version) {
    await this.ownCourse(userId, courseId);
    const row = await this.prisma.course.findUniqueOrThrow({
      where: { id: courseId },
      include: { category: { select: { id: true, name: true, slug: true } } },
    });
    const rev = row.status === 'published' ? await this.revisions.open(courseId) : null;
    const live = await this.revisions.liveTree(courseId);
    const version: Version = rev && want !== 'live' ? 'draft' : 'live';
    const tree = version === 'draft' ? (rev!.snapshot as unknown as T.CourseTree) : live;
    const revision = rev ? await this.revisions.summary(rev, live) : null;
    return this.render(row, tree, version, revision);
  }

  /**
   * Preview one lesson as the studio edits it (the draft revision of a published course, or the course itself before
   * publishing): article, quiz with its answers, file names and a short-lived signed video URL. Only the course owner
   * and admins who review courses; everyone else gets 404, so draft content never reaches learners.
   */
  async previewLecture(a: Actor, courseId: string, lectureId: string) {
    const user = a.user;
    const course = await this.prisma.course.findUnique({ where: { id: courseId }, select: { id: true, instructorId: true, status: true } });
    if (!course || (course.instructorId !== user.id && !can(user, 'courses.review'))) throw notFound('Course');
    const rev = course.status === 'published' ? await this.revisions.open(courseId) : null;
    const tree = rev ? (rev.snapshot as unknown as T.CourseTree) : await this.revisions.liveTree(courseId);
    const found = T.allLectures(tree).find((x) => x.lecture.id === lectureId);
    if (!found) throw notFound('Lecture');
    const l = found.lecture;
    // Only the course owner's own uploads (the same rule as applying a revision).
    const asset = l.videoAssetId ? await this.prisma.videoAsset.findFirst({ where: { id: l.videoAssetId, ownerId: course.instructorId } }) : null;
    const video = asset
      ? { status: asset.status, durationSec: asset.durationSec, playback: asset.status === 'ready' ? await this.media.playback(asset, user.id) : null }
      : null;
    // A reviewer opening someone else's unpublished lesson is recorded, like the admin video playback.
    if (course.instructorId !== user.id) await this.audit.log({ actorId: user.id, action: 'course.draft_preview', targetType: 'course', targetId: courseId, ip: a.ip, meta: { lectureId } });
    return {
      version: rev ? 'draft' : 'live',
      section: { id: found.section.id, title: found.section.title },
      lecture: { id: l.id, title: l.title, type: l.type, isPreview: l.isPreview, durationSec: l.durationSec, articleMd: l.articleMd, summary: l.summary ?? '' },
      video,
      quiz: l.quiz?.length ? l.quiz : null,
      quizSettings: l.quizSettings ?? null,
      resources: l.resources.map((r) => ({ id: r.id, title: r.title, sizeBytes: r.sizeBytes, mime: r.mime })),
    };
  }

  private async render(
    row: Prisma.CourseGetPayload<{ include: { category: { select: { id: true; name: true; slug: true } } } }>,
    tree: T.CourseTree,
    version: Version,
    revision: unknown,
  ) {
    const lectures = T.allLectures(tree).map((x) => x.lecture);
    const assetIds = [...new Set([...lectures.map((l) => l.videoAssetId), tree.course.promoVideoAssetId].filter((x): x is string => !!x))];
    const assets = assetIds.length
      ? await this.prisma.videoAsset.findMany({ where: { id: { in: assetIds } }, select: { id: true, status: true, durationSec: true, captionsKey: true, provider: true } })
      : [];
    const byId = new Map(assets.map((x) => [x.id, x]));
    const videoView = (id: string | null) => {
      const v = id ? byId.get(id) : undefined;
      return v ? { id: v.id, status: v.status, durationSec: v.durationSec, hasCaptions: !!v.captionsKey, provider: v.provider } : null;
    };
    const c = tree.course;
    const category = c.categoryId === row.category?.id ? row.category : c.categoryId ? await this.prisma.category.findUnique({ where: { id: c.categoryId }, select: { id: true, name: true, slug: true } }) : null;
    return {
      id: row.id,
      slug: row.slug,
      instructorId: row.instructorId,
      status: row.status,
      reviewNote: row.reviewNote,
      publishedAt: row.publishedAt,
      lastVerifiedAt: row.lastVerifiedAt,
      ratingAvg: row.ratingAvg,
      ratingCount: row.ratingCount,
      studentCount: row.studentCount,
      currency: row.currency,
      createdAt: row.createdAt,
      updatedAt: row.updatedAt,
      ...c,
      category,
      thumbnailUrl: this.media.imageUrl(row.coverKey),
      coverTemplateId: row.coverTemplateId,
      promoVideo: videoView(c.promoVideoAssetId),
      version,
      revision,
      sections: tree.sections.map((s, si) => ({
        id: s.id,
        courseId: row.id,
        title: s.title,
        position: si,
        lectures: s.lectures.map((l, li) => {
          const video = videoView(l.videoAssetId);
          return {
            id: l.id,
            sectionId: s.id,
            title: l.title,
            position: li,
            type: l.type,
            videoAssetId: l.videoAssetId,
            articleMd: l.articleMd,
            summary: l.summary ?? '',
            durationSec: video?.status === 'ready' ? video.durationSec : l.durationSec,
            isPreview: l.isPreview,
            resources: l.resources.map((r) => ({ id: r.id, title: r.title, sizeBytes: r.sizeBytes, mime: r.mime })),
            video,
            quiz: l.quiz ? { questions: l.quiz, settings: l.quizSettings ?? null } : null,
          };
        }),
      })),
    };
  }

  async updateCourse(a: Actor, courseId: string, input: CourseInput) {
    const c = await this.editableCourse(a.user.id, courseId);
    await this.validateCourseInput(a.user.id, input);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.updateCourseFields(t, input));
      return this.courseDetail(a.user.id, courseId);
    }
    await this.prisma.course.update({ where: { id: courseId }, data: input });
    if (input.title !== undefined || input.categoryId !== undefined || input.priceCents !== undefined) await this.covers?.ensureCover(courseId);
    if (input.priceCents !== undefined) {
      await this.audit.log({ actorId: a.user.id, action: 'course.price_changed', targetType: 'course', targetId: courseId, ip: a.ip, meta: { priceCents: input.priceCents } });
    }
    return this.courseDetail(a.user.id, courseId);
  }

  async deleteCourse(a: Actor, courseId: string) {
    const c = await this.editableCourse(a.user.id, courseId);
    const sold = await this.prisma.orderLine.count({ where: { courseId } });
    const enrolled = await this.prisma.enrollment.count({ where: { courseId } });
    if (sold || enrolled || c.status === 'published') {
      throw conflict('Courses with students or sales cannot be deleted; ask an admin to unpublish instead', 'course_has_students');
    }
    await this.prisma.$transaction([this.prisma.cartItem.deleteMany({ where: { courseId } }), this.prisma.course.delete({ where: { id: courseId } })]);
    await this.audit.log({ actorId: a.user.id, action: 'course.deleted', targetType: 'course', targetId: courseId, ip: a.ip, meta: { title: c.title } });
    return { ok: true };
  }

  /** Submit a new/changed course for review; for a published course this submits its draft revision. */
  async submit(a: Actor, courseId: string) {
    const c = await this.ownCourse(a.user.id, courseId);
    if (c.archivedAt) throw conflict('DevOps Easy Learning archived this course. Contact support to restore it.', 'course_archived');
    if (c.status === 'published') {
      await this.revisions.submit(a, courseId);
      return this.courseDetail(a.user.id, courseId);
    }
    if (!['draft', 'changes_requested', 'unpublished', 'rejected'].includes(c.status)) {
      throw conflict(`A ${c.status.replace('_', ' ')} course cannot be submitted`, 'invalid_status');
    }
    const tree = await this.revisions.liveTree(courseId);
    const ids = [...new Set([...T.allLectures(tree).map((x) => x.lecture.videoAssetId), tree.course.promoVideoAssetId].filter((x): x is string => !!x))];
    const assets = await this.prisma.videoAsset.findMany({ where: { id: { in: ids } }, select: { id: true, status: true } });
    const status = new Map(assets.map((x) => [x.id, x.status as string]));
    const problems = T.readinessProblems(tree, (id) => status.get(id));
    if (problems.length) throw badRequest(`Before submitting: ${problems.map((p) => p.message.toLowerCase()).join(', ')}`, 'not_ready', problems);
    await this.prisma.course.update({ where: { id: courseId }, data: { status: 'in_review' } });
    await this.audit.log({ actorId: a.user.id, action: 'course.submitted', targetType: 'course', targetId: courseId, ip: a.ip });
    return this.courseDetail(a.user.id, courseId);
  }

  /** Throw away the draft changes of a published course (the live course was never touched). */
  async discardRevision(a: Actor, courseId: string) {
    const c = await this.ownCourse(a.user.id, courseId);
    if (c.status !== 'published') throw notFound('Draft changes');
    await this.revisions.discard(a, courseId);
    return this.courseDetail(a.user.id, courseId);
  }

  // ---------- sections ----------
  async addSection(a: Actor, courseId: string, title: string) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      const s = await this.revisions.mutate(courseId, (t) => {
        const sec = T.addSection(t, title);
        return { id: sec.id, courseId, title: sec.title, position: t.sections.length - 1 };
      });
      return s;
    }
    const max = await this.prisma.section.aggregate({ where: { courseId }, _max: { position: true } });
    return this.prisma.section.create({ data: { courseId, title, position: (max._max.position ?? -1) + 1 } });
  }

  private async ownSection(userId: string, courseId: string, sectionId: string) {
    await this.editableCourse(userId, courseId);
    const s = await this.prisma.section.findFirst({ where: { id: sectionId, courseId } });
    if (!s) throw notFound('Section');
    return s;
  }

  async updateSection(a: Actor, courseId: string, sectionId: string, title: string) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      return this.revisions.mutate(courseId, (t) => {
        const s = T.renameSection(t, sectionId, title);
        return { id: s.id, courseId, title: s.title, position: t.sections.indexOf(s) };
      });
    }
    await this.ownSection(a.user.id, courseId, sectionId);
    return this.prisma.section.update({ where: { id: sectionId }, data: { title } });
  }

  async deleteSection(a: Actor, courseId: string, sectionId: string) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.deleteSection(t, sectionId));
      return { ok: true };
    }
    await this.ownSection(a.user.id, courseId, sectionId);
    await this.prisma.section.delete({ where: { id: sectionId } });
    return { ok: true };
  }

  async reorderSections(a: Actor, courseId: string, ids: string[]) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.reorderSections(t, ids));
      return this.courseDetail(a.user.id, courseId);
    }
    const existing = await this.prisma.section.findMany({ where: { courseId }, select: { id: true } });
    assertSameSet(existing.map((s) => s.id), ids);
    await this.prisma.$transaction(ids.map((id, i) => this.prisma.section.update({ where: { id }, data: { position: i } })));
    return this.courseDetail(a.user.id, courseId);
  }

  // ---------- lectures ----------
  private async ownLecture(userId: string, courseId: string, lectureId: string) {
    await this.editableCourse(userId, courseId);
    const l = await this.prisma.lecture.findFirst({ where: { id: lectureId, section: { courseId } } });
    if (!l) throw notFound('Lecture');
    return l;
  }

  private async videoFields(userId: string, videoAssetId: string | null | undefined): Promise<Prisma.LectureUncheckedUpdateInput> {
    if (videoAssetId === undefined) return {};
    if (videoAssetId === null) return { videoAssetId: null, durationSec: 0 };
    const asset = await this.media.ownedAsset(userId, videoAssetId);
    return { videoAssetId: asset.id, durationSec: asset.durationSec };
  }

  private async treeVideo(userId: string, videoAssetId: string | null | undefined) {
    if (videoAssetId === undefined) return undefined;
    if (videoAssetId === null) return { videoAssetId: null, durationSec: 0 };
    const asset = await this.media.ownedAsset(userId, videoAssetId);
    return { videoAssetId: asset.id, durationSec: asset.durationSec };
  }

  private treeLectureView(t: T.CourseTree, lectureId: string) {
    const { section, lecture, index } = T.findLecture(t, lectureId);
    const { resources: _r, quiz: _q, ...l } = lecture;
    return { ...l, sectionId: section.id, position: index };
  }

  async addLecture(a: Actor, courseId: string, sectionId: string, input: LectureInput & { title: string }) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      const video = await this.treeVideo(a.user.id, input.videoAssetId);
      return this.revisions.mutate(courseId, (t) => {
        const l = T.addLecture(t, sectionId, { ...input, video });
        return this.treeLectureView(t, l.id);
      });
    }
    await this.ownSection(a.user.id, courseId, sectionId);
    const max = await this.prisma.lecture.aggregate({ where: { sectionId }, _max: { position: true } });
    const video = await this.videoFields(a.user.id, input.videoAssetId);
    return this.prisma.lecture.create({
      data: {
        sectionId,
        title: input.title,
        type: input.type ?? 'video',
        isPreview: input.isPreview ?? false,
        articleMd: input.articleMd ?? null,
        summary: input.summary ?? '',
        position: (max._max.position ?? -1) + 1,
        ...(video as object),
      },
    });
  }

  async updateLecture(a: Actor, courseId: string, lectureId: string, input: LectureInput) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      const video = await this.treeVideo(a.user.id, input.videoAssetId);
      return this.revisions.mutate(courseId, (t) => {
        T.updateLecture(t, lectureId, { ...input, video });
        return this.treeLectureView(t, lectureId);
      });
    }
    await this.ownLecture(a.user.id, courseId, lectureId);
    const { videoAssetId, sectionId, ...rest } = input;
    const data: Prisma.LectureUncheckedUpdateInput = { ...rest, ...(await this.videoFields(a.user.id, videoAssetId)) };
    if (sectionId) {
      await this.ownSection(a.user.id, courseId, sectionId);
      const max = await this.prisma.lecture.aggregate({ where: { sectionId }, _max: { position: true } });
      data.sectionId = sectionId;
      data.position = (max._max.position ?? -1) + 1;
    }
    return this.prisma.lecture.update({ where: { id: lectureId }, data });
  }

  async deleteLecture(a: Actor, courseId: string, lectureId: string) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.deleteLecture(t, lectureId));
      return { ok: true };
    }
    await this.ownLecture(a.user.id, courseId, lectureId);
    await this.prisma.lecture.delete({ where: { id: lectureId } });
    return { ok: true };
  }

  async reorderLectures(a: Actor, courseId: string, sectionId: string, ids: string[]) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.reorderLectures(t, sectionId, ids));
      return this.courseDetail(a.user.id, courseId);
    }
    await this.ownSection(a.user.id, courseId, sectionId);
    const existing = await this.prisma.lecture.findMany({ where: { sectionId }, select: { id: true } });
    assertSameSet(existing.map((l) => l.id), ids);
    await this.prisma.$transaction(ids.map((id, i) => this.prisma.lecture.update({ where: { id }, data: { position: i } })));
    return this.courseDetail(a.user.id, courseId);
  }

  /** Whole curriculum order after drag and drop (sections, lessons, lessons moved between sections). */
  async arrange(a: Actor, courseId: string, layout: { id: string; lectureIds: string[] }[]) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.arrange(t, layout));
      return this.courseDetail(a.user.id, courseId);
    }
    const sections = await this.prisma.section.findMany({ where: { courseId }, select: { id: true, lectures: { select: { id: true } } } });
    assertSameSet(sections.map((s) => s.id), layout.map((x) => x.id));
    assertSameSet(sections.flatMap((s) => s.lectures.map((l) => l.id)), layout.flatMap((x) => x.lectureIds));
    await this.prisma.$transaction([
      ...layout.map((x, i) => this.prisma.section.update({ where: { id: x.id }, data: { position: i } })),
      ...layout.flatMap((x) => x.lectureIds.map((id, i) => this.prisma.lecture.update({ where: { id }, data: { sectionId: x.id, position: i } }))),
    ]);
    await this.audit.log({ actorId: a.user.id, action: 'course.curriculum_arranged', targetType: 'course', targetId: courseId, ip: a.ip });
    return this.courseDetail(a.user.id, courseId);
  }

  // ---------- complete course package (course-level downloads, owner 2026-11-25) ----------
  async packageFiles(userId: string, courseId: string) {
    await this.editableCourse(userId, courseId);
    const items = await this.prisma.courseResource.findMany({ where: { courseId }, orderBy: { position: 'asc' }, select: { id: true, title: true, sizeBytes: true, mime: true, createdAt: true } });
    return { items };
  }

  async addPackageFile(a: Actor, courseId: string, input: { title: string; storageKey: string }) {
    await this.editableCourse(a.user.id, courseId);
    if (!ownsResourceKey(a.user.id, input.storageKey)) throw badRequest('Invalid storage key', 'invalid_key');
    const head = await this.storage.head(input.storageKey);
    if (!head) throw badRequest('Upload the file first', 'upload_missing');
    const count = await this.prisma.courseResource.count({ where: { courseId } });
    if (count >= 20) throw badRequest('A course package holds up to 20 files', 'too_many_files');
    const r = await this.prisma.courseResource.create({ data: { courseId, title: input.title, storageKey: input.storageKey, sizeBytes: head.size, mime: head.contentType, position: count } });
    await this.audit.log({ actorId: a.user.id, action: 'course.package_file_added', targetType: 'course', targetId: courseId, ip: a.ip, meta: { id: r.id, title: r.title } });
    return { id: r.id, title: r.title, sizeBytes: r.sizeBytes, mime: r.mime };
  }

  async deletePackageFile(a: Actor, courseId: string, id: string) {
    await this.editableCourse(a.user.id, courseId);
    const r = await this.prisma.courseResource.findFirst({ where: { id, courseId } });
    if (!r) throw notFound('File');
    await this.prisma.courseResource.delete({ where: { id } });
    await this.audit.log({ actorId: a.user.id, action: 'course.package_file_removed', targetType: 'course', targetId: courseId, ip: a.ip, meta: { id, title: r.title } });
    return { ok: true };
  }

  async setQuiz(a: Actor, courseId: string, lectureId: string, questions: QuizQuestionInput[], settings?: QuizSettings) {
    const problems = quizProblems(questions, settings);
    if (problems.length) throw badRequest(problems[0]!.message, 'invalid_quiz', problems);
    const c = await this.editableCourse(a.user.id, courseId);
    // Settings left out (the studio's question editor) keep the quiz's assessment settings.
    const quizSettings = settings === undefined ? undefined : Object.keys(settings).length ? settings : null;
    if (c.status === 'published') {
      return this.revisions.mutate(courseId, (t) => {
        T.setQuiz(t, lectureId, questions, quizSettings);
        return { lectureId, questions, settings: quizSettings };
      });
    }
    await this.ownLecture(a.user.id, courseId, lectureId);
    const data = { questions: questions as unknown as Prisma.InputJsonValue, ...(quizSettings === undefined ? {} : { settings: (quizSettings ?? Prisma.DbNull) as Prisma.InputJsonValue }) };
    return this.prisma.quiz.upsert({ where: { lectureId }, create: { lectureId, ...data }, update: data });
  }

  async deleteQuiz(a: Actor, courseId: string, lectureId: string) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.setQuiz(t, lectureId, null));
      return { ok: true };
    }
    await this.ownLecture(a.user.id, courseId, lectureId);
    await this.prisma.quiz.deleteMany({ where: { lectureId } });
    return { ok: true };
  }

  /** Step 2 of a resource upload: the file must already be in storage under the caller's prefix. */
  async addResource(a: Actor, courseId: string, lectureId: string, input: { title: string; storageKey: string }) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (!ownsResourceKey(a.user.id, input.storageKey)) throw badRequest('Invalid storage key', 'invalid_key');
    const head = await this.storage.head(input.storageKey);
    if (!head) throw badRequest('Upload the file first', 'upload_missing');
    if (c.status === 'published') {
      const r = await this.revisions.mutate(courseId, (t) => T.addResource(t, lectureId, { title: input.title, storageKey: input.storageKey, sizeBytes: head.size, mime: head.contentType }));
      await this.audit.log({ actorId: a.user.id, action: 'resource.added_to_draft', targetType: 'course', targetId: courseId, ip: a.ip, meta: { resourceId: r.id } });
      return { id: r.id, title: r.title, sizeBytes: r.sizeBytes, mime: r.mime };
    }
    await this.ownLecture(a.user.id, courseId, lectureId);
    const r = await this.prisma.resource.create({ data: { lectureId, title: input.title, storageKey: input.storageKey, sizeBytes: head.size, mime: head.contentType } });
    await this.audit.log({ actorId: a.user.id, action: 'resource.added', targetType: 'resource', targetId: r.id, ip: a.ip });
    return { id: r.id, title: r.title, sizeBytes: r.sizeBytes, mime: r.mime };
  }

  async deleteResource(a: Actor, courseId: string, resourceId: string) {
    const c = await this.editableCourse(a.user.id, courseId);
    if (c.status === 'published') {
      await this.revisions.mutate(courseId, (t) => T.deleteResource(t, resourceId));
      return { ok: true };
    }
    const r = await this.prisma.resource.findFirst({ where: { id: resourceId, lecture: { section: { courseId } } } });
    if (!r) throw notFound('Resource');
    await this.prisma.resource.delete({ where: { id: r.id } });
    return { ok: true };
  }

  // ---------- sales, students, reviews (own data only) ----------
  async sales(userId: string, from?: Date, to?: Date) {
    const lines = await this.prisma.orderLine.findMany({
      where: {
        instructorId: userId,
        order: { status: { in: ['paid', 'refunded', 'partially_refunded'] }, paidAt: { gte: from, lte: to } },
      },
      orderBy: { order: { paidAt: 'desc' } },
      include: { order: { select: { id: true, paidAt: true, currency: true } }, course: { select: { id: true, title: true, slug: true } } },
      take: 1000,
    });
    const now = new Date();
    // grossCents: what learners paid; feesCents: Stripe's processing fee; commissionCents: the platform's share of the net.
    const totals = { grossCents: 0, feesCents: 0, commissionCents: 0, earningsCents: 0, refundedCents: 0, paidOutCents: 0, pendingPayoutCents: 0, heldCents: 0, sales: 0 };
    const byCourse = new Map<string, { courseId: string; title: string; sales: number; grossCents: number; earningsCents: number }>();
    for (const l of lines) {
      if (l.refundedAt) {
        totals.refundedCents += l.priceCents;
        continue;
      }
      totals.sales++;
      totals.grossCents += l.priceCents;
      totals.feesCents += l.feeCents;
      totals.commissionCents += l.netCents - l.instructorShareCents;
      totals.earningsCents += l.instructorShareCents;
      if (l.transferStatus === 'paid') totals.paidOutCents += l.instructorShareCents;
      if (l.transferStatus === 'pending') totals.pendingPayoutCents += l.instructorShareCents;
      if (l.transferStatus === 'pending' && (!l.transferDueAt || l.transferDueAt > now)) totals.heldCents += l.instructorShareCents;
      const c = byCourse.get(l.courseId) ?? { courseId: l.courseId, title: l.course.title, sales: 0, grossCents: 0, earningsCents: 0 };
      c.sales++;
      c.grossCents += l.priceCents;
      c.earningsCents += l.instructorShareCents;
      byCourse.set(l.courseId, c);
    }
    return {
      totals,
      byCourse: [...byCourse.values()],
      items: lines.map((l) => ({
        orderLineId: l.id,
        orderId: l.order.id,
        paidAt: l.order.paidAt,
        course: l.course,
        priceCents: l.priceCents,
        listPriceCents: l.listPriceCents ?? l.priceCents,
        saleKind: l.saleKind,
        feeCents: l.feeCents,
        netCents: l.netCents,
        commissionBps: l.commissionBps,
        instructorShareCents: l.instructorShareCents,
        payee: l.payee,
        transferStatus: l.transferStatus,
        transferDueAt: l.transferDueAt,
        disputeStatus: l.disputeStatus,
        refundedAt: l.refundedAt,
      })),
    };
  }

  async students(userId: string, courseId?: string) {
    if (courseId) await this.ownCourse(userId, courseId);
    const rows = await this.prisma.enrollment.findMany({
      where: { course: { instructorId: userId }, courseId, revokedAt: null },
      orderBy: { createdAt: 'desc' },
      take: 500,
      include: { user: { select: { id: true, name: true } }, course: { select: { id: true, title: true } } },
    });
    const lectureCounts = new Map<string, string[]>();
    const items = [];
    for (const r of rows) {
      if (!lectureCounts.has(r.courseId)) {
        lectureCounts.set(r.courseId, (await this.prisma.lecture.findMany({ where: { section: { courseId: r.courseId } }, select: { id: true } })).map((l) => l.id));
      }
      const ids = lectureCounts.get(r.courseId)!;
      const done = await this.prisma.lectureProgress.count({ where: { userId: r.userId, completed: true, lectureId: { in: ids } } });
      items.push({ student: r.user, course: r.course, enrolledAt: r.createdAt, source: r.source, progressPercent: ids.length ? Math.round((done / ids.length) * 100) : 0 });
    }
    return { items };
  }

  async reviews(userId: string) {
    const rows = await this.prisma.review.findMany({
      where: { course: { instructorId: userId } },
      orderBy: { createdAt: 'desc' },
      take: 500,
      include: { user: { select: { name: true } }, course: { select: { id: true, title: true, slug: true } } },
    });
    const watch = await reviewerWatch(this.prisma, rows.map((r) => ({ userId: r.userId, courseId: r.courseId })));
    return { items: rows.map((r) => ({ id: r.id, rating: r.rating, body: r.body, status: r.status, instructorReply: r.instructorReply, createdAt: r.createdAt, ...watchOf(watch, r.userId, r.courseId), author: r.user, course: r.course })) };
  }

  async reply(a: Actor, reviewId: string, reply: string) {
    const r = await this.prisma.review.findFirst({ where: { id: reviewId, course: { instructorId: a.user.id } } });
    if (!r) throw notFound('Review');
    return this.prisma.review.update({ where: { id: r.id }, data: { instructorReply: reply || null } });
  }
}

function assertSameSet(existing: string[], given: string[]) {
  const a = new Set(existing);
  if (given.length !== existing.length || new Set(given).size !== given.length || !given.every((g) => a.has(g))) {
    throw badRequest('ids must list every item exactly once', 'invalid_order');
  }
}
