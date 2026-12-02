import { test, expect } from "@playwright/test";
import { snap } from "./support";

// MUST-BE-TRUE.md, sentence 1:
// "The page shows the business name at phone size."
test("the page shows the business name at phone size", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1, name: "Fiori Rosa" })).toBeInViewport();
  await snap(page, "01-shows-the-name");
});
