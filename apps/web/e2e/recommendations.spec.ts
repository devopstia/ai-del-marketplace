import { test, type APIRequestContext } from "@playwright/test";
import { expect, login, USERS } from "./helpers";

/**
 * Course recommendations (owner 2026-11-28, design B "Learning path"; docs/COURSE_PLATFORM_REFERENCE.md §5b) on the
 * seeded catalogue: the course page section for a visitor and for a student who owns a recommended course, and the
 * guest cart (an added course leaves the recommendations, never added by itself).
 * The courses are found in the running catalogue (seed only, or seed + import-del, which replaces the demo courses).
 */
type Rec = { slug: string; title: string; priceCents: number };
type Found = { slug: string; title: string; recs: Rec[] };

async function findCourse(request: APIRequestContext, baseURL: string, want: (recs: Rec[]) => boolean): Promise<Found> {
  const api = process.env.E2E_API_URL ?? baseURL.replace(/\/$/, "").replace(/:(\d+)$/, (_, p) => `:${Number(p) + 1000}`);
  const list = (await (await request.get(`${api}/api/courses?limit=50`)).json()) as { items: { id: string; slug: string; title: string }[] };
  for (const c of list.items) {
    if (c.slug.startsWith("e2e-") || c.slug.startsWith("smoke-")) continue;
    const r = (await (await request.get(`${api}/api/recommendations?location=course&courseId=${c.id}`)).json()) as { items?: Rec[] };
    if (r.items?.length && want(r.items)) return { slug: c.slug, title: c.title, recs: r.items };
  }
  throw new Error("no published course with matching recommendations in this catalogue");
}

test.describe("course recommendations", () => {
  test("visitor: the learning path shows labelled, real courses and a free one offers Start free", async ({ page, request, baseURL }) => {
    const src = await findCourse(request, baseURL!, () => true);
    await page.goto(`/courses/${src.slug}`);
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
    const freeRec = src.recs.find((r) => r.priceCents === 0);
    const free = items.filter({ hasText: freeRec?.title ?? "\u0000none" });
    if (freeRec && (await free.count())) {
      await expect(free.getByRole("link", { name: "Start free" })).toBeVisible();
      await expect(free.getByTestId("rec-continue")).toHaveCount(0);
    }
    // never the course being viewed
    await expect(section.getByRole("link", { name: src.title, exact: true })).toHaveCount(0);
  });

  test("student who owns a recommended course sees Continue learning, never a price for it", async ({ page, request, baseURL }) => {
    const src = await findCourse(request, baseURL!, () => true);
    const freeRec = src.recs.find((r) => r.priceCents === 0);
    await login(page, USERS.student);
    await page.goto(`/courses/${src.slug}`);
    const free = page.getByTestId("recs-course").getByTestId("rec-item").filter({ hasText: freeRec?.title ?? "\u0000none" });
    test.skip(!(await free.count()), "the owned course is not recommended from this course in this catalogue");
    await expect(free.getByTestId("rec-continue")).toBeVisible();
    await expect(free.getByText("You own it")).toBeVisible();
  });

  test("guest: adding a recommended course puts it in the cart and takes it out of the recommendations", async ({ page, request, baseURL }) => {
    const src = await findCourse(request, baseURL!, (recs) => recs.some((r) => r.priceCents > 0));
    await page.goto(`/courses/${src.slug}`);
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
