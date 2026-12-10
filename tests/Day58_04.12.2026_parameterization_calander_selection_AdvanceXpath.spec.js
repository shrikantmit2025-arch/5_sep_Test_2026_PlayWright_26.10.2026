import { test, expect } from "@playwright/test";
import * as MYXLSX from "xlsx";

const Xpath = MYXLSX.readFile('./TestData/testfileTwo.xlsx');
const sheet = Xpath.Sheets["LoginData"];

const testData = MYXLSX.utils.sheet_to_json(sheet);

//const webpath = "https://www.saucedemo.com/"

for (const data of testData) { 
    test(`Login test 1 -${data.TestID}`, async ({ page }) => {
        //await page.goto("webpath");
        await page.goto("https://www.saucedemo.com/");
        //await page.pause();
        
        //await page.locator('//input[@id="user-name"or @type="text"]').fill(data.UserName);
         await page.fill('//input[@id="user-name"or @type="text"]', String(data.UserName));
        await page.locator('//input[@id="password" and @type="password" ]').fill(data.Passwrod);
        await page.locator('//input[@id="login-button"or @value="Login"]').click();
        if ((data.Expected).trim().toLowerCase() === "success") {
            await expect(page).toHaveURL(/inventory/);
            await page.locator('//a[@id="logout_sidebar_link" or contains(text(),"Logout")]').click(); 

        }
        else { 
            //const error =  page.locator('[data-test="error"]').textContent()
            //locator('div').filter({ hasText: /^Epic sadface: Username is required$/ })
           expect(page.locator('[data-test="error"]')).toHaveText(/Epic sadface: Sorry, this user has been locked out/);
            console.log("invalid user password ");
        }
    });

}