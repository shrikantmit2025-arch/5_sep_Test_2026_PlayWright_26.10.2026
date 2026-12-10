import { test, expect } from '@playwright/test';
/*
Priority order (a common interview answer):
1.Built-in locators (getByRole, getByLabel, getByTestId)
2.CSS selectors
3.XPath, only when you need parent traversal or complex text-based matchin

“Roal” is a type for role. In getByRole(), it refers to the ARIA role of an element, 
meaning होता है की form पर  कोनस UI element दिखाता है उसे Role कहते है| 
what kind of UI element it is from the point of 
view of accessibility 
(assistive technologies like screen readers) and the browser.

Every element on a page has a role, either implicit (from its HTML tag) or explicit
 (from a role="..." attribute):

HTML element	        Implicit role
<button>	             button
<a href>	             link
<input type="checkbox">	 checkbox
<input type="text">	     textbox
<h1>...<h6>	             heading
<select>	             combobox
<ul> / <li>	             list / listitem
<table>              	 table

Usage in Playwright:

javascript
// Find a button by its role and visible name
await page.getByRole('button', { name: 'Login' }).click();

// Find a link
await page.getByRole('link', { name: 'Forgot password?' }).click();

// Find a checkbox and check it
await page.getByRole('checkbox', { name: 'Remember me' }).check();

// Find a heading
await expect(page.getByRole('heading', { name: 'Dashboard' })).toBeVisible();

The name option matches the element’s accessible name (usually its visible text, label, or aria-label).

Why Playwright recommends it:

It locates elements the way a real user perceives them (a “button”, a “link”), 
not by fragile CSS/XPath tied to DOM structure.
It’s more stable when the UI’s HTML or class names change.
It encourages accessible web design.

Handy options:

{ name: 'Submit', exact: true } for an exact text match
{ checked: true }, { disabled: true }, { level: 2 } (for headings) to filter further

Interview tip: If asked why getByRole is preferred, say that it is resilient, readable, and accessibility-driven, 
and that Playwright’s locator priority puts it at the top, ahead of getByText, getByLabel, and CSS/XPath.

In { name: 'Login' }, name: 'Login' is a key-value pair in a JavaScript object:

Key (property): name
Value: the string you want to match, here 'Login'
javascript
page.getByRole('button', { name: 'Login' })
//                         ^key   ^value

So the pair is “the accessible name of this element should be Login”.

If the value is an empty string (name: ""):

Playwright matches the accessible name as a substring, and every text contains an 
empty string. So name: '' will, as far as I know,
 match any button regardless of its name, much like leaving name out.
With exact: true, { name: '', exact: true } matches only elements 
whose accessible name is genuinely empty, such as an icon-only button with no label 
or aria-label.
javascript
// Matches buttons whose accessible name is empty (e.g. icon-only buttons)
await page.getByRole('button', { name: '', exact: true }).click();

In practice, you rarely need an empty name. If an element has no accessible name,
 it’s usually better to ask developers to add an aria-label, or use getByTestId().
*/

test('Test 1 built in locator getByRole()',async({ page})=>{ 

    // best for this role 1. Button 2. links 3. Headings 4. checkBoxes 
    // 5. Radio Buttons 6. Dropdowns
    // form पर दिखने वाले element 
    // Flow diagram:-  await - > page -> getByRole()
    // playwright हमे built in function provide करता है तो हमे css and Xpath par Depend रहना नहीं होगा  
    
    // syntax :- getByRoll("role",{name:"any Attribute value"});
    //                     <input attribute="value">Lable </>
    
    await page.goto('https://testpages.eviltester.com/pages/forms/basic-inputs/');

    //1.  Button syntax : - getByRole("button", {name:"value"});

    await page.getByRole("button", { name: "button-input" }).click();    
    await page.getByRole("checkbox", { name: "checkbox-input" }).click();    
    await page.getByRole("radio", { name: "radio-input-1" }).click();    
    await page.getByRole("button", { name: "submit" }).click();    
    const output1 = await page.getByRole("button", { name: "send-inputs" }).click();
    
    //await expect(output1).toBeVisible();
});


test("test built-in locator getByRole()", async ({ page }) => {

    await page.goto(" https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    await page.getByRole("textbox", { name: "Username" }).fill("Admin");
    await page.getByRole("textbox", { name: "Password" }).fill("admin123");
    await page.getByRole("button", { name: "Login" }).click();
    
    //await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();
   // const test1 = page.getByRole("heading", { name: "Dashboard" });
    //await expect(test1).toBeVisible();

    await expect(page.getByRole("heading", { name: "Dashboard" })).toBeVisible();

     await page.getByRole("link", { name: "PIM" }).click();
    
    await expect(page.getByRole("heading", {name:"PIM"})).toBeVisible();
    //await page.waitForTimeout(3000);
});


test("test2 built-in locator getByRole()-checkbox", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/checkboxes");

    //1st checkbox is check
    //Error name not present: await page.getByRole("checkbox", { name: "checkbox1" }).check();
    
    await page.getByRole("checkbox").first().check();
    
    //validate checkbox 
   /// await expect(page.getByRole("checkbox", { name: "checkbox 1" })).isCheck();
    await expect(page.getByRole("checkbox").first()).toBeChecked();
    //2nd checkbox is uncheck
   // errorin code:   await page.getByRole("checkbox", {name : "checkbox 2"}).uncheck();
    
    await page.getByRole("checkbox").last().uncheck();
    
    
    // validate 2nd chekcbox uncheck
   // await expect(page.getByRole("checkbox", { name: "checkbox 2" })).isCheck();
   // await expect(page.getByRole("checkbox").last()).not.toBeChecked();
    await expect(await page.getByRole("checkbox").last()).not.toBeChecked();

    await page.waitForTimeout(3000);
});


test("test3 built-in locator getByRole()-radio button", async ({ page }) => { 

    await page.goto('https://demo.automationtesting.in/Register.html');

   //  Male radio button check 
     await page.getByRole("radio").first().check();

   //error code do not use this way: await expect(page.getByRole("radio").first()).isChecked();
    await expect(page.getByRole('radio').first()).toBeChecked();


});


test("test4 built-in locator getByRole()-exact match", async ({ page }) => { 

    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });

   //  Male radio button check 
    await page.getByRole("textbox", { name: "Username" }).fill("Admin");
    await page.getByRole("textbox", { name: "Password" }).fill("admin123");

    // await expect(page.getByRole("button", {
    //     name: "Login", exact: true
    // })).click();

    await expect(page.getByRole("button", { name: "Login", expect: true })).toBeVisible({timeout:3000});

    await expect(page.getByRole("heading", {name:"Recruitment", expect: true}))


});


test("test5 built-in locator getByLable()",async({ page})=>{

    await page.goto("https://the-internet.herokuapp.com/login");

    //fill user using lable name 
    await page.getByLabel("Username").fill("tomsmith");
    // fill password using textbox lable name 
    await page.getByLabel("Passwor").fill("SuperSecretPassword!");

    //await page.locator('//button[@class="radius"]').click();
    await page.getByRole("button", { name: "Login" }).click();
    
    //validate after login done using lable toContainText() 
    await expect(page.locator("#flash")).toContainText("You logged into a secure area!");

    // we dont have lable so we use getByRole() for logout 
    await page.getByRole("link", { name: "Logout" }).click();
    
    // after logout validate used aria-label and toContainText()
    await expect(page.getByLabel("Messages")).toContainText("You logged out of the secure area!");

});



test("test 6 built-in locator ", async ({ page }) => {
    await page.goto("https://www.facebook.com/");
    
    //locate the text in using getByText() and exact match 
    const text1 = await page.getByText("Log in to Facebook", { exact: true });

    /*
  Not quite. toBeVisible() doesn’t accept the text you expect to see. 
  Its only argument is an optional options object (like { timeout: 10000 }), 
  so passing a string there is wrong.

The right matcher depends on what you want to check.

1. Check that the element is visible:

js
await expect(text1).toBeVisible();

2. Check that the element has the text “Log in to Facebook”:

js
await expect(text1).toHaveText("Log in to Facebook");

toHaveText matches the full text (ignoring extra whitespace). Use toContainText("Log in to Facebook") if you only need part of the text to match.

3. Both together:

js
await expect(text1).toBeVisible();
await expect(text1).toHaveText("Log in to Facebook");

4. Or find the element by its text in the first place:

js
const text1 = page.getByText("Log in to Facebook");
await expect(text1).toBeVisible();

If this locator finds the element, the text is already confirmed, so toBeVisible()
 alone is enough.

Use toBeVisible() to check that something is shown, and toHaveText()
 or toContainText() to check what it says.
*/
    
    await expect(text1).toBeVisible();
    await expect(text1).toHaveText("Log in to Facebook");
    
    // click the forget passwrod when the exact match text

    await page.getByText("Forgotten password?", { exact: true }).click();

});

test("test 7 built-in locator getByPlaceholder() ", async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // enter user name using getByplaceholder()
    await page.getByPlaceholder("Username").fill("Admin");
    // enter password using getByplaceholder()
    await page.getByPlaceholder("Password").fill("admin123");

    //click button using 
    await page.getByRole("button", { name: "Login" }).click();
    
    // validate dashboard
    //await expect(page.getByRole("仪表盘")).toBeVisible();
    
    await expect(page.getByRole("heading", {name:"Dashboard"})).toBeVisible();

});

test("test 8 built-in locator getByAltText()", async ({ page }) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // locate the logo using getByAltText() locator

    const logo1 = page.getByAltText("company-branding");
    // validate the logo
    await expect(logo1).toBeVisible();
});

test("test 9 built-in locator getByTestId() ", async ({ page }) => {

    await page.goto("https://testsheepnz.github.io/BasicCalculator.html");
    await page.getByTestId("number1Field").fill("102");
    await page.getByTestId("number2Field").fill("98");
    await page.getByTestId("calculateButton").click();

    // validate

    const result1 = page.getByTestId("numberAnswerField")
    await expect(result1).toHaveValue("200");
});


test("test 10 built-in locator getByTitle() ", async ({ page }) => {

    await page.setContent('<button title="close window">X</button>');
    // locater bulton using title attrinbutea
    await page.getByTitle("close window").click();

    // verify button is available
    await expect(page.getByTitle("close window")).toBeVisible();
    await page.waitForTimeout(5000);

});
test.only("test 10 built-in locator ", async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');

    
    const list1 = await page.getByText("Country:");
    await list1.scrollIntoViewIfNeeded();

     console.log("select option we select by attribute value ");
    await list1.selectOption("india"); // selectOption arribute value to compare karta

    //validation 
    await expect(list1).toBeVisible();

    await expect(list1).toHaveValue("india")

    console.log("selectOpetion() we use option tag having lable");

    await list1.selectOption({label: "United Kingdom"});
    await expect(list1).toBeVisible("United Kingdom");
    await expect(list1).toHaveValue("uk"); // use attribute value वपरली जाते

    console.log("selectOpetion() we use option using index number");

    await list1.selectOption({ index: 0 });
    await expect(list1).toBeVisible("United States");
    await expect(list1).toHaveValue("usa");
   
});

/*test.only("test 10 built-in locator ", async ({ page }) => {


});*/