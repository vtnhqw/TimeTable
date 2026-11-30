import { test, expect } from "@playwright/test";

for (const reducedMotion of ["no-preference", "reduce"]) {
  test(`image scanner is accessible and cancellable with motion ${reducedMotion}`, async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion });
    await page.setViewportSize({ width: 320, height: 760 });
    let release;
    const pending = new Promise((resolve) => {
      release = resolve;
    });
    await page.route("**/api/extract", async (route) => {
      await pending;
      await route
        .fulfill({
          status: 200,
          contentType: "application/json",
          body: JSON.stringify({ classes: [], warnings: [] }),
        })
        .catch(() => {});
    });
    try {
      await page.goto("/");
      await page
        .getByLabel("Upload timetable image")
        .setInputFiles("tests/fixtures/timetable-sample.jpg");
      await expect(
        page.getByRole("heading", { name: "Reading your timetable" }),
      ).toBeVisible();
      const image = page.getByAltText("Timetable being scanned");
      await expect(image).toBeVisible();
      await expect
        .poll(() => image.evaluate((img) => img.naturalWidth))
        .toBeGreaterThan(0);
      await expect(
        page.getByRole("progressbar", { name: "Reading timetable" }),
      ).not.toHaveAttribute("aria-valuenow");
      await expect(
        page.getByText("timetable-sample.jpg", { exact: true }),
      ).toBeVisible();
      await expect
        .poll(() =>
          page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        )
        .toBe(true);
      if (reducedMotion === "reduce") {
        expect(
          await page
            .locator(".scan-activity-track > span")
            .evaluate((track) => getComputedStyle(track).animationName),
        ).toBe("none");
      }
      await page.getByRole("button", { name: "Cancel scanning" }).click();
      await expect(
        page.getByRole("button", { name: "Upload image" }),
      ).toBeVisible();
      await expect(page.getByAltText("Timetable being scanned")).toHaveCount(0);
    } finally {
      release();
    }
  });
}
