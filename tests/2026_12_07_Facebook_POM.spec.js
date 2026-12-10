import { test , expect} from "@playwright/test"
import { newUser } from "../page/facebook_new_user.js";
import { FacebookRegister}

test("facebook create account", async ({ page }) => {
    const face = new newUser(page);
    const reg = new FacebookRegister(page);

    await face.gotoFacebook();
    await face.gotoNewuser();
    await reg.register();
});