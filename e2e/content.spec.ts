import { test, expect } from "./fixtures";
import { mockFirestore } from "./firestore-mock";

test.beforeEach(({ context }) => mockFirestore(context));

test("experience lists every entry, newest first", async ({ page }) => {
  await page.goto("/experience");

  const companies = page.getByRole("heading", { level: 2 });
  await expect(companies).toHaveText(["Rivian & Volkswagen Group Technologies", "Bubbel"]);

  const [full, old] = [page.getByRole("article").nth(0), page.getByRole("article").nth(1)];
  await expect(full.getByText("Terraform")).toBeVisible();
  await expect(full.getByText("API_LATENCY")).toBeVisible();
  // The metric without a label is dropped.
  await expect(full.getByRole("term")).toHaveCount(4);
  await expect(page.getByText("to 200 milliseconds.")).toBeVisible();

  await expect(old.getByText("Engineered club & chat feature")).toBeVisible();
  await expect(old.getByRole("term")).toHaveCount(0);
});

test("stored markup is never rendered, in new entries or old ones", async ({ page }) => {
  await page.goto("/experience");
  const bullets = (index: number) =>
    page.getByRole("article").nth(index).locator(".bullets li");

  await expect(bullets(0)).toHaveText([
    "Fixed 4s API latency caused by worker saturation from heavy polling.",
    `Markup such as <img src=x onerror="document.title='unsafe'"> is only text.`,
  ]);
  await expect(bullets(1)).toHaveText(["Engineered club & chat feature", "Built messaging"]);
  await expect(page.getByRole("article").locator("img")).toHaveCount(0);
  await expect(page).not.toHaveTitle("unsafe");
});

test("projects lists every entry, newest first", async ({ page }) => {
  await page.goto("/projects");

  await expect(page.getByRole("heading", { level: 2 })).toHaveText([
    "S3 Inspired File System",
    "netflex",
  ]);
  const [full, old] = [page.getByRole("article").nth(0), page.getByRole("article").nth(1)];
  await expect(full.getByText("C++ / SYSTEMS")).toBeVisible();
  await expect(full.getByText("Concurrent by design")).toBeVisible();
  // The trailing comma in the stored value is trimmed.
  await expect(old.getByRole("listitem")).toHaveText(["Next.js", "React.js"]);
  await expect(old.getByRole("link", { name: "GitHub" })).toHaveAttribute(
    "href",
    "https://github.com/gutsyguy/netflex"
  );
});

test("project art follows the theme", async ({ page }) => {
  await page.goto("/projects");
  const art = page.getByRole("img", { name: "S3 Inspired File System preview" });

  await expect(art).toHaveAttribute("src", /\/art\/s3-dark\.svg$/);
  await page.getByRole("switch").click();
  await expect(art).toHaveAttribute("src", /\/art\/s3-light\.svg$/);
});

test("a project page shows its stored HTML and images", async ({ page }) => {
  await page.goto("/projects/netflex");

  await expect(page.getByRole("heading", { level: 1, name: "netflex" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Work in progress" })).toBeVisible();
  await expect(page.locator(".stored-html img")).toHaveAttribute("src", "/netflex.png");
});

test("an unknown project says so and links back", async ({ page }) => {
  await page.goto("/projects/nope");

  await expect(page.getByRole("heading", { name: "Project not found" })).toBeVisible();
  await page.getByRole("link", { name: "All projects" }).click();
  await expect(page).toHaveURL("/projects");
});
