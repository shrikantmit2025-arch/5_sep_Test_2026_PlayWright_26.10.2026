//import { test, expect } from "@playwright/test";

import { test, expect } from "../Fixtures/customizedfixtures";

test("test customized fixtures", async ({ page, mayPage }) => {
    await page.locator('//input[@name="email"]').fill("eployee");
    await page.locator('//input[@name="pass"]').fill("eployee@546");
});