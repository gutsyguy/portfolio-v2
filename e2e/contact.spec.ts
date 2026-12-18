import type { Page } from "@playwright/test";
import { test, expect } from "./fixtures";

const entry = {
  Name: "Test Visitor",
  Email: "visitor@example.com",
  Subject: "Hello",
  Message: "A test message",
};

const fillForm = async (page: Page) => {
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send a message" }).click();
  for (const [label, value] of Object.entries(entry)) {
    await page.getByLabel(label, { exact: true }).fill(value);
  }
};

const submitForm = async (page: Page) => {
  await fillForm(page);
  const response = page.waitForResponse("**/api/contact");
  await page.getByRole("button", { name: "Submit" }).click();
  return response;
};

const expectDraftKept = async (page: Page) => {
  for (const [label, value] of Object.entries(entry)) {
    await expect(page.getByLabel(label, { exact: true })).toHaveValue(value);
  }
};

test("a successful send posts the message and clears the form", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({ json: { message: "Email sent successfully!" } })
  );

  const response = await submitForm(page);

  expect(response.request().postDataJSON()).toEqual({
    name: entry.Name,
    email: entry.Email,
    subject: entry.Subject,
    message: entry.Message,
  });
  for (const label of Object.keys(entry)) {
    await expect(page.getByLabel(label, { exact: true })).toHaveValue("");
  }
  await expect(page.getByText("Message sent. Thank you!")).toBeVisible();
});

test("a failed send keeps what was typed", async ({ page }) => {
  await page.route("**/api/contact", (route) =>
    route.fulfill({ status: 500, json: { error: "Failed to send email" } })
  );
  const failureHandled = page.waitForEvent("console", (message) =>
    message.text().includes("Failed to send email")
  );

  await submitForm(page);
  await failureHandled;

  await expect(page.getByText("Your message could not be sent")).toBeVisible();
  await expectDraftKept(page);
});

test("a dropped connection shows the failure and keeps what was typed", async ({ page }) => {
  await page.route("**/api/contact", (route) => route.abort());

  await fillForm(page);
  await page.getByRole("button", { name: "Submit" }).click();

  await expect(page.getByText("Your message could not be sent")).toBeVisible();
  await expect(page.getByRole("button", { name: "Submit" })).toBeEnabled();
  await expectDraftKept(page);
});

test("Escape closes the form and reopening it keeps the draft", async ({ page }) => {
  await fillForm(page);

  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toBeHidden();
  await page.getByRole("button", { name: "Send a message" }).click();

  await expectDraftKept(page);
});

test("the API answers malformed JSON with a 500", async ({ request }) => {
  // Parsing fails before the route creates a mail transport.
  const response = await request.post("/api/contact", {
    headers: { "Content-Type": "application/json" },
    data: Buffer.from("{not json"),
  });

  expect(response.status()).toBe(500);
  expect(await response.json()).toEqual({ error: "Failed to send email" });
});
