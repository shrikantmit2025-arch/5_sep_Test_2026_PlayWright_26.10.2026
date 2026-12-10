import { test, expect } from "@playwright/test";

test("Test iframe", async ({ page }) => {
    await page.goto("https://demo.automationtesting.in/Frames.html");

   const iframeSingle =   page.frameLocator('//iframe[@id="singleframe"]');
    

    await expect(iframeSingle.locator('h5')).toHaveText("iFrame Demo");
    await expect(iframeSingle.getByText("iFrame Demo")).toBeVisible();

          //console.log("frame Name", iframeSingle.name()); // we need name attribute to print 
       // console.log("frame url:", iframeSingle.url());

        console.log("_".repeat());
      
    await page.locator('//a[contains(text(),"Iframe with in an Iframe")]').click();

    const iframeOutside = page.getByRole("heading",{ name: "Nested iFrames" });
    console.log("Nested iFrames",iframeOutside);
    //await expect(iframeOutside).toBeVisible();
    //await expect(iframeOutside).toHaveValue("Nested iFrames");

    const iframeInside = iframeOutside.frameLocator('//div ["#container"]//h5[contains(text(),"iFrame Demo")]');
    //await expect(iframeInside).toBeVisible();
/*
    for (const frame1 of iframeInside) {
        console.log("iframe name", iframeInside.name());
        console.log("iframe url",iframeInside.url())
    }*/

});

test.only("Test 2 iframe",async({page })=>{
    await page.goto("https://www.w3schools.com/js/default.asp");

    await page.getByRole("button", { name: "Click me to display Date and Time" }).click();

    const showTime = page.frameLocator('//p[contains(text(),"Thu Nov ")]');

    await expect(showTime).toHaveText('Thu Nov');

    //const time1 = showTime.textContent();
    console.log("output ",showTime);
    

});