import { test, type Page } from "@playwright/test";
import { expect, login, logout, USERS, visible, watchApiBase } from "./helpers";

/**
 * Coming soon courses (owner 2026-11-28; docs/COMING_SOON.md): a super admin shows a planned course as Coming soon from
 * Super Admin › Courses; it is listed with the label, its page shows the plan and "Notify me" (never a buy button);
 * a guest is asked to confirm by email, a signed-in learner is on the list with one click. The course is put back to
 * draft at the end, so the run leaves the catalogue as it found it.
 */
async function call<T = unknown>(page: Page, base: string, method: "GET" | "POST", path: string, body?: unknown): Promise<{ status: number; json: T }> {
  return page.evaluate(async ({ base, method, path, body }) => {
    let csrf = decodeURIComponent(document.cookie.match(/(?:^|; )csrf=([^;]*)/)?.[1] ?? "");
    if (!csrf) csrf = ((await (await fetch(`${base}/auth/me`, { credentials: "include" })).json()) as { csrf?: string }).csrf ?? "";
    const r = await fetch(`${base}${path}`, { method, credentials: "include", headers: { "Content-Type": "application/json", "X-CSRF-Token": csrf }, body: body === undefined ? undefined : JSON.stringify(body) });
    return { status: r.status, json: (await r.json().catch(() => null)) as never };
  }, { base, method, path, body }) as Promise<{ status: number; json: T }>;
}

type Row = { id: string; slug: string; title: string; status: string };

test.describe.serial("coming soon", () => {
  let course: Row | null = null;
  /** When the stack's only candidates are already Coming soon, the test borrows one and restores it at the end. */
  let restore: { roadmap: unknown } | null = null;

  test("a super admin shows a planned course as Coming soon with its plan", async ({ page }) => {
    const apiBase = watchApiBase(page);
    await login(page, USERS.admin, undefined, "/admin/courses");
    await expect.poll(apiBase).not.toBe("");
    const drafts = (await call<{ items: Row[] }>(page, apiBase(), "GET", "/admin/courses?status=draft&pageSize=24")).json.items ?? [];
    course = drafts[0] ?? null;
    if (!course) {
      const soon = (await call<{ items: Row[] }>(page, apiBase(), "GET", "/admin/courses?status=coming_soon&pageSize=24")).json.items ?? [];
      course = soon[0] ?? null;
      if (course) {
        restore = { roadmap: (await call<{ roadmap: unknown }>(page, apiBase(), "GET", `/admin/courses/${course.id}/coming-soon`)).json.roadmap };
        expect((await call(page, apiBase(), "POST", `/admin/courses/${course.id}/coming-soon`, { on: false })).status).toBe(200);
      }
    }
    test.skip(!course, "no draft or Coming soon course on this stack");
    await page.goto(`/admin/courses/${course!.id}`);
    const box = page.getByTestId("coming-soon-admin");
    await expect(box).toBeVisible();
    await box.getByLabel(/The plan/).fill("# Module 1: Get started\nInstall and start the lab\nThe screen and its keys\n\n# Module 2: Troubleshoot\nCrashLoopBackOff from the keyboard");
    await box.getByTestId("coming-soon-on").click();
    await expect(box.getByTestId("launch-course")).toBeVisible();
    await expect(box.getByTestId("waitlist-counts")).toContainText("On the list");
    await logout(page);

    await page.goto(`/courses?q=${encodeURIComponent(course!.title)}`);
    const card = page.getByTestId("course-row").filter({ hasText: course!.title }).first();
    await expect(card.getByTestId("coming-soon-badge")).toBeVisible();
    await page.goto(`/courses/${course!.slug}`);
    await expect(visible(page, "coming-soon-card")).toBeVisible();
    // The plan: the full curriculum (planned lessons marked Coming soon) or, for a course with no lessons yet, the roadmap.
    await expect(page.getByTestId("soon-progress").or(page.getByTestId("course-roadmap"))).toBeVisible();
    await expect(page.getByTestId("add-to-cart")).toHaveCount(0);
    await expect(page.getByTestId("buy-now")).toHaveCount(0);
    await expect(page.locator("#reviews")).toHaveCount(0);
  });

  test("a guest is asked to confirm by email", async ({ page }) => {
    test.skip(!course, "no Coming soon course");
    await page.goto(`/courses/${course!.slug}`);
    const card = visible(page, "coming-soon-card");
    await card.getByTestId("notify-email").fill(`guest-${Date.now()}@example.com`);
    await card.getByTestId("notify-button").click();
    await expect(card.getByTestId("notify-check-email")).toBeVisible();
  });

  test("a signed-in learner is on the list with one click, and can stop it", async ({ page }) => {
    test.skip(!course, "no Coming soon course");
    await login(page, USERS.student);
    await page.goto(`/courses/${course!.slug}`);
    const card = visible(page, "coming-soon-card");
    await card.getByTestId("notify-button").click();
    await expect(card.getByTestId("notify-on-list")).toBeVisible();
    await page.reload();
    await expect(visible(page, "coming-soon-card").getByTestId("notify-on-list")).toBeVisible();
    await visible(page, "coming-soon-card").getByRole("button", { name: "Stop the launch email" }).click();
    await expect(visible(page, "coming-soon-card").getByTestId("notify-button")).toBeVisible();
  });

  test("clean-up: back to draft, off the catalogue (a borrowed course gets its plan back)", async ({ page }) => {
    test.skip(!course, "no Coming soon course");
    const apiBase = watchApiBase(page);
    await login(page, USERS.admin, undefined, "/admin/courses");
    await expect.poll(apiBase).not.toBe("");
    expect((await call(page, apiBase(), "POST", `/admin/courses/${course!.id}/coming-soon`, { on: false })).status).toBe(200);
    if (restore) {
      expect((await call(page, apiBase(), "POST", `/admin/courses/${course!.id}/coming-soon`, { on: true, roadmap: restore.roadmap })).status).toBe(200);
      return;
    }
    // Signed out, a draft is not public any more.
    await logout(page);
    const out = await page.goto(`/courses/${course!.slug}`);
    expect(out?.status() === 404 || (await page.getByText(/not found/i).count()) > 0).toBeTruthy();
  });
});
