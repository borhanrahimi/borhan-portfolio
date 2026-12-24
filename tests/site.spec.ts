import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

// Smoke tests for the live page: it loads, every section is there, nothing
// errors, and axe finds no accessibility problems (ADR 0026).

const sections = ["home", "about", "experience", "projects", "contact"];

test("home page loads with every section and no errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });

  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page.locator("h1")).toBeVisible();
  for (const id of sections)
    await expect(page.locator(`section#${id}`)).toBeAttached();

  await page.waitForLoadState("networkidle");
  expect(errors).toEqual([]);
});

test("home page has no accessibility violations", async ({ page }) => {
  // Check the finished page, not text mid fade-in: on a slow CI runner axe
  // would otherwise measure half-transparent text as low contrast.
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(violations.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
});

test("theme toggle switches theme, and its name says what it shows", async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, "The toggle's label is hidden on small screens.");
  await page.goto("/");
  const html = page.locator("html");
  const toggle = page.getByRole("button", { name: /mode, switch to/ });
  const before = await html.getAttribute("data-theme");
  await toggle.click();
  await expect(html).not.toHaveAttribute("data-theme", before ?? "");
  // WCAG 2.5.3: the spoken name starts with the visible word.
  const shown = (await toggle.innerText()).trim().toLowerCase();
  expect(
    (await toggle.getAttribute("aria-label"))?.toLowerCase().startsWith(shown),
  ).toBe(true);
});

test("unknown address shows the 404 page", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.locator("#not-found-title")).toBeVisible();
  await expect(page.locator('meta[name="robots"]').first()).toHaveAttribute(
    "content",
    /noindex/,
  );
  await expect(
    page.getByRole("link", { name: "Back to home" }),
  ).toHaveAttribute("href", "/");
});

test("security headers are sent", async ({ request }) => {
  const headers = (await request.get("/")).headers();
  expect(headers["content-security-policy"]).toContain(
    "frame-ancestors 'none'",
  );
  expect(headers["x-frame-options"]).toBe("DENY");
  expect(headers["x-content-type-options"]).toBe("nosniff");
});

test("robots.txt and sitemap.xml are served", async ({ request }) => {
  expect((await request.get("/robots.txt")).status()).toBe(200);
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  expect(await sitemap.text()).toContain("<urlset");
});

test("phone section bar jumps to a section and marks it", async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, "The section bar shows below large screens.");
  await page.goto("/");
  const bar = page.locator('header nav[aria-label="Sections"]').last();
  await bar.getByRole("link", { name: "Projects", exact: true }).click();
  await expect(bar.locator('[aria-current="location"]')).toHaveText("Projects");
  // The section starts just under the sticky header, not hidden behind it.
  await expect
    .poll(() =>
      page
        .locator("#projects")
        .evaluate((el) => el.getBoundingClientRect().top),
    )
    .toBeGreaterThanOrEqual(100);
});

test("NetGuard's new-device alert trusts the visitor and forgets them again", async ({
  page,
}) => {
  await page.goto("/#projects");
  const trust = page.getByRole("button", { name: "Trust this device" });
  await trust.click();
  const trusted = page.getByRole("button", { name: /Trusted/ });
  await expect(trusted).toHaveAttribute("aria-pressed", "true");
  await expect(
    page.getByText("Added to baseline. Welcome to the network."),
  ).toBeVisible();
  await trusted.click();
  await expect(trust).toHaveAttribute("aria-pressed", "false");
});
