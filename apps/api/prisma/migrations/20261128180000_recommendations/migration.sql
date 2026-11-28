-- Course recommendations (owner 2026-11-28): relation labels, privacy-conscious events and purchase attribution.
ALTER TABLE "course_related" ADD COLUMN "label" TEXT NOT NULL DEFAULT '';

CREATE TABLE "recommendation_events" (
    "id" TEXT NOT NULL,
    "kind" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "sourceCourseId" TEXT,
    "courseId" TEXT NOT NULL,
    "relation" TEXT NOT NULL DEFAULT 'auto',
    "label" TEXT NOT NULL DEFAULT '',
    "userId" TEXT,
    "sessionHash" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "recommendation_events_pkey" PRIMARY KEY ("id")
);
CREATE INDEX "recommendation_events_createdAt_idx" ON "recommendation_events"("createdAt");
CREATE INDEX "recommendation_events_courseId_kind_createdAt_idx" ON "recommendation_events"("courseId", "kind", "createdAt");
CREATE INDEX "recommendation_events_userId_courseId_kind_createdAt_idx" ON "recommendation_events"("userId", "courseId", "kind", "createdAt");
CREATE INDEX "recommendation_events_sessionHash_courseId_kind_createdAt_idx" ON "recommendation_events"("sessionHash", "courseId", "kind", "createdAt");

CREATE TABLE "recommendation_attributions" (
    "id" TEXT NOT NULL,
    "orderLineId" TEXT NOT NULL,
    "orderId" TEXT NOT NULL,
    "courseId" TEXT NOT NULL,
    "clickEventId" TEXT NOT NULL,
    "location" TEXT NOT NULL,
    "sourceCourseId" TEXT,
    "relation" TEXT NOT NULL DEFAULT 'auto',
    "label" TEXT NOT NULL DEFAULT '',
    "amountCents" INTEGER NOT NULL,
    "currency" TEXT NOT NULL DEFAULT 'usd',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "recommendation_attributions_pkey" PRIMARY KEY ("id")
);
CREATE UNIQUE INDEX "recommendation_attributions_orderLineId_key" ON "recommendation_attributions"("orderLineId");
CREATE INDEX "recommendation_attributions_createdAt_idx" ON "recommendation_attributions"("createdAt");
CREATE INDEX "recommendation_attributions_courseId_createdAt_idx" ON "recommendation_attributions"("courseId", "createdAt");
