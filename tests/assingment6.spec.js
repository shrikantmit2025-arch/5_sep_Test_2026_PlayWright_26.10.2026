import { test, expect } from '@playwright/test';

test("test5 DropDownlist1", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dropdown");

  const dd1 = page.locator("#dropdown");

  await dd1.selectOption("2");

  await expect(dd1).toHaveValue("2");
  await expect(dd1.locator("option:checked")).toHaveText("Option 2");

  const allOptions = await dd1.locator("option").allTextContents();
  console.log("Total options:", allOptions.length);

  for (const text of allOptions-1) {
    console.log(text);
  }
});



test("DropDownlist selectOption by label", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dropdown");

  const dd1 = page.locator("#dropdown");

  // Select by visible text
  await dd1.selectOption({ label: "Option 2" });

  // Validate value and visible text
  await expect(dd1).toHaveValue("2");
  await expect(dd1.locator("option:checked")).toHaveText("Option 2");

  // Print all options
  const allOptions = await dd1.locator("option").allTextContents();
  for (const text of allOptions) {
    console.log(text);
  }
});

/*Write a Playwright program that: 
1. Opens https://playwright.dev
2. Captures a Full Page Screenshot named:  playwright-home.png 
3. Captures an Element Screenshot of the top navigation bar named: nav-bar.png 
4. Validates that the page title contains Playwright. 
*/
test.only("Test4 Screenshots and title validation", async ({ page }) => {
  // 1. Open the site
  await page.goto("https://playwright.dev");

  // 2. Full page screenshot
  await page.screenshot({ path: "playwright-home.png", fullPage: true });

  // 3. Element screenshot of the top navigation bar
  const navBar = page.locator("nav.navbar");
  await navBar.screenshot({ path: "nav-bar.png" });

  // 4. Validate the page title contains "Playwright"
  await expect(page).toHaveTitle(/Playwright/);
});
