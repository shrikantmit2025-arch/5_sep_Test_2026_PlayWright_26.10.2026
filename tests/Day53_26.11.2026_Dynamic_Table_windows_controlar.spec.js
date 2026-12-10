import {test, expect } from '@playwright/test';
import { promises } from 'node:dns';

test("Test 1 windows", async ({ page }) => {

    await page.goto('https://demo.automationtesting.in/Windows.html');
    
      
    await expect(page).toHaveTitle(/Frames & windows/i);

    console.log("Parent title:", await page.title());
    console.log("parent url :", page.url()); //

    console.log("parent windows count: ", page.context().pages().length);

    // Browser - Browser instence (chrome, firefox, webkit)
    // context -  isolated browser serching 
    // page    - indivdula tab or windows 
    
    const[popup] = await Promise.all([
        page.waitForEvent('popup'),
        page.getByRole('button', { name: "click" }).click()
    ]);

    console.log("popup captured successfull");
    console.log("total window : ", page.context().pages().length);

    console.log("child title : ", await popup.title());
    console.log("child url:", popup.url());

    await expect(popup).toHaveTitle(/selenium/i);
    await expect(popup).toHaveURL(/selenium/);
    
    // const doc = popup.locator('//a[@href="http://www.selenium.dev"]');
    // //await expect(doc).toBeVisible();
    // const text = (doc.textContent()?.trim());


    //const doc = popup.locator('//a[@href="http://www.selenium.dev"]');
     const documentation = popup.locator('//a[@href="/documentation"]');
    await expect(documentation).toBeVisible();
//
    console.log("text content: ", await documentation.textContent());
    
    await page.waitForTimeout(3000);
    await popup.close();

    console.log("child window close");

    // After closing Child Window, only Parent Window remains.
    console.log("Remaining Windows :", page.context().pages().length);

    // ======================================================
    // STEP 9 - CONTINUE USING PARENT WINDOW
    // ======================================================
    /*
    No switchTo().window() is required.
    
    The original 'page' variable still represents
    the Parent Window.
    */

    await expect(page).toHaveURL("https://demo.automationtesting.in/Windows.html");

    console.log("Parent Window Validation Passed");

    await page.waitForTimeout(3000);
});