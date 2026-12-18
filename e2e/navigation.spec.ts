import { test, expect } from "./fixtures";

test("nav links open each page and mark the current one", async ({ page }) => {
  await page.goto("/about");
  const nav = page.getByRole("navigation", { name: "Main" });

  for (const [link, path, heading] of [
    ["Experience", "/experience", "Professional experience"],
    ["Projects", "/projects", "Projects"],
    ["Skills", "/skills", "Technical skills"],
    ["Contact", "/contact", "Let's build what's next"],
    ["About", "/about", "About me"],
    ["Home", "/", "Yalamber Subba"],
  ]) {
    await nav.getByRole("link", { name: link }).click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(nav.locator('[aria-current="page"]')).toHaveText(link);
  }
});

test("opening a page starts at its top", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 600 });
  await page.goto("/about");
  const content = page.getByRole("main");
  await content.evaluate((element) => element.scrollTo(0, 200));
  expect(await content.evaluate((element) => element.scrollTop)).toBeGreaterThan(0);

  await page.getByRole("link", { name: "Skills" }).click();

  await expect(page.getByRole("heading", { name: "Technical skills" })).toBeVisible();
  await expect.poll(() => content.evaluate((element) => element.scrollTop)).toBe(0);
});

test("theme starts dark and the switch turns light mode on and off", async ({ page }) => {
  await page.goto("/about");
  const html = page.locator("html");
  const themeSwitch = page.getByRole("switch", { name: "Light theme" });

  await expect(html).toHaveClass(/dark/);
  await expect(themeSwitch).not.toBeChecked();
  await themeSwitch.press("Space");
  await expect(html).not.toHaveClass(/dark/);
  await expect(themeSwitch).toBeChecked();
  await themeSwitch.press("Space");
  await expect(html).toHaveClass(/dark/);
});

test("resume popup opens and closes on an outside click", async ({ page }) => {
  await page.goto("/contact");
  const resume = page.locator('iframe[src*="drive.google.com"]');

  await expect(resume).toHaveCount(0);
  await page.getByRole("button", { name: "Resume" }).click();
  await expect(resume).toBeVisible();
  await page.mouse.click(5, 5);
  await expect(resume).toHaveCount(0);
});

test("the splash clears by itself and only plays on home", async ({ page }) => {
  await page.goto("/");
  const splash = page.getByTestId("splash");
  await expect(splash).toBeVisible();
  await expect(splash).toBeHidden();

  await page.goto("/about");
  await expect(splash).toHaveCount(0);
});

test.describe("on a phone", () => {
  test.use({ viewport: { width: 390, height: 844 } });

  test("pages fit the width, and the nav and theme switch work", async ({ page }) => {
    for (const path of ["/", "/about", "/experience", "/projects", "/skills", "/contact"]) {
      await page.goto(path);
      const overflow = await page.evaluate(() =>
        [document.documentElement, document.querySelector("main")!].map(
          (element) => element.scrollWidth - element.clientWidth
        )
      );
      expect(overflow, path).toEqual([0, 0]);
    }

    await page.getByRole("switch").click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await page.getByRole("link", { name: "About" }).click();
    await expect(page).toHaveURL("/about");
  });
});
