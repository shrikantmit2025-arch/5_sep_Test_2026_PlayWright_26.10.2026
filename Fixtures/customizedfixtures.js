import { test as base, expect } from "@playwright/test";

const test = base.extend({ 
   // create object 
    // base is not a special key word user diffind 
    // customized test object 
    //attribute key fixtcher name MyPage , use predifind key word 
    mayPage: async({ page }, use ) => {

        await page.goto("https://www.facebook.com/");
        console.log("hi");
        console.log("helo")

        await use(page); // imp line parameter, value pass page related 
     }
});

export { test, expect };