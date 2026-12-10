
import { test, expect } from '@playwright/test';
//import { title } from 'node:process';
// TC01 - Home Page Test
//=============================================================
test('My Home page TC-001', async({ page })=> { 
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    let pageTital = await page.title();
    console.log("page title : ", pageTital);
    await expect(page).toHaveTitle(pageTital);
    await page.waitForTimeout(5000);
    //page.waitForTimeout(5000);
});


test.only('test Web 1', async ({ page }) => {
    
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');
    await page.locator("#number1Field").fill('10');
    await page.locator("#number2Field").fill('20');
    await page.locator('//select[@name="selectOperation"]').selectOption({label :'Add'});
    await page.getByRole('button', { name: 'Calculate' }).click();

    /*
    await page.getByRole('textbox', { name: 'First number' }).fill("10");
    await page.getByRole('textbox', { name: 'Second number'}).fill("23")
    await page.locator('//select[@name="selectOperation"]').fill('Add');
    await page.getByRole('button', { id: 'calculateButton' }).click();

   //await expect(page).toBe*/
    
});