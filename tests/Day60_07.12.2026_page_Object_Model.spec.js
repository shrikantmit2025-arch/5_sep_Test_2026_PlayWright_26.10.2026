import { test, expect } from "@playwright/test";

import { pimPage } from "../JavaScript_File/Day60_12.2026_orangehrmlive_Page_object_Model/PIM_page";
import { OrangHrmLoginPage } from "../JavaScript_File/Day60_12.2026_orangehrmlive_Page_object_Model/OrangeHrm_login_page";
import { Home_DashboardPage } from "../JavaScript_File/Day60_12.2026_orangehrmlive_Page_object_Model/Home_dashboard_page";
import { adminPage } from "../JavaScript_File/Day60_12.2026_orangehrmlive_Page_object_Model/admin_page";
test("Test 1 page Object Model", async ({ page }) => {
    
    const loginPage = new OrangHrmLoginPage(page);
    const homeDashBordPage = new Home_DashboardPage(page);
    const adminPage1 = new adminPage(page);
    const pimPage1 = new pimPage(page);

    await loginPage.loginUrl(); // login page load
    await loginPage.loginMethod('Admin', 'admin123');
    
   
    await homeDashBordPage.gotoAdminPage();
    await adminPage1.verifyAdmin();

    await homeDashBordPage.gotoPIMPage();
    await pimPage1.verifyPimHeader();
    
});
