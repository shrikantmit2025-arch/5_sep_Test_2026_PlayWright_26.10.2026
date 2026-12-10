import { test, expect } from '@playwright/test';

test.only("test dropdwonlist", async ({ page }) => {
/*
        await page.goto("https://qa-practice.razvanvancea.ro/auth_ecommerce.html");
    // 1test using xpath using attribute id

    await page.locator('//input[@id="email"]').fill('admin@admin.com');
    await page.locator('//input[@id="password"]').fill('admin123');
    await page.locator('//button[@id="submitLoginBtn"]').click();*/
    
      // 2 test using dropdown list  three diffrent way test 
    await page.goto('https://qa-practice.razvanvancea.ro/dropdowns.html');

    const dropDownList = page.locator('//select[@id="dropdown-menu"]');
  await expect(dropDownList).toBeVisible('Afghanistan'); // 1. assert it's visible
 
  await dropDownList.selectOption('Afganistan');         // 2. select the option
  await expect(dropDownList).toHaveValue('Afganistan');  // 3. verify selection (optional
  await page.waitForTimeout(5000);

  console.log("Select second Country value Oman ");  //dropDownList = page
  await dropDownList.selectOption({ label: "Oman" });
  await expect(dropDownList).toHaveValue('Oman');
  await page.waitForTimeout(5000);

  console.log("Select thirde country value by index number");
  /*Two things are wrong:
await expect(dropDownList).selectOpetion({ index: 10 });
  invalid chain, and it won’t work in Playwright. Three separate problems:
1.selectOption(), and it belongs to the locator, not the expect

2.toBeVisible() takes no value argument. It only checks that the element is visible. 
  'Afghanistan' is ignored or causes an error.
3.expect(...).toBeVisible() returns a Promise<void>, not a locator. 
   You can’t chain .selectOption() onto it. Assertions end the chain.

selectOption doesn’t belong to expect. 
expect(dropDownList) returns an assertion object that only has matchers like 
toBeVisible(),
toHaveValue(), 
toHaveText(). 
Actions like selectOption live on the locator itself.
Type: selectOpetion should be selectOption.*/
  await dropDownList.selectOption({ index: 10 });
  await expect(dropDownList).toHaveValue('Armenia');
    await page.waitForTimeout(5000);
}); 




test("Test dropdown list1", async ({ page }) => {

    await page.goto('https://qa-practice.razvanvancea.ro/dropdowns.html');

    const dropDownList = page.locator('//select[@id="dropdown-menu"]');

    // Verify dropdown is visible
    await expect(dropDownList).toBeVisible();

    // Method 1: Select by label
    console.log("Select Oman by label");

    await dropDownList.selectOption({ label: 'Oman' });

    await page.waitForTimeout(2000);

    // Method 2: Select by index
    console.log("Select country by index");

    await dropDownList.selectOption({ index: 10 });

    await page.waitForTimeout(2000);

    // Method 3: Select by value
    console.log("Select country by value");

    await dropDownList.selectOption({ value: 'Afghanistan' });

});