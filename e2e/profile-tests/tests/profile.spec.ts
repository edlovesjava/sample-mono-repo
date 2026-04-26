import { expect, test } from "@playwright/test";

test("user can create and see a new profile", async ({ page }) => {
  const username = `user_${Date.now()}`;

  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Profiles" })).toBeVisible();

  await page.getByLabel("username").fill(username);
  await page.getByLabel("displayName").fill("Test User");
  await page.getByLabel("email").fill(`${username}@example.com`);
  await page.getByRole("button", { name: "Create profile" }).click();

  await expect(page.getByTestId("profile-list")).toContainText(username);
});
