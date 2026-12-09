import { test, expect } from "@playwright/test";
test.use({ baseURL: process.env.GUIDE_TEST_URL || "http://127.0.0.1:3000" });
test("guide preserves studio and fits narrow screens in both themes", async ({
  page,
  context,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.getByRole("button", { name: "Try a sample", exact: true }).click();
  const tabCount = context.pages().length;
  await page
    .getByRole("link", { name: "Guide", exact: true })
    .click();
  const guide = page;
  await expect(page).toHaveURL(/\/guide$/);
  expect(context.pages().length).toBe(tabCount);
  await expect(
    guide.getByRole("heading", { name: "Your schedule, on your lock screen." }),
  ).toBeVisible();
  await expect(
    guide.getByRole("link", { name: "Star on GitHub" }),
  ).toHaveAttribute("href", "https://github.com/vtnhqw/TimeTable");
  for (const theme of ["light", "dark"]) {
    await guide.evaluate(
      (theme) => (document.documentElement.dataset.theme = theme),
      theme,
    );
    expect(
      await guide.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  }
  await guide.getByRole("link", { name: /Run with my own API key/ }).click();
  await expect(guide).toHaveURL(/#setup$/);
  await guide.getByRole("button", { name: "Windows", exact: true }).click();
  await expect(guide.locator("pre").filter({ hasText: "Copy-Item" })).toBeVisible();
  await guide.getByRole("button", { name: "macOS / Linux", exact: true }).click();
  await expect(guide.locator("pre").filter({ hasText: "cp .env.example" })).toBeVisible();
  await expect(guide.locator("#help")).not.toHaveAttribute("open", "");
  await guide.locator("#help summary").click();
  await expect(guide.getByText("Image reading is unavailable", { exact: true })).toBeVisible();
  await guide.evaluate(() => Object.defineProperty(navigator, "clipboard", { configurable: true, value: { writeText: async () => {} } }));
  await guide.getByRole("button", { name: "Copy commands", exact: true }).first().click();
  await expect(guide.getByRole("button", { name: "Copied", exact: true })).toBeVisible();
  await expect(guide.getByRole("button", { name: "Copied", exact: true })).toHaveCount(0);
});
