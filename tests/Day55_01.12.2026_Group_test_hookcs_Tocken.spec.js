import { test, expect } from "@playwright/test";

test.describe("test Group 1 Logine ", () => {
      test.beforeEach("" ,async ({ page}) => {
           console.log("=============Before all==============");
      });
 
    test("test 1 login successfully ", async ({ page }) => {
        await page.goto("https://the-internet.herokuapp.com/login");
        await page.locator("#username").fill("tomsmith");
        await page.locator("#password").fill("SuperSecretPassword!");
        await page.locator('//button[@class="radius"]').click();
        console.log(" Test run successfully ");
    });

    test("test 2 login successfully", async ({ page }) => {
        await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
        await page.locator('//input[@name="username"]').fill("Admin");
        await page.locator('//input[@name="password"]').fill("admin123");
        await page.locator('//button[@type="submit"]').click();
        
        console.log(" Test run successfully ");
    });

    test.afterEach("afterEach test run", async ({ page }) => {
        console.log("=============After all==============");
        console.log(" Test run successfully Each time");
    }); 

});