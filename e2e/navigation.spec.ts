import { test, expect } from "./fixtures";

test("navbar links open each page", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation");

  await nav.getByRole("link", { name: "Experience" }).click();
  await expect(page).toHaveURL("/experience");
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();

  await nav.getByRole("link", { name: "Project", exact: true }).click();
  await expect(page).toHaveURL("/projects");

  await nav.getByRole("link", { name: "Home" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { name: "Contact Me" })).toBeVisible();
});

test("theme switch turns dark mode on and off", async ({ page }) => {
  await page.goto("/experience");
  const html = page.locator("html");
  const themeSwitch = page.getByRole("switch");

  await expect(html).not.toHaveClass(/dark/);
  await themeSwitch.press("Space");
  await expect(html).toHaveClass(/dark/);
  await themeSwitch.press("Space");
  await expect(html).not.toHaveClass(/dark/);
});

test("resume popup opens and closes on an outside click", async ({ page }) => {
  await page.goto("/experience");
  const resume = page.locator('iframe[src*="drive.google.com"]');

  await expect(resume).toHaveCount(0);
  await page.getByRole("button", { name: "Resume" }).click();
  await expect(resume).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(resume).toHaveCount(0);
});
