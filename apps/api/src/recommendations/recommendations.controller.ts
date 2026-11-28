import { Body, Controller, Get, HttpCode, Param, ParseUUIDPipe, Post, Put, Req, UseGuards } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { z } from 'zod';
import { RelatedCoursesService } from '../catalogue/related-courses.service';
import { ActorCtx, type Actor, type AppRequest, CurrentUser, Public, Roles, type AuthUser } from '../common/auth-context';
import { badRequest } from '../common/errors';
import { ZBody, ZQuery } from '../common/zod';
import { RANGE_KEYS, type RangeKey, resolveRange } from '../instructor/dashboard';
import { REC_LABELS } from './recommend-score';
import { LOCATION_MAX, REC_LOCATIONS, RecommendationsService } from './recommendations.service';

const uuid = new ParseUUIDPipe({ version: '4' });
const id = z.string().uuid();
const ids = z.string().max(50 * 37).optional().transform((s, ctx) => {
  const list = (s ?? '').split(',').map((x) => x.trim()).filter(Boolean);
  if (list.length > 50 || list.some((x) => !id.safeParse(x).success)) { ctx.addIssue({ code: 'custom', message: 'Course ids, comma separated (at most 50)' }); return z.NEVER; }
  return list;
});
const recQuery = z.object({
  location: z.enum(REC_LOCATIONS),
  courseId: id.optional(),
  courseIds: ids,
  cart: ids,
  sectionId: id.optional(),
}).strict();
const eventsBody = z.object({
  sid: z.string().regex(/^[A-Za-z0-9_-]{16,64}$/).optional(),
  events: z.array(z.object({
    kind: z.enum(['impression', 'click', 'add_to_cart']),
    location: z.enum(REC_LOCATIONS),
    courseId: id,
    sourceCourseId: id.nullable().optional(),
    relation: z.enum(['manual', 'auto']),
    label: z.string().max(20).optional(),
  }).strict()).min(1).max(20),
}).strict();
const loc = z.object({ enabled: z.boolean(), max: z.number().int().min(1).max(LOCATION_MAX) }).strict();
const settingsBody = z.object({
  enabled: z.boolean(),
  automatic: z.boolean(),
  minScore: z.number().int().min(1).max(30),
  attributionDays: z.number().int().min(1).max(30),
  excluded: z.array(id).max(200),
  locations: z.object(Object.fromEntries(REC_LOCATIONS.map((l) => [l, loc])) as Record<(typeof REC_LOCATIONS)[number], typeof loc>).partial().strict(),
}).partial().strict();
const relationsBody = z.object({
  items: z.array(z.object({ courseId: id, reason: z.string().trim().max(200).optional(), label: z.enum(['', ...REC_LABELS] as [string, ...string[]]).optional() }).strict()).max(6),
}).strict();
const perfQuery = z.object({ range: z.enum(RANGE_KEYS as [RangeKey, ...RangeKey[]]).optional(), from: z.coerce.date().optional(), to: z.coerce.date().optional() }).strict();

/**
 * Course recommendations (owner 2026-11-28; docs/COURSE_PLATFORM_REFERENCE.md › Recommendations).
 * Public: GET /recommendations (any location; a signed-in viewer gets ownership and cart applied) and the
 * rate-limited event beacon. Super Admin: settings, relations for any course, preview and performance.
 */
@Controller()
export class RecommendationsController {
  constructor(private readonly recs: RecommendationsService, private readonly related: RelatedCoursesService) {}

  @Public() @Get('recommendations')
  async list(@ZQuery(recQuery) q: z.infer<typeof recQuery>, @CurrentUser() user?: AuthUser) {
    const sourceIds = [...(q.courseId ? [q.courseId] : []), ...(q.courseIds ?? [])];
    if (q.location !== 'student' && !sourceIds.length) throw badRequest('courseId or courseIds is required', 'validation_failed');
    if (q.location === 'module' && !q.sectionId) throw badRequest('sectionId is required for the module location', 'validation_failed');
    if ((q.location === 'student' || q.location === 'completion' || q.location === 'module') && !user) return { items: [] };
    return { items: await this.recs.recommend({ location: q.location, sourceIds, viewer: user ?? null, cartIds: q.cart ?? [], sectionId: q.sectionId }) };
  }

  @Public() @UseGuards(ThrottlerGuard) @Throttle({ default: { limit: 60, ttl: 60_000 } })
  @HttpCode(200) @Post('recommendations/events')
  events(@Body() raw: unknown, @Req() req: AppRequest) {
    const r = eventsBody.safeParse(raw);
    if (!r.success) throw badRequest('Invalid events', 'validation_failed');
    // Support sessions and AI agents never count as the person's activity (AGENTS.md rule 28).
    return this.recs.record(r.data.events, { userId: req.user?.id ?? null, sid: r.data.sid ?? null, skip: !!req.support || !!req.agent });
  }

  @Roles('super_admin') @Get('admin/recommendations')
  async settings() { return { settings: await this.recs.settings(), locations: REC_LOCATIONS, labels: REC_LABELS }; }

  @Roles('super_admin') @Put('admin/recommendations')
  update(@ZBody(settingsBody) b: z.infer<typeof settingsBody>, @ActorCtx() a: Actor) { return this.recs.updateSettings(a, b as never); }

  @Roles('super_admin') @HttpCode(200) @Post('admin/recommendations/restore-defaults')
  restore(@ActorCtx() a: Actor) { return this.recs.restoreDefaults(a); }

  @Roles('super_admin') @Get('admin/recommendations/courses')
  courses() { return this.recs.adminCourses(); }

  @Roles('super_admin') @Get('admin/recommendations/preview/:courseId')
  preview(@Param('courseId', uuid) courseId: string) { return this.recs.preview(courseId); }

  @Roles('super_admin') @Get('admin/recommendations/performance')
  async performance(@ZQuery(perfQuery) q: z.infer<typeof perfQuery>) {
    const r = resolveRange(q.range ?? '30d', new Date(), q.from, q.to);
    const [current, previous] = await Promise.all([this.recs.performance(r.current.from, r.current.to), this.recs.performance(r.previous.from, r.previous.to)]);
    return { range: r.key, ...current, previous: previous.totals };
  }

  @Roles('super_admin') @Get('admin/courses/:id/recommendations')
  relations(@Param('id', uuid) courseId: string) { return this.recs.adminRelations(courseId); }

  @Roles('super_admin') @Put('admin/courses/:id/recommendations')
  async setRelations(@Param('id', uuid) courseId: string, @ZBody(relationsBody) b: z.infer<typeof relationsBody>, @ActorCtx() a: Actor) {
    await this.related.setAsAdmin(a, courseId, b.items);
    this.recs.invalidate();
    return this.recs.adminRelations(courseId);
  }
}
