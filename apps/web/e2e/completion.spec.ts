import { test, type Page } from "@playwright/test";
import { expect, login, USERS, watchApiBase } from "./helpers";

/**
 * Course completion (owner 2026-11-28; docs/CERTIFICATES.md): finishing the last lesson shows the celebration once
 * (confetti, trophy, certificate actions, what's next), a reload shows the calm "Course completed" panel, the certificate
 * is in Student Studio › My certificates, and Super Admin › Certificates shows the completion workflow.
 * Uses the seeded student's free enrolment; the lessons are marked complete through the API (the player's own call).
 */
async function call<T = unknown>(page: Page, base: string, method: "GET" | "PUT" | "POST", path: string, body?: unknown): Promise<{ status: number; json: T }> {
  return page.evaluate(async ({ base, method, path, body }) => {
    let csrf = decodeURIComponent(document.cookie.match(/(?:^|; )csrf=([^;]*)/)?.[1] ?? "");
    if (!csrf) csrf = ((await (await fetch(`${base}/auth/me`, { credentials: "include" })).json()) as { csrf?: string }).csrf ?? "";
    const r = await fetch(`${base}${path}`, { method, credentials: "include", headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: r.status, json: (await r.json().catch(() => null)) as never };
  }, { base, method, path, body }) as Promise<{ status: number; json: T }>;
}

type Learning = { courses?: { course: { slug: string; title: string }; certificateCode?: string | null }[]; items?: unknown[] };

test.describe.serial("course completion", () => {
  let slug = "";
  let title = "";

  test("the last lesson: celebration once, then a calm panel", async ({ page }) => {
    const apiBase = watchApiBase(page);
    await login(page, USERS.student);
    await page.goto("/student");
    await expect.poll(apiBase).not.toBe("");
    const base = apiBase();
    const learning = (await call<Learning>(page, base, "GET", "/me/learning")).json;
    const rows = (learning.courses ?? (learning.items as Learning["courses"]) ?? []);
    const pick = rows.find((r) => !r.certificateCode) ?? rows[0];
    test.skip(!pick, "the seeded student has no enrolment in this catalogue");
    slug = pick!.course.slug; title = pick!.course.title;
    const course = (await call<{ sections: { lectures: { id: string }[] }[] }>(page, base, "GET", `/me/courses/${slug}`)).json;
    const ids = course.sections.flatMap((s) => s.lectures.map((l) => l.id));
    expect(ids.length).toBeGreaterThan(0);
    for (const id of ids) expect((await call(page, base, "PUT", `/lectures/${id}/progress`, { positionSec: 0, completed: true })).status).toBe(200);
    const before = (await call<{ celebratedAt: string | null }>(page, base, "POST", `/courses/${slug}/certificate`)).json;

    await page.goto(`/learn/${slug}`);
    const moment = page.getByTestId("completion-moment");
    if (before.celebratedAt) {
      // A re-run on the same stack: the celebration was already seen.
      await expect(moment).toHaveAttribute("data-mode", "calm");
    } else {
      await expect(moment).toHaveAttribute("data-mode", "celebrate");
      await expect(moment.getByRole("heading", { name: /^Congratulations/ })).toBeVisible();
      await expect(moment.getByText("You’ve earned your certificate!")).toBeVisible();
      await expect(moment.getByText("100%")).toBeVisible();
      await expect(moment.getByText(title, { exact: true })).toBeVisible();
      await expect(page.getByTestId("completion-view")).toHaveAttribute("href", /^\/certificates\/DEL-/);
      await expect(page.getByTestId("completion-pdf")).toHaveAttribute("href", /\/certificates\/DEL-[A-Z0-9]+\/certificate\.pdf$/);
      await expect(page.getByTestId("completion-dashboard")).toHaveAttribute("href", "/student");
      await page.getByTestId("completion-share").click();
      await expect(page.getByTestId("cert-linkedin")).toHaveAttribute("href", /linkedin\.com\/profile\/add/);
      await expect(moment.locator('[data-share="whatsapp"]')).toHaveAttribute("href", /^https:\/\/wa\.me\//);
      // Recorded on the server: a reload shows the calm panel, not the celebration again.
      await expect.poll(async () => (await call<{ celebratedAt: string | null }>(page, base, "POST", `/courses/${slug}/certificate`)).json.celebratedAt).not.toBeNull();
      await page.reload();
      await expect(page.getByTestId("completion-moment")).toHaveAttribute("data-mode", "calm");
    }
    await expect(page.getByTestId("completion-moment").getByRole("heading", { name: "Course completed" })).toBeVisible();
    // One recommendation block per screen: the old end-of-course block is gone once the course is complete.
    await expect(page.getByTestId("recs-completion")).toHaveCount(await page.getByTestId("completion-moment").getByTestId("recs-completion").count());
  });

  test("My certificates lists it with every action", async ({ page }) => {
    test.skip(!slug, "no course was completed");
    await login(page, USERS.student, undefined, "/student/certificates");
    await page.goto("/student/certificates");
    const card = page.getByTestId("cert-card").filter({ hasText: title }).first();
    await expect(card).toBeVisible();
    await expect(card.getByText("Valid")).toBeVisible();
    await expect(card.getByTestId("cert-pdf")).toHaveAttribute("href", /certificate\.pdf$/);
    await expect(card.getByTestId("cert-linkedin")).toHaveAttribute("href", /linkedin\.com/);
    await expect(card.getByTestId("cert-whatsapp")).toHaveAttribute("href", /^https:\/\/wa\.me\//);
    await expect(card.getByRole("link", { name: "Open course" })).toHaveAttribute("href", `/learn/${slug}`);
    await expect(page.getByTestId("nav-my-certificates").first()).toBeVisible();
  });

  test("Super Admin › Certificates shows the completion workflow", async ({ page }) => {
    await login(page, USERS.admin, undefined, "/admin/certificates");
    await page.goto("/admin/certificates");
    const box = page.getByTestId("completion-admin");
    await expect(box.getByText("Certificates issued")).toBeVisible();
    await expect(box.getByTestId("kpi-strip").getByText("Missing certificates")).toBeVisible();
    await expect(page.getByTestId("cert-recover")).toBeVisible();
    await expect(box.getByRole("heading", { name: "Completion emails that failed" })).toBeVisible();
    await expect(page.getByTestId("cert-row").first()).toBeVisible();
    await expect(page.getByTestId("cert-resend").first()).toBeVisible();
  });
});
