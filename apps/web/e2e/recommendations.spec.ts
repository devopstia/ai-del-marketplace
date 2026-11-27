import { test } from "@playwright/test";
import { expect, login, USERS } from "./helpers";

/**
 * Course recommendations (owner 2026-11-28, design B "Learning path"; docs/COURSE_PLATFORM_REFERENCE.md §5b) on the
 * seeded catalogue: the course page section for a visitor and for a student who owns a recommended course, and the
 * guest cart (an added course leaves the recommendations, never added by itself).
 */
const MCP = "build-mcp-servers-and-ai-agents";
const FOUNDATIONS = "ai-foundations-for-devops-engineers";
const FREE_TITLE = "AI Foundations for DevOps Engineers";

test.describe("course recommendations", () => {
  test("visitor: the learning path shows labelled, real courses and a free one offers Start free", async ({ page }) => {
    await page.goto(`/courses/${MCP}`);
    const section = page.getByTestId("recs-course");
    await expect(section.getByRole("heading", { name: "You may also like" })).toBeVisible();
    const items = section.getByTestId("rec-item");
    await expect(items.first()).toBeVisible();
    // every card carries its step label and links to a public course page
    const n = await items.count();
    for (let i = 0; i < n; i++) {
      await expect(items.nth(i).locator("p").first()).not.toBeEmpty();
      await expect(items.nth(i).getByRole("link").first()).toHaveAttribute("href", /^\/courses\//);
    }
    const free = items.filter({ hasText: FREE_TITLE });
    if (await free.count()) {
      await expect(free.getByRole("link", { name: "Start free" })).toBeVisible();
      await expect(free.getByTestId("rec-continue")).toHaveCount(0);
    }
    // never the course being viewed
    await expect(section.getByRole("link", { name: "Build MCP Servers and AI Agents" })).toHaveCount(0);
  });

  test("student who owns a recommended course sees Continue learning, never a price for it", async ({ page }) => {
    await login(page, USERS.student);
    await page.goto(`/courses/${MCP}`);
    const free = page.getByTestId("recs-course").getByTestId("rec-item").filter({ hasText: FREE_TITLE });
    test.skip(!(await free.count()), "the owned course is not recommended from this course in this catalogue");
    await expect(free.getByTestId("rec-continue")).toBeVisible();
    await expect(free.getByText("You own it")).toBeVisible();
  });

  test("guest: adding a recommended course puts it in the cart and takes it out of the recommendations", async ({ page }) => {
    await page.goto(`/courses/${FOUNDATIONS}`);
    const section = page.getByTestId("recs-course");
    const card = section.getByTestId("rec-item").filter({ has: page.getByTestId("rec-add") }).first();
    const add = card.getByTestId("rec-add");
    await expect(add).toBeVisible();
    // the first visible link is the course title (the cover link is hidden from assistive technology)
    const title = (await card.getByRole("link").first().textContent())?.trim() ?? "";
    await add.click();
    // the card swaps its cart button for "In cart" (found by title: the add button is gone)
    await expect(section.getByTestId("rec-item").filter({ hasText: title }).getByRole("link", { name: /in your cart/ })).toBeVisible();
    await page.goto("/cart");
    await expect(page.getByTestId("cart-item").filter({ hasText: title })).toBeVisible();
    const cartRecs = page.getByTestId("recs-cart");
    if (await cartRecs.count()) await expect(cartRecs.getByText(title, { exact: true })).toHaveCount(0);
  });
});
