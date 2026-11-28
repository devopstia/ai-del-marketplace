import { Controller, Get, HttpCode, Param, Post } from '@nestjs/common';
import { z } from 'zod';
import { ActorCtx, Roles, type Actor } from '../common/auth-context';
import { ZBody, ZQuery } from '../common/zod';
import { LearningService } from './learning.service';

const codeParam = z.string().trim().min(4).max(40).regex(/^[A-Za-z0-9-]+$/);
const summaryQuery = z.object({ days: z.coerce.number().int().min(1).max(365).default(30) }).strict();
const recoverBody = z.object({ dryRun: z.boolean().optional() }).strict();

/**
 * Super Admin › Certificates › Completion (owner 2026-11-28; docs/CERTIFICATES.md): the completion workflow at a glance,
 * issuing certificates a finished learner is missing, and resending a completion email. Both actions are idempotent
 * and audited; the certificate record itself is never duplicated.
 */
@Controller()
export class CompletionAdminController {
  constructor(private readonly svc: LearningService) {}

  @Roles('super_admin') @Get('admin/certificates/summary')
  summary(@ZQuery(summaryQuery) q: z.infer<typeof summaryQuery>) { return this.svc.completionSummary(q.days); }

  @Roles('super_admin') @HttpCode(200) @Post('admin/certificates/recover')
  recover(@ZBody(recoverBody) b: z.infer<typeof recoverBody>, @ActorCtx() a: Actor) { return this.svc.recoverCertificates(a.user.id, !!b.dryRun); }

  @Roles('super_admin') @HttpCode(200) @Post('admin/certificates/:code/resend-email')
  resend(@Param('code') code: string, @ActorCtx() a: Actor) {
    return this.svc.resendCompletionEmail(a.user.id, codeParam.parse(code));
  }
}
