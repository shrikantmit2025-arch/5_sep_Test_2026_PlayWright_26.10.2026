import { test, expect } from "@playwright/test"

test.only("Static Dropdwon test1", async ({ page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/");
    
     const dropDown = await page.locator('//select [@id="country"]'); // single country call only 
    
   // await dropDown.scrolledIntoViewIfNeeded();
    
    
    // select one option using selectOption()
  
    const selectone = await dropDown.selectOption("japan");
    console.log("One option selected:", selectone);

    // validate selected option 
    //await expect(selectone).toBeVisible();
    await expect(dropDown).toHaveValue("japan");
    
    //await selectone.scrolledIntoViewifNeeded();
    const tCountry = await page.locator('//select [@id="country"]/option');
    const totalCountry = await tCountry.count(); // इसमें waite जरूरत नहीं 
    console.log("Number of element:-", totalCountry);
    
    // without extra space output 
    for (let i = 0; i < totalCountry; i++) {
        const total1 = await tCountry.nth(i).textContent();
        const clearnText = total1 ? total1.trim() : "";
        console.log(`country Name ${clearnText}`);
    }
});

test("multiple selection date",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/");

   const colorL= await page.locator("#colors");
    await colorL.scrollIntoViewIfNeeded();

    // multiple color select
    const colorCount = await page.locator('//select[@id="colors"]/option').count();
    console.log("total color NO.", colorCount);
    let color1 = ["red", 'green', 'yellow']
    
    await colorL.selectOption(color1);
    // verify 
    await expect(colorL).toHaveValues(color1);
    await page.screenshot({path:"screenshots2026/test1234.png" });

    await page.waitForTimeout(3000);


});

test("test Dunamic dorpdown",async({page}) => {

    //step0: load wikipedia
    await page.goto("https://www.wikipedia.org/");


    //step1: using locator enter serch text 
    await page.locator('//input[@id="searchInput"]').fill("cricket world cup"); 

    //step2: locate all dynamic suggetions 
    const suggetionOption = page.locator('.suggestions-dropdown');
    
    //step3: verify suggetions are displyed

    await expect(suggetionOption.first()).toBeVisible();

    // setp:4 get all available suggetion texts 
    const allResult = await suggetionOption.allTextContents();
 
    console.log('Available option : ', allResult);

    // step 5 : verify at least one suggestion is available

    await expect(allResult.length).toBeGreaterThan(0);

    // step 6: verify  navigation to cricket world cup page

    await expect

});

test("test 3 Alerts", async ({ page }) => {
    
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    await page.locator('//button[@onclick="jsAlert()"]').click();

    await dialog.accept();
});