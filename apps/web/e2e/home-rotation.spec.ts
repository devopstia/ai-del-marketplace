import { test } from "@playwright/test";
import { expect } from "./helpers";

/**
 * Homepage course rotation (owner 2026-11-28; docs/HOMEPAGE_ROTATION.md): the hero card, "Our pick to start with" and
 * the two side cards rotate through server-chosen queues with the existing designs. Checks: real course links and
 * labels, manual controls, pause, no layout shift while rotating, and no automatic movement with reduced motion.
 * Needs at least a few listed courses (seed or seed + import-del).
 */
const rotators = (page: import("@playwright/test").Page) => page.getByTestId("rotator");
const activeOf = async (r: import("@playwright/test").Locator) => Number(await r.getAttribute("data-active"));

test.describe("homepage course rotation", () => {
  test("featured places link to real courses; Coming soon cards are labelled, never sold", async ({ page }) => {
    await page.goto("/");
    const count = await rotators(page).count();
    expect(count).toBeGreaterThanOrEqual(1);
    const links = page.locator('[data-testid="rotator-item"] a[href^="/courses/"]');
    expect(await links.count()).toBeGreaterThan(0);
    for (const href of new Set(await links.evaluateAll((as) => as.map((a) => a.getAttribute("href"))))) {
      const r = await page.request.get(href!);
      expect(r.status(), href!).toBe(200);
    }
    // A Coming soon card carries its label and never a plain purchase price.
    const soon = page.locator('[data-testid="rotator-item"]').filter({ has: page.getByTestId("coming-soon-badge") });
    for (let i = 0; i < (await soon.count()); i++) await expect(soon.nth(i)).not.toContainText("Free preview available");
  });

  test("next / previous / pause controls work, and rotating never shifts the layout", async ({ page }) => {
    await page.goto("/");
    const r = rotators(page).filter({ has: page.getByTestId("rotator-controls") }).first();
    test.skip(!(await r.count()), "fewer than two courses in every place");
    await r.scrollIntoViewIfNeeded();
    const before = await activeOf(r);
    await r.getByRole("button", { name: /^Next:/ }).click();
    expect(await activeOf(r)).not.toBe(before);
    await r.getByRole("button", { name: /^Previous:/ }).click();
    expect(await activeOf(r)).toBe(before);
    const pause = r.getByTestId("rotator-pause");
    await pause.click();
    await expect(pause).toHaveAttribute("aria-pressed", "true");
    // Only the active slide is visible and reachable.
    await expect(r.locator('[data-testid="rotator-item"][aria-hidden="false"]')).toHaveCount(1);

    // Layout shift while stepping through every slide stays ~0 (the box is sized by the tallest item).
    const cls = await page.evaluate(async () => {
      let total = 0;
      const po = new PerformanceObserver((list) => { for (const e of list.getEntries() as unknown as { value: number; hadRecentInput: boolean }[]) if (!e.hadRecentInput) total += e.value; });
      po.observe({ type: "layout-shift", buffered: false });
      const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-testid="rotator-controls"] button[aria-label^="Next:"]'));
      for (let i = 0; i < 6; i++) { for (const b of buttons) b.dispatchEvent(new MouseEvent("click", { bubbles: true })); await new Promise((res) => setTimeout(res, 600)); }
      po.disconnect();
      return total;
    });
    expect(cls).toBeLessThan(0.02);
  });

  test("hovering pauses the rotation", async ({ page }) => {
    await page.goto("/");
    const r = rotators(page).filter({ has: page.getByTestId("rotator-controls") }).first();
    test.skip(!(await r.count()), "fewer than two courses in every place");
    await r.locator('[data-testid="rotator-item"][aria-hidden="false"]').hover();
    const at = await activeOf(r);
    await page.waitForTimeout(13_000); // longer than any default interval
    expect(await activeOf(r)).toBe(at);
  });

  test("with reduced motion nothing moves by itself and there is no pause button", async ({ browser }) => {
    const ctx = await browser.newContext({ reducedMotion: "reduce" });
    const page = await ctx.newPage();
    await page.goto("/");
    const r = rotators(page).filter({ has: page.getByTestId("rotator-controls") }).first();
    if (await r.count()) {
      await expect(r.getByTestId("rotator-pause")).toHaveCount(0);
      const at = await activeOf(r);
      await page.mouse.move(0, 0);
      await page.waitForTimeout(12_000);
      expect(await activeOf(r)).toBe(at);
      await r.getByRole("button", { name: /^Next:/ }).click();
      expect(await activeOf(r)).not.toBe(at);
    }
    await ctx.close();
  });
});
