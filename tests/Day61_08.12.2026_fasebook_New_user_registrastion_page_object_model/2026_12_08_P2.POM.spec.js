
import { test, expect } from "@playwright/test";
import { SauceLoginPage } from "../pages2/LoginPage";

test("SauceDemo Login and Logout", async ({ page }) => {

    // Step 1: Create SauceLoginPage object
    const login = new SauceLoginPage(page);

    // Step 2: Navigate to SauceDemo application
    await login.goto();

    // Step 3: Enter username and password and click Login
    await login.login("standard_user", "secret_sauce");

    // Step 4: Validate Products page title
    await expect(login.pageTitle).toHaveText("Products");

    // Step 5: Logout from application
    await login.logout();

    // Step 6: Validate successful logout
    await expect(page).toHaveURL("https://www.saucedemo.com/");

});
