-- Course completion (owner 2026-11-28): celebration shown once, completion email status, recovered certificates. Additive only.
ALTER TABLE "certificates" ADD COLUMN "celebratedAt" TIMESTAMP(3);
ALTER TABLE "certificates" ADD COLUMN "emailStatus" TEXT;
ALTER TABLE "certificates" ADD COLUMN "emailQueuedAt" TIMESTAMP(3);
ALTER TABLE "certificates" ADD COLUMN "emailSentAt" TIMESTAMP(3);
ALTER TABLE "certificates" ADD COLUMN "emailError" TEXT;
ALTER TABLE "certificates" ADD COLUMN "emailResends" INTEGER NOT NULL DEFAULT 0;
ALTER TABLE "certificates" ADD COLUMN "issuedBy" TEXT;
CREATE INDEX "certificates_emailStatus_idx" ON "certificates"("emailStatus");
