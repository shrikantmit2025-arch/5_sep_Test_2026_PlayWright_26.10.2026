import { test, expect } from "@playwright/test";
import { SauceLoginPageLocator } from "../SaucedemoPage/sauceLoginPage"; 
//import { SauceLoginPageLocator } from "../JavaScript_File/Day60_12.2026_orangehrmlive_Page_object_Model/SaucedemoPage/sauceLoginPage";

test("test 1 saucedemo web site test", async ({ page }) => {

    const login = new SauceLoginPageLocator(page);

    await login.gotourl(); // no need add url
    await login.gotologin('standard_user', 'secret_sauce');
    
    //validation
    await login.verifyInventoryPage();
    await login.sauceLogOut();

});