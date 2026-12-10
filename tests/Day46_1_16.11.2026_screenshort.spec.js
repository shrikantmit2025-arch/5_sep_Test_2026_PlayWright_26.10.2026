import { test, expect } from "@playwright/test";

test("Test 1 Screen short", async ({page})=>{


    await page.goto("https://the-internet.herokuapp.com/radio_buttons");

    const redColor = page.locator('(//legend["Favorite color"])[1]');

    await page.locator('//input[@id="red"]').check();
    
    await expect(page.locator('//input[@id="red"]')).toHaveValue("red");

    const date = new Date();
    const screenshotName = `screenshorts/Test_${date.getTime()}.png`;

   // await page.screenshot({ path: screenshotName });
    
    // 1. Save to disk (optional)
  const buffer = await page.screenshot({ path: screenshotName });

  // 2. Attach to the report
  await testInfo.attach('My Screenshot', {
    body: buffer,
    contentType: screenshotName,
  });


});