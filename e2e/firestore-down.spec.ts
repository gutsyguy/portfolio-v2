import { test, expect } from "./fixtures";

// Firestore gives up on an unreachable backend within about 10 seconds.
const FIRESTORE_GIVE_UP_MS = 15_000;

test("home keeps its intro and contact form", async ({ page }) => {
  const pageErrors: Error[] = [];
  page.on("pageerror", (error) => pageErrors.push(error));
  // The slider logs the project list once the query settles.
  const querySettled = page.waitForEvent("console", {
    predicate: (message) =>
      message.text() === "[]" || message.text().includes("Error fetching"),
    timeout: FIRESTORE_GIVE_UP_MS,
  });

  await page.goto("/");
  await querySettled;

  await expect(page.getByRole("heading", { name: "Yalamber Subba" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Contact Me" })).toBeVisible();
  expect(pageErrors).toEqual([]);
});

test("experience still shows its heading", async ({ page }) => {
  await page.goto("/experience");
  await expect(page.getByRole("heading", { name: "Experience" })).toBeVisible();
});

test("projects stops loading and keeps the navbar", async ({ page }) => {
  await page.goto("/projects");
  await expect(page.getByText("Processing...")).toBeHidden({
    timeout: FIRESTORE_GIVE_UP_MS,
  });
  await expect(page.getByRole("link", { name: "Yalamber Subba" })).toBeVisible();
});
