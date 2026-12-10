
import { test, expect } from "@playwright/test";
test.only("test 1 Alerts", async ({ page }) => {
    
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    await page.locator('//button[@onclick="jsAlert()"]').click();

    await page.on("dialog ", async(dialog1)=>{

        await dialog1.accept();
    });
    //await dialog.accept();

   

   
});


test("test 2 conformation Alerts", async ({ page }) => {
    
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts");
    //xpath: await page.locator('//button[@onclick="jsConfirm()"]').click();
    // Built-in locator getByRole("role",{name:"visible text"})
    await page.getByRole("button",{name:"Click for JS Confirm"}).click(); 

    await page.on("dialog ", async (dialog1) => {
        
        console.log("dialog type", dialog1.type());
        const msg = dialog1.message("IMOC  Test data  ");
        await dialog1.dismiss();

        //await dialog1.accept();
    });
    //await dialog.accept();

    const conformationAleart = page.locator('//button[@onclick="jsConfirm()"]');

    await expect(conformationAleart).toHaveText("You clicked: Ok");   

    
});

test.only("Test3 data enter dialog box", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts"); 

    await page.locator('//button[contains(.,"Click for JS Alert")] ').click();

    page.on("Aleart Data fill box", async (Daleart) => {
        
        console.log("Dialog type", Daleart.type());
        const msg = Daleart.message();

        //massage box visible text validate
        expect(msg).toBe("I am a JS prompt");

        await Daleart.accept("IMOC  Test data ");
    })

    await expect(page.locator('#result')).toHaveText("You entered: IMOC  Test data");

});

test.only("Test4 data enter dialog box", async ({ page }) => {
    await page.goto("https://the-internet.herokuapp.com/javascript_alerts"); 

    await page.locator('//button[contains(.,"Click for JS Alert")] ').click();

    page.on("Aleart Data fill box", async (Daleart) => {
        
        console.log("Dialog type", Daleart.type());
        const msg = Daleart.message();

        //massage box visible text validate
        expect(msg).toBe("I am a JS prompt");

        await Daleart.accept("IMOC  Test data ");
    })

    await expect(page.locator('#result')).toHaveText("You entered: IMOC  Test data");

});


test("Test 4 Authontication PopUp",async({page})=>{
    // expath or Builtin locator not find Brower HTML popup
    //  we use user name and password inside website linke 
    // user:password@Authontication_popup_weblink
    await page.goto("admin:admin@https://the-internet.herokuapp.com/basic_auth");

    page.on("Basic Autontication", async (dilocAuthontication) => {
         
        console.log("dailog type", dilocAuthontication.type());
        const msgAu = dilocAuthontication.message();

        expect(msgAu).toBe("Signe in");
        // await dilocAuthontication.accept()
    });

    await expect(page.getByText("heading", { name: "Basic Auth" })).toContainText("Basic Auth");
    console.log("test complete ");
});

//test("test 5 parmission PopUp", async ({ page:context }) => {
test("test 5 permission PopUp", async({page,context})=>{
    
    //await context.grantpermission{ [] };

    await context.grantPermissions([]);

    await page.goto("https://www.hdfc.bank.in/");
});


test("Test 6 handle check Box", async ({ page }) => {
    
    await page.goto("https://demo.automationtesting.in/Register.html");

    const maleRadiobox = page.getByRole("radio", { name: "Male" });
    await expect(maleRadiobox).toBeEnabled();

    const femaleRadiobox = page.getByRole("radio", { name: "Female" });
    //validate radiobutton not check()
    await expect(femaleRadiobox).not.toBeEnabled();

    const HobbiesCheckBox = page.getByRole("checkbox", { name: " Cricket " });
    await mondayCheckBox.check();

    const HobbiesCheckBox1 = page.getByRole("checkbox", {name : "Hockey"});
    await expect(HobbiesCheckBox1).toBeChecked();

    await expect(page.getByRole("checkbox", { name: "Movies" })).not.toBeChecked();
   await page.

});