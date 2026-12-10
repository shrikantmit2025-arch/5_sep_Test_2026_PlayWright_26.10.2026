import { test, expect } from '@playwright/test'

import testdata1 from "../TestData/testdata.json";

//test.describe("Group login", async () => {
    
// test.
   
for (let i = 0; i < testdata1.length;i++){

test(`Test 1 test Login data ${i+1} `, async ({ page }) => {

    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");
    await page.locator('//input[@name="username"]').fill(testdata1[i].username);
    await page.locator('//input[@type="password"]').fill(testdata1[i].password);
    //button[contains(text(),"Login")]
    //await page.locator('//button[@type="submit" and contains(normalize-space(.),"Login")]').click();
    await page.locator('//button[contains(normalize-space(.),"Login")]').click();

    if (testdata1[i].username === "Admin" & testdata1[i].password === "admin123") {

        await expect(page.locator('//h6["Dashboard"]')).toBeVisible();
        console.log("test sucessfull done","username",testdata1[i].username,"password :",testdata1[i].password);
    }
    else { 
        console.log("test fail", "username :", testdata1[i].username, "password :", testdata1[i].password);
        
        //*[@id="content"]
    }
});
    
    
}
//});

