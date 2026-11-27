import { expect, test } from "@playwright/test";

test.describe("J1: estimate then request a quote", () => {
  test("estimator result flows into a pre-filled demo quote", async ({ page }) => {
    await page.goto("/en/estimator/");
    const results = page.getByRole("region", { name: "Your estimate" });
    await expect(results).toContainText("kWp");

    // Change the bill: the result updates live.
    const amount = page.getByLabel("Monthly electricity bill");
    const before = await results.innerText();
    await amount.fill("150000");
    await expect(results).not.toHaveText(before);

    // Invalid input shows an inline error instead of a result.
    await amount.fill("0");
    await expect(page.getByText("Enter an amount greater than zero.").first()).toBeVisible();
    await amount.fill("150000");

    await page.getByRole("link", { name: "Request a detailed quote" }).click();
    await expect(page).toHaveURL(/\/en\/contact\/\?type=home/);
    await expect(page.getByText(/Pre-filled from your estimate/)).toBeVisible();

    await page.getByLabel("Full name").fill("Test User");
    await page.getByLabel("Email").fill("test@example.com");
    await page.getByLabel("Country").fill("Côte d'Ivoire");
    await page.getByRole("checkbox").check();
    await page.getByRole("button", { name: "Send request" }).click();
    await expect(page.getByRole("status")).toContainText("Thank you, request received.");
  });
});

test("quote form validates required fields", async ({ page }) => {
  await page.goto("/en/contact/");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Please fix the highlighted fields.")).toBeVisible();
  await expect(page.getByLabel("Full name")).toHaveAttribute("aria-invalid", "true");
  await page.getByLabel("Email").fill("not-an-email");
  await page.getByRole("button", { name: "Send request" }).click();
  await expect(page.getByText("Enter a valid email address.")).toBeVisible();
});

test("query-string pre-fill ignores unsafe values", async ({ page }) => {
  const dialogs: string[] = [];
  page.on("dialog", (d) => {
    dialogs.push(d.message());
    void d.dismiss();
  });
  await page.goto("/en/contact/?type=%3Cscript%3Ealert(1)%3C/script%3E&kwh=%3Cimg%20src=x%20onerror=alert(2)%3E");
  await expect(page.getByText(/Pre-filled/)).toHaveCount(0);
  expect(dialogs).toEqual([]);
});

test("projects filter and lightbox", async ({ page }) => {
  await page.goto("/en/projects/");
  const cards = page.locator("[data-category]");
  await expect(cards.filter({ visible: true })).toHaveCount(6);
  await page.getByRole("button", { name: /^Storage/ }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(1);
  await page.getByRole("button", { name: /^All/ }).click();
  await expect(cards.filter({ visible: true })).toHaveCount(6);

  await page.goto("/en/projects/thies-hybrid/");
  const first = page.getByRole("button", { name: "Open image 1 of 3" });
  await first.click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog).toContainText("1 of 3");
  await page.keyboard.press("ArrowRight");
  await expect(dialog).toContainText("2 of 3");
  await page.keyboard.press("Escape");
  await expect(dialog).toBeHidden();
  await expect(first).toBeFocused();
});

test("language switch keeps the current page", async ({ page }) => {
  await page.goto("/en/solutions/storage/");
  await page.getByRole("link", { name: "Passer en français" }).click();
  await expect(page).toHaveURL(/\/fr\/solutions\/storage\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fr");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Stockage & pilotage");
});

test("mobile menu traps focus and closes on Escape", async ({ page, isMobile }) => {
  test.skip(!isMobile, "mobile only");
  await page.goto("/en/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.click();
  const menu = page.locator("#mobile-menu");
  await expect(menu).toBeVisible();
  for (let i = 0; i < 15; i++) await page.keyboard.press("Tab");
  expect(await menu.evaluate((m) => m.contains(document.activeElement))).toBe(true);
  await page.keyboard.press("Escape");
  await expect(menu).toBeHidden();
  await expect(toggle).toBeFocused();
});

test("root redirects to a locale", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/(en|fr)\/$/);
});

test("unknown URL shows the bilingual 404", async ({ page }) => {
  const res = await page.goto("/en/does-not-exist/");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("This page drifted off the grid.")).toBeVisible();
  await expect(page.getByText("Cette page s’est déconnectée du réseau.")).toBeVisible();
});
