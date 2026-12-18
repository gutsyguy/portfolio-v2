import { test, expect } from "./fixtures";
import { answer, FIRESTORE } from "./firestore-mock";

for (const [path, heading] of [
  ["/", "Yalamber Subba"],
  ["/about", "About me"],
  ["/skills", "Technical skills"],
  ["/contact", "Let's build what's next"],
]) {
  test(`${path} does not need Firestore`, async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on("pageerror", (error) => pageErrors.push(error));

    await page.goto(path);

    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect(pageErrors).toEqual([]);
  });
}

for (const [path, heading, entry] of [
  ["/experience", "Professional experience", "Bubbel"],
  ["/projects", "Projects", "netflex"],
  ["/projects/netflex", "netflex", "Work in progress"],
]) {
  test(`${path} shows an error, and Retry loads it`, async ({ page, context }) => {
    await page.goto(path);
    await expect(page.getByText("This content could not be loaded")).toBeVisible();
    await expect(page.getByText("LOADING...")).toBeHidden();

    await context.route(FIRESTORE, answer);
    await page.getByRole("button", { name: "Retry" }).click();

    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    await expect(page.getByRole("heading", { name: entry })).toBeVisible();
  });
}

test("a request that never gets an answer ends in the error state", async ({
  page,
  context,
}) => {
  await page.clock.install();
  let requested = () => {};
  const request = new Promise<void>((resolve) => (requested = resolve));
  await context.route(FIRESTORE, () => requested());

  await page.goto("/experience");
  await request;
  await expect(page.getByText("LOADING...")).toBeVisible();
  await page.clock.fastForward("00:11");

  await expect(page.getByText("This content could not be loaded")).toBeVisible();
});
