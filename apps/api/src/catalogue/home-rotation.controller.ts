import { Controller, Get, HttpCode, Post, Put } from '@nestjs/common';
import { z } from 'zod';
import { ActorCtx, type Actor, Public, Roles } from '../common/auth-context';
import { ZBody, ZQuery } from '../common/zod';
import type { RotationSettings } from './home-rotation';
import { HomeRotationService } from './home-rotation.service';

const seconds = z.number().int().min(4).max(120);
const section = z.enum(['hero', 'start', 'side']);
const settingsBody = z.object({
  enabled: z.boolean(),
  intervals: z.object({ hero: seconds, start: seconds, side: seconds }).strict(),
  includeComingSoon: z.boolean(),
  eligible: z.union([z.literal('all'), z.array(z.string().uuid()).max(500)]),
  excluded: z.array(z.string().uuid()).max(500),
  pins: z.array(z.object({ courseId: z.string().uuid(), section, until: z.string().datetime().nullable().optional() }).strict()).max(12),
  freeSharePct: z.number().int().min(0).max(100),
}).strict();
const featuredQuery = z.object({ seed: z.coerce.number().int().min(0).max(2 ** 31).optional() }).strict();

/** Homepage course rotation (docs/HOMEPAGE_ROTATION.md). */
@Controller()
export class HomeRotationController {
  constructor(private readonly rotation: HomeRotationService) {}

  @Public() @Get('home/featured')
  featured(@ZQuery(featuredQuery) q: z.infer<typeof featuredQuery>) { return this.rotation.featured(q.seed); }

  @Roles('super_admin') @Get('admin/home-rotation')
  async settings() { return { settings: await this.rotation.settings(), courses: await this.rotation.adminCourses() }; }

  @Roles('super_admin') @Put('admin/home-rotation')
  update(@ZBody(settingsBody) b: z.infer<typeof settingsBody>, @ActorCtx() a: Actor) { return this.rotation.updateSettings(a, b as RotationSettings); }

  /** Live preview with unsaved settings: what a visitor would get for a given seed. */
  @Roles('super_admin') @HttpCode(200) @Post('admin/home-rotation/preview')
  preview(@ZBody(settingsBody.extend({ seed: z.number().int().min(0).max(2 ** 31) })) b: z.infer<typeof settingsBody> & { seed: number }) {
    const { seed, ...settings } = b;
    return this.rotation.featured(seed, settings as RotationSettings);
  }
}
