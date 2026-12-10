import { test, expect } from "@playwright/test";
import * as jay from "xlsx";
const weblist = jay.readFile("./TestData/testfileTwo.xlsx");

const worksheet = weblist.Sheets["LoginData"];

const dataid =jay.utils.sheet_to_json(worksheet)

//let rowIndex = 0;
for (const om of dataid) {
  //rowIndex += 1;
  //const testLabel = om.Testid ?? row-${rowIndex
  test(`test read - ${om.TestID}`, async ({ page }) => {
    await page.goto("https://www.saucedemo.com/");
    await expect(page).toHaveURL(/saucedemo/);
  });
}

// for(const Data of dataid){
//     test(Tc001 username ${Data.Testid},async ({page}) =>{
//         await page.goto("https://www.saucedemo.com/");
//         await page.locator('//input[@name="user-name"]').fill(Data.username);
//         await page.locator('//input[@placeholder="Password" and @name="password"]').fill(Data.password);


//         if(Data.expect === "sucess"){

//         await expect(page).toHaveURL(/inventory/);

//         console.log("TEST SUCCEFUL", Data.expect);
//         }
//         else{

//             const Error= await page.locator("//h3[@role='alert']");
//             await expect(Error).toBeVisible();
//             console.log("TEST IS FAIL", Data.expect)
//         }

// });        
// }