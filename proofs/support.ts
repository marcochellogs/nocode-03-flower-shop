import path from "node:path";
import type { Page } from "@playwright/test";

// Every proof saves a picture of what it saw. Look at it: the picture is the evidence.
export async function snap(page: Page, name: string) {
  await page.screenshot({ path: path.join("proofs", "pictures", `${name}.png`), fullPage: true });
}
