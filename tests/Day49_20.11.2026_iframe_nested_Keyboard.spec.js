import { test, expect } from "@playwright/test";

test("Test 1 key word click", async ({ page})=>{

    await page.goto("https://www.facebook.com/");

//    const userinput = page.locator('[name="email"]');
//     const passwordinput = page.locator('[name="pass"]');

   const userinput = page.locator('[type="text"]');
    const passwordinput = page.locator('//input[@type="password"]');

    await userinput.fill("shrikant");

    //const modifykey = process.platform == "darwin" ? "Meta" : "Control";
     
     const modifierKey = process.platform === "darwin" ? "Meta" : "Control";

    console.log("modifier key :", modifierKey);

    await userinput.press(`${modifierKey}+A`);

    //await userinput.press(`${modifierKey}+A`);
    await userinput.press(`${modifierKey}+C`);
    await userinput.press("Tab");
    await passwordinput.press(`${modifierKey}+V`)
    

    const username = await userinput.inputValue();// locator 
    const password1 = await passwordinput.inputValue();

    console.log("modifire user name :", username);
    console.log("modifire password  :", password1)

    expect(username).toBe(username);// string validate
    expect(password1).toBe(password1);
    expect(userinput).toHaveValue("shrikant"); // locator validate 
    expect(passwordinput).toHaveValue("shrikant");
});



// import { test, expect } from "@playwright/test";

// // ======================================================
// // HANDLE KEYBOARD ACTIONS
// // ======================================================

// test("Keyboard Actions", async ({ page }) => {

//     // Open Facebook
//     await page.goto("https://www.facebook.com/");

//     // Locate email and password fields
//     const input1 = page.locator('[name="email"]');
//     const input2 = page.locator('[name="pass"]');

//     // Enter text into the email field
//     await input1.fill("asdfghjk");

//     // Detect the operating system
//     // Mac      - Meta (Command)
//     // Windows  - Control
//     // Linux    - Control

//     const modifierKey = process.platform === "darwin" ? "Meta" : "Control";

//     console.log("Modifier Key:", modifierKey);

//     // Select all text
//     await input1.press(`${modifierKey}+A`);

//     // Copy selected text
//     await input1.press(`${modifierKey}+C`);

//     // Move focus to the next input field
//     await input1.press("Tab");

//     // Paste copied text into the password field
//     await input2.press(`${modifierKey}+V`);

//     // Get values from both input fields
//     const emailText = await input1.inputValue();
//     const passText = await input2.inputValue();

//     // Print input values
//     console.log("Email:", emailText);
//     console.log("Password:", passText);

//     // Verify both input values are identical
//     expect(emailText).toBe(passText);

// });
// //Displaying 2026_11_20_P2_Keyboard.spec.js.