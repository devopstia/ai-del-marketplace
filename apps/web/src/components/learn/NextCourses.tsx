"use client";
import { Recommendations } from "../Recommendations";

/**
 * The player's recommendations (owner 2026-11-28; design B, compact): under the course's final lesson "What to learn
 * next", and after a module whose lessons come from another full course "Explore this topic further". Shown in the
 * Overview tab only, never over the video; one block at a time; nothing when there is nothing relevant.
 */
export function NextCourses({ courseId }: { courseId: string }) {
  return <Recommendations location="completion" sourceIds={[courseId]} variant="compact" className="mt-8" />;
}

export function ModuleCourse({ courseId, sectionId }: { courseId: string; sectionId: string }) {
  return <Recommendations location="module" sourceIds={[courseId]} sectionId={sectionId} variant="compact" className="mt-8" />;
}
