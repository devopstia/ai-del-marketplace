import 'reflect-metadata';
import { NestFactory } from '@nestjs/core';
import { AppModule } from '../app.module';
import { LearningService } from '../learning/learning.service';

/**
 * Issue the certificates finished learners are missing (docs/CERTIFICATES.md › Recovery). Same code path as Super Admin ›
 * Certificates › "Issue missing certificates": idempotent, audited, one completion email per certificate.
 *   npm run certificates:recover -w apps/api            (issue)
 *   npm run certificates:recover -w apps/api -- --dry-run   (only count)
 */
async function main() {
  const dryRun = process.argv.includes('--dry-run');
  const app = await NestFactory.createApplicationContext(AppModule, { logger: ['error', 'warn'] });
  try {
    const r = await app.get(LearningService).recoverCertificates(null, dryRun);
    console.log(JSON.stringify({ dryRun, ...r }));
  } finally {
    await app.close();
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
