// import { test, expect } from "@playwright/test";

// // test("Hard Assertion", async ({ page }) => {

// //     let total = 10 + 20;
// //     await expect.soft(total).toBe(30);

// //     total = 10 + 10;

// //     await expect.soft(total).toBe(20);

// //     console.log("test successfully ");
// // });

// test("Text ,value and attribute validation", async ({ page }) => {

// await page.goto("https://www.facebook.com/");

// const headLineTest = page.locator('//span[contains(text(),"Log in to Facebook")]');
//         // verifing full text match
// await expect(headLineTest).toHaveText(/Log in to Facebook/);  // full text match
        
//     await expect(headLineTest).toContainText(/Log in to Facebook/);
    
//     const value = page.locator('//input[@name="email"]');
//     const value1 = value.fill("shrikant@gmail.com");
//     // verifing input text box inserted value
//     await expect(value).toHaveValue('shrikant@gmail.com');   // inputs
//     // verifing attribute value
//     await expect(value).toHaveAttribute('name', 'email');

//     const inputValue = await value.inputValue(); // reading values directly
//     console.log("input value: ", inputValue);
    
//     const attributValue = await value.getAttribute('name');
//     console.log("Attribute value :", attributValue)

// // const it = await value.innerText();
// // const tc = await value.textContent();
// //
    
// //     console.log("it: ",it );
// //     console.log("tc", tc);
// //     console.log("iv",iv);
// //      console.log("ga",ga);

// // //     Example(headLineTest);

// console.log("test successfully ");
// });


// /*

// js
// test('text, value, attribute', async ({ page }) => {
// await page.goto('https://testautomationpractice.blogspot.com/');

// const name = page.locator('#name');
// await expect(name).toHaveAttribute('placeholder', 'Enter Name');   // attribute
// await expect(name).toBeVisible();
// await expect(name).toBeEnabled();

// await name.fill('Ravi');
// await expect(name).toHaveValue('Ravi');                            // value

// await expect(page.locator('h1')).toHaveText('Automation Testing Practice');  // text
// });*/

// import {test , expect } from "@playwright/test";

// test("Test1 Simple Dropdown or static drop down", async({page})=>{

// await page.goto("https://qa-practice.razvanvancea.ro/dropdowns.html");

// const dopdownLocator =  page.locator('//select[@id="dropdown-menu"]');
//     const selectItem = await dopdownLocator.click();
    
//     // select value print dorpdown
//  const vlaue = await dopdownLocator.selectOption('Albania');
//     console.log(vlaue);
//     expect(page.locator('option:checked')).toHaveText('Albania');
    
// const totalCount = await page.locator('//option').count();
//     console.log("count dropdown item Menu", totalCount);

//     expect(totalCount).toBe(247);
// });

// import {test , expect } from "@playwright/test";

// test("Test2 Multiple Select Dropdown List", async({page})=>{

// await page.goto("https://testautomationpractice.blogspot.com/");

// const multiplMenu =  page.locator('//select[@id="colors"]');
   
//  const multiColor = await multiplMenu.selectOption(["Red","Green","Blue"]);
//     console.log(multiColor);
//     expect(multiColor).toHaveLength(3);
//    expect(multiColor).toEqual(expect.arrayContaining(["red", "green", "blue"]));
    

// });

// test("Test 3 Dinamic Dropdown list", async ({ page})=>{

//     await page.goto('//input[@id="srcDest"]');

//     const

// })


// import {test , expect } from "@playwright/test";
// const keywords = ["Playwright", "Selenium", "Cypress"];

// for (const word of keywords) {
//   test(`Search for ${word}`, async ({ page }) => {
//     await page.goto("https://www.google.com");
//     await page.locator('textarea[name="q"]').fill(word);
//       await page.keyboard.press("Enter");
//       console.log(word);
//     await expect(page).toHaveTitle(new RegExp(word, "i"));
//   });
// }

//import { test, expect } from "@playwright/test";

// test("test2 multiple selection", async ({ page }) => {
    
//     await page.goto("https://en.wikipedia.org/wiki/Main_Page");
//     const serchtext = page.locator('//input[@placeholder="Search Wikipedia" and @accesskey="f"]');

//     const item = await serchtext.fill('cricket work cup');

//     const allItem =  page.locator('//ul[@role="listbox"]').allTextContents();

//     for (const value of allItem) {
//         console.log(value);
//     }
   
// })

import {test, expect } from "@playwright/test";

test("Wikipedia search suggestions", async ({ page }) => {
  await page.goto("https://en.wikipedia.org/wiki/Main_Page");

  const searchBox = page.locator('input[name="search"]').first();

  // use pressSequentially so the suggestion API is triggered like real typing
  await searchBox.click();
  await searchBox.pressSequentially("cricket world cup", { delay: 100 });

  // wait for suggestions to appear
  const suggestions = page.locator(".cdx-menu-item__text");
  await expect(suggestions.first()).toBeVisible();

  // count
  const count = await suggestions.count();
  console.log("Total suggestions:", count);
  expect(count).toBeGreaterThan(0);

  // print all
  const allItems = await suggestions.allTextContents();
  for (const value of allItems) {
    console.log(value);
  }
});