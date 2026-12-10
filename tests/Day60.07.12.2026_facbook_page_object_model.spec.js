import { test , expect} from "@playwright/test"
import { newUser } from "../JavaScript_File/Day60_12.2026_orangehrmlive_Page_object_Model/facebook_new_user";
import { FacebookNewRegister } from "../JavaScript_File/Day60_12.2026_orangehrmlive_Page_object_Model/newuserRegisteration";

test("facebook create account", async ({ page }) => {
    const fasebookMpage= new newUser(page);
    const fasebookRegister1 = new FacebookNewRegister(page);

    await fasebookMpage.gotoFacebookUrl();
    await fasebookMpage.gotoNewuserRegister()
    await fasebookRegister1.newRegister();
});