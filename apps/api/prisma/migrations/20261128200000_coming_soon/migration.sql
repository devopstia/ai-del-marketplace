-- Coming soon courses (owner 2026-11-28, docs/COMING_SOON.md). Additive only.
ALTER TYPE "CourseStatus" ADD VALUE IF NOT EXISTS 'coming_soon';

ALTER TABLE "courses" ADD COLUMN "roadmap" JSONB,
  ADD COLUMN "comingSoonAt" TIMESTAMP(3),
  ADD COLUMN "launchNotifiedAt" TIMESTAMP(3);

CREATE TABLE "course_waitlist" (
    "id" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "userId" TEXT,
    "email" TEXT NOT NULL,
    "confirmTokenHash" TEXT,
    "manageTokenHash" TEXT NOT NULL,
    "confirmedAt" TIMESTAMP(3),
    "unsubscribedAt" TIMESTAMP(3),
    "notifiedAt" TIMESTAMP(3),
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "course_waitlist_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "course_waitlist_confirmTokenHash_key" ON "course_waitlist"("confirmTokenHash");
CREATE UNIQUE INDEX "course_waitlist_manageTokenHash_key" ON "course_waitlist"("manageTokenHash");
CREATE UNIQUE INDEX "course_waitlist_courseId_email_key" ON "course_waitlist"("courseId", "email");
CREATE INDEX "course_waitlist_courseId_confirmedAt_idx" ON "course_waitlist"("courseId", "confirmedAt");
ALTER TABLE "course_waitlist" ADD CONSTRAINT "course_waitlist_courseId_fkey" FOREIGN KEY ("courseId") REFERENCES "courses"("id") ON DELETE CASCADE ON UPDATE CASCADE;
ALTER TABLE "course_waitlist" ADD CONSTRAINT "course_waitlist_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;
