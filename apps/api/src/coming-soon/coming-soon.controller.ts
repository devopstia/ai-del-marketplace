import { Controller, Delete, Get, HttpCode, Param, Post, Put, UseGuards } from '@nestjs/common';
import { Throttle, ThrottlerGuard } from '@nestjs/throttler';
import { z } from 'zod';
import { ActorCtx, type Actor, CurrentUser, Public, Roles, type AuthUser } from '../common/auth-context';
import { ZBody } from '../common/zod';
import { ComingSoonService, roadmapSchema } from './coming-soon.service';

const joinSchema = z.object({ email: z.string().trim().max(254).optional() }).strict();
const tokenSchema = z.object({ token: z.string().min(16).max(128) }).strict();
const setSchema = z.object({ on: z.boolean(), roadmap: roadmapSchema.optional(), reason: z.string().max(500).optional() }).strict();
const roadmapBody = z.object({ roadmap: roadmapSchema }).strict();

/** Coming soon courses and their "Notify me" list (owner 2026-11-28; docs/COMING_SOON.md). */
@Controller()
export class ComingSoonController {
  constructor(private readonly svc: ComingSoonService) {}

  @Public() @Get('courses/:slug/waitlist')
  mine(@Param('slug') slug: string, @CurrentUser() user?: AuthUser) { return this.svc.mine(slug, user); }

  /** Signed in: one click. Guest: email + confirmation email. Rate limited per IP (guest emails go to any address). */
  @Public() @UseGuards(ThrottlerGuard) @Throttle({ default: { limit: 20, ttl: 600_000 } }) @HttpCode(200) @Post('courses/:slug/waitlist')
  join(@Param('slug') slug: string, @ZBody(joinSchema) b: z.infer<typeof joinSchema>, @CurrentUser() user?: AuthUser) { return this.svc.join(slug, user, b.email); }

  @HttpCode(200) @Delete('courses/:slug/waitlist')
  leave(@Param('slug') slug: string, @CurrentUser() user: AuthUser) { return this.svc.leave(slug, user); }

  @Public() @UseGuards(ThrottlerGuard) @Throttle({ default: { limit: 20, ttl: 60_000 } }) @HttpCode(200) @Post('waitlist/confirm')
  confirm(@ZBody(tokenSchema) b: z.infer<typeof tokenSchema>) { return this.svc.confirm(b.token); }

  @Public() @UseGuards(ThrottlerGuard) @Throttle({ default: { limit: 20, ttl: 60_000 } }) @HttpCode(200) @Post('waitlist/stop')
  stop(@ZBody(tokenSchema) b: z.infer<typeof tokenSchema>) { return this.svc.stop(b.token); }

  // ---- Super Admin ----
  @Roles('super_admin') @Get('admin/courses/:id/coming-soon')
  state(@Param('id') id: string) { return this.svc.state(id); }

  @Roles('super_admin') @HttpCode(200) @Post('admin/courses/:id/coming-soon')
  set(@Param('id') id: string, @ZBody(setSchema) b: z.infer<typeof setSchema>, @ActorCtx() a: Actor) { return this.svc.set(a, id, b); }

  @Roles('super_admin') @Put('admin/courses/:id/roadmap')
  roadmap(@Param('id') id: string, @ZBody(roadmapBody) b: z.infer<typeof roadmapBody>, @ActorCtx() a: Actor) { return this.svc.setRoadmap(a, id, b.roadmap); }
}
