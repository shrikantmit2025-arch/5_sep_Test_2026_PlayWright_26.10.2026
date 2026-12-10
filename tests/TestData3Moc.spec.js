import { test, expect } from "@playwright/test";

// test("test 1 Dilog box ", async ({ page }) => {
    
//     await page.goto("https://testautomationpractice.blogspot.com/");

//     // confirmation alert
//     page.on('simple Alert', async dialog => {
 
//                dialog.message();
       
//         await dialog.accept();

//     });

//     await page.locator('//button[@id="alertBtn"]').click();
    
//      console.log("simple Alert ");
    
//     // confirmation alert
//     page.on("confirmation Alert", async myDilog => {
        
//         myDilog.message();
//         myDilog.type();
//         await myDilog.accept();

//      })

//     await page.locator('//button[@id="confirmBtn"]').click();
  
//     console.log("confirmation Alert ");

    
//     // prompt alert  (pAlert user difind )
//     page.on("prompt Alert", async pAlert=> {
        
//         pAlert.message();
//         pAlert.type();
//         await pAlert.accept();

//      })
    
//     await page.locator('//button[@id="promptBtn"]').click()
    
//     console.log("prompt Alert ");

//     expect()
   
    
// });

// const webUrl =  "https://testautomationpractice.blogspot.com/";

// test("test 1 Dialog box", async ({ page }) => {

//     await page.goto(webUrl);
//     // 1. Simple Alert  
//     // Locate script tag
//     const scriptTag = page.locator('script');

//     page.on('dialog', async dialog => {

//         console.log("Alert Message:", dialog.message());
             
//         expect(dialog.message()).toBe('I am an alert box!');

//         await dialog.accept();

//     });
      
//     await page.locator('//button[@id="alertBtn"]').click();

//     await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
 
//     // 2. Confirmation Alert
//     await page.goto(webUrl);
//     page.on('dialog', async myDialog => {

//         console.log("Confirm Message:", myDialog.message());

//         expect(myDialog.type()).toBe('confirm');

//         await myDialog.accept();

//     });

//     await page.locator('//button[@id="confirmBtn"]').click();
    
//     // 3. Prompt Alert
//     await page.goto(webUrl);
//     page.on('dialog', async pAlert => {

//         console.log("Prompt Message:", pAlert.message());
//          await pAlert.accept('Shrikant');
        
//         expect(pAlert.type()).toBe('prompt');
//     });

//     await page.locator('//button[@id="promptBtn"]').click();
// });


// const { chromium } = require('playwright');

// test("",async () => {
//   const browser = await chromium.launch();
//   const page = await browser.newPage();

//   // A single handler can route based on the dialog type
//   page.on('dialog', async dialog => {
//     console.log(`Type: ${dialog.type()}, Message: ${dialog.message()}`);

//     if (dialog.type() === 'prompt') {
//       // Prompt requires a text input to accept
//       await dialog.accept('John Doe');
//     } else if (dialog.type() === 'confirm') {
//       // Confirm can be accepted (OK) or dismissed (Cancel)
//       await dialog.accept();
//     } else {
//       // Alert simply needs to be acknowledged
//       await dialog.accept();
//     }
//   });

//   // Triggering examples (in a real page, these would be button clicks)
//   await page.evaluate(() => alert('This is an alert'));
//   await page.evaluate(() => confirm('Are you sure?'));
//   await page.evaluate(() => prompt('Enter your name:'));

//   await browser.close();
// });
// test("test screnshort", async () => {
// //   const browser = await chromium.launch();
// //   const page = await browser.newPage();
//   await page.goto('https://testautomationpractice.blogspot.com/');
//   // Type 1: Viewport Screenshot (Default)
//   await page.screenshot({ path: 'viewport.png' });
//   // Type 2: Full Page Screenshot (Captures content below the fold)
//   await page.screenshot({ path: 'fullpage.png', fullPage: true });
//   // Type 3: Element Screenshot (Captures only a specific locator)
//   const heading = page.getByRole('heading', { name: 'Playwright' });
//   await heading.screenshot({ path: 'element.png' });
//   await browser.close();
// });
// test("test screnshort", async ({ page}) => {

//     await page.goto('https://testautomationpractice.blogspot.com/');
    
//   // Type 1: Viewport Screenshot (Default)
//     await page.screenshot({ path: 'screenshorts/viewport.png' });
    
//   // Type 2: Full Page Screenshot (Captures content below the fold)
//       await page.screenshot({ path: 'screenshorts/fullpage.png', fullPage: true });
    
//   // Type 3: Element Screenshot (Captures only a specific locator)
//     const heading = page.getByRole('heading', { name: 'Automation Testing Practice' });
    
//     await heading.screenshot({ path: 'screenshorts/element.png' });
//     //await browser.close();
//   // window.close()
// });https://the-internet.herokuapp.com/iframe


//import { test, expect } from '@playwright/test';
const WEBSITE_URL = "https://the-internet.herokuapp.com/iframe";
test('Handle iFrame', async ({ page }) => {
     await page.goto('WEBSITE_URL');
    // Step 1: Open website
    await page.goto('');

    // Step 2: Identify iframe
    const frame = page.frameLocator('#mce_0_ifr');

    // Step 3: Identify element inside iframe
    const editor = frame.locator('#tinymce');

    // Step 4: Enter text
    await editor.fill('Hello Playwright');

    // Step 5: Validate entered text
    await expect(editor).toHaveText('Hello Playwright');

});

test.only('Nested iframe', async ({ page }) => {

    await page.goto('https://qaplayground.dev/apps/iframe/');

    // Identify parent and child iframe         parentFrame                            
    const childFrame = page.frameLocator('//iframe[@id="frame1"]').frameLocator('#frame2');

    // Enter username inside child iframe
    await childFrame.locator('.btn.btn-green-outline').click();

    // Validate entered value
    await expect(childFrame.locator('//p["msg"]')).toHaveText('Button Clicked');

});
