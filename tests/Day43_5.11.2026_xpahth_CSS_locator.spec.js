import { test, expect } from '@playwright/test';

test("Test one element in diffrent way all xpath", async ({ page }) => {
    
    await page.goto("https://testpages.eviltester.com/pages/basics/key-click/");
    
    //1.xpath use find and identify web element in HTML Dom structure
    // less dependent on page structur 
    //1.1 xpath by attribute            syntax :- '//tag_name[@attribute_name="value"]'
    await page.locator('//button[@id="button"]');
    //1.2 xpath by Text or lable        syntax : -'//tag_name[text()="Lable_text"]'
    await page.locator('//button[text()="click me"]');
    //1.3 xpath by contains text        syntax :- '//tab_name[contains(text(),"Lable_text")]'
    await page.locator('//button[contains(text(),"click")]'); //partial match support
    //1.4 xpath by contains Attribute   syntax :'//tag_name[contains(@attribute, "value")]'
    await page.locator('//button[contains(@id,"button")]');

    await page.goto('https://testpages.eviltester.com/pages/css/styled-controls/');

    //1.5 xpath by Index                syntax : -'(Anay// Xpath)[index_number_start with 1]'
    await page.locator('//input[contains(@id,"button")])[13]'); 

    });


test("Test2 one element using diffrent all Css Selectors",async({page})=>{
//2  a CSS selector is a pattern used करते है to identify
// और and locate HTML elements on a web page element को styles देने के लिये
    // CSS selectors to locate web elements HTML Dom. 
    // fastest and most commonly used selector when available 
    
    await page.goto("https://testpages.eviltester.com/pages/css/styled-controls/");
     //2.1 CSS ID selector                  syntax :- "#idValue"   
    await page.locator("#paraclickbutton"); 
    
    //2.2 CSS Tag Name with ID              syntax :- 'tag_Name#idValue'
    await page.locator("input#inputclickbutton"); 
    //2.3 css .class selector               syntax :- ".class_attribute_value"
    await page.locator(".styled-click-button"); 
    //2.4 CSS tag_Name with .class selector syntax :- "tag_name.class_attribute_value"
    await page.locator("input.styled-click-button"); 
    //2.5 CSS Attribute selector            syntax :- '[attribute_name="attribute_value"]'
    //id, name , type , placeholder , value , data-text, data-testid
     await page.locator('[id="inputclickbutton"]'); 
    //2.6 CSS tag name with Attribute selector syntax :-'tag_name[attribute_name="attribute_Value"]'
    await page.locator('input[id="inputclickbutton"]');

});

test("Test 3 one element using diffrent all Css Selectors", async ({ page }) => { 



});