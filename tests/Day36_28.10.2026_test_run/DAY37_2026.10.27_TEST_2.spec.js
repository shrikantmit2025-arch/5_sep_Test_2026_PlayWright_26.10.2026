import { test, expect } from '@playwright/test';

test('Test forwar_backward_refresh Tc-001', async ({ page }) => {
    // Step 1: Navigate to amazon
    await page.goto("https://www.amazon.in/");

    let pageTitle = await page.title();
    console.log(pageTitle);
    await expect(page).toHaveTitle(pageTitle);
 //await expect(page).toHaveTitle(pageTitle);
    await page.waitForTimeout(5000);

    //let pageurl = await page.pageurl();
    console.log('Amazon url', page.url());

    //await expect(page).toHaveTitle(pageTitle);
     await expect(page).toHaveTitle('Online Shopping site in India: Shop Online for Mobiles, Books, Watches, Shoes and More - Amazon.in');
    await expect(page).toHaveURL(/amazon/);

    console.log('amazon tile',pageTitle );
    
    await page.goForward("https://www.amazon.in/");
    await expect(page).toHaveURL("https://www.amazon.in/");
});
 
//test('Tc-001 test weburl',async({page})=>{
//  await page.setViewportSize({
//    width : 400
//    hight : 200});
//await page.url('https://amazon.in');
//});