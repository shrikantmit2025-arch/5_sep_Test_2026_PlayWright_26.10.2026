import { test, except } from '@playwright/test'

test('youtube test' , async ({ page }) => {
    
    await page.goto("https://www.youtube.com/");

    let serchbar = page.locator('//span[text()="Home"]');
    
    await expect(serchbar).toBeVisible(5000 );

    //await expect(serchbar).toBeVisible();
    await homeLink.click();
    
    await page.waitForTimeout(2000); 

});

test.only("Screenshots and title validation", async ({ page }) => { 
// 1. Open the site await
 page.goto("https://playwright.dev"); 
// 2. Full page screenshot 
await page.screenshot({ path: "playwright-home.png", fullPage: true });
 // 3. Element screenshot of the top navigation bar 
const navBar = page.locator("nav.navbar");
 await navBar.screenshot({ path: "nav-bar.png" }); 
// 4. Validate the page title contains "Playwright"
 await expect(page).toHaveTitle(/Playwright/);

 });
