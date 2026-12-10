import { test, expect } from '@playwright/test';
// TC01 - Home Page Test
//=============================================================
test('My Home page TC-001', async({ page })=> { 
    await page.goto('https://www.facebook.com/');
    let pageTital = await page.title();
    console.log("page title : ", pageTital);

    await page.url('https://www.facebook.com/');
    let getUrl = await page.url();
    console.log("url", getUrl);
    
    await expect(page).toHaveTitle(pageTital);
    await page.waitForTimeout(5000);
    //page.waitForTimeout(5000);
});

test('My Home page TC-002', async ({ page }) => {

    await page.goto('https://www.amazon.in/');
    let pageTitle = await page.title();
    console.log(pageTitle);

    await page.url('https://www.facebook.com/');
    let pageUrl = await page.url();
    await page.waitForTimeout(5000);
    console.log(pageUrl);
 
    //await expect(page).toHaveTitle("Register");
    await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');
    await page.waitForTimeout(5000); 
    //expect(page).toHaveURL(expectedURL)
 });


