import { test, expect } from "@playwright/test";
test("live preview fits first and can zoom and return to fit", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Try a sample", exact: true }).click();
  await page.getByRole("button", { name: "Customize wallpaper" }).click();
  await page.getByRole("button", { name: "View preview", exact: true }).click();
  const dialog = page.getByRole("dialog", { name: "Live wallpaper preview" });
  await expect(
    dialog.getByRole("button", { name: "Fit to screen", exact: true }),
  ).toHaveAttribute("aria-pressed", "true");
  const phone = dialog.locator(".phone-device");
  await expect(phone).toBeInViewport({ ratio: 1 });
  const fitted = await phone.boundingBox();
  await dialog.getByRole("button", { name: "Zoom in", exact: true }).click();
  await expect
    .poll(async () => (await phone.boundingBox()).width)
    .toBeGreaterThan(fitted.width);
  await dialog
    .getByRole("button", { name: "Fit to screen", exact: true })
    .click();
  await expect(phone).toBeInViewport({ ratio: 1 });
});
test("setup stays collapsed until requested and direct links open it", async ({
  page,
}) => {
  await page.goto("/guide");
  await expect(page.locator("#setup")).not.toHaveAttribute("open", "");
  await expect(
    page.getByRole("button", { name: "Windows", exact: true }),
  ).not.toBeVisible();
  await page.getByRole("link", { name: /Set up your own copy/ }).click();
  await expect(
    page.getByRole("button", { name: "Windows", exact: true }),
  ).toBeVisible();
  await page.goto("/guide#api");
  await expect(
    page.getByRole("heading", { name: "2. Add your Gemini key" }),
  ).toBeInViewport();
});
test("slow scans explain the wait and failures offer manual recovery", async ({
  page,
}) => {
  await page.clock.install();
  let release;
  const pending = new Promise((resolve) => {
    release = resolve;
  });
  await page.route("**/api/extract", async (route) => {
    await pending;
    await route.fulfill({
      status: 503,
      contentType: "application/json",
      body: JSON.stringify({
        error: "Image reading is temporarily unavailable.",
      }),
    });
  });
  await page.goto("/");
  await page
    .getByLabel("Upload timetable image")
    .setInputFiles("tests/fixtures/timetable-sample.jpg");
  await expect(
    page.getByRole("heading", { name: "Reading your timetable" }),
  ).toBeVisible();
  await page.clock.fastForward(16000);
  await expect(page.getByText(/Still reading your image/)).toBeVisible();
  release();
  const error = page
    .getByRole("alert")
    .filter({ hasText: "We couldn’t read your timetable" });
  await expect(error).toBeVisible();
  await error.getByRole("button", { name: "Add classes manually" }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page.getByLabel("Subject Name")).toBeVisible();
});
