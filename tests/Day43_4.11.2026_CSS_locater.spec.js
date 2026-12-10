import { test, expect } from '@playwright/test';

test("test1 CSS selector use #Attribute_value", async ({ page }) => { 

    //1. ID selector Syntax-> "#attribute_value" id unique 
    // css attribute 
    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html');
    await page.locator('#email').fill('admin@admin.com');
    await page.locator("#password").fill("admin123");
    await page.locator("#submitLoginBtn").click();

});

test('test 2 CSS selector use tag_name#value', async ({ page }) => {
    
    // 2.Tag Name with ID selector Syntax -> "tag_name#attribute_value"
    
    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html');
    await page.locator("input#email").fill("admin@admin.com");
    await page.locator("input#password").fill("admin123");

    await page.locator("button#submitLoginBtn").click();

});

test("Test 3 CSS selector using .class and also use tag name and attribute value ", async ({ page }) => {
    
    //3. class selector user to syntax -> .class_value

   // html tag:- <input class="btn but-primary"></input> 
   // अगर class value मे space है तो उसे remove करके dot use करते है 
   // check करे web page पर जाके inspect करे उसे ctrl + f करके value हम check कर सकते है  

    await page.goto("https://qa-practice.razvanvancea.ro/auth_ecommerce.html");
    /*  The .class selector matches more than one element (so Playwright throws a strict mode violation).

     you have several options.

1. Combine it with other attributes or the tag
example:  page.locator('button.btn-primary');
          page.locator('button.btn-primary[type="submit"]');*/
    await page.locator('input.form-control[id=email]').fill('admin@admin.com');
    await page.locator('input.form-control[id=password]').fill('admin123');
    // result not match one o one so we use tag name match reduse but not one o one 
    // then use with other attributes inside [attribute_Name=value] square bracket 
  
    await page.locator('.btn.btn-primary[id=submitLoginBtn]').click();
    // css .class selector with we use attribute value only inside square bracket this call combination attribute salaector
    
});

test.only('Test4 Attribute selector', async ({ page }) => {
    // 4. attribute selector we can use any unique attribute with vaue inside square bracket   
    // syntax :- [attribute_name = "value"] attribute कोई भी होसकता है 
    // id , name ,type ,placeholder , value , data-testid , data-test, test-data.
    
    await page.goto("https://qa-practice.razvanvancea.ro/auth_ecommerce.html");

    await page.locator('[type="email"]').fill("admin@admin.com");
    await page.locator('[type="password"]').fill('admin123');
    await page.locator('[test-data="submitBtn"]').click();
});


test.only('test 5 Tag name with attribute selector',async({ page})=>{

    await page.goto('https://qa-practice.razvanvancea.ro/auth_ecommerce.html');


    await page.locator('input[name="emailAddress"]').fill('admin@admin.com');
    await page.locator('input[name="password"]').fill('admin123');

    await page.locator('#submitLoginBtn').click();

});