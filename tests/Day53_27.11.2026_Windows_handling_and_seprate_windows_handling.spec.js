import { test, exception } from "@palywright/test";


test("test 1 all open windows ", async ({ browser})=>{
    // open browser windows use veriable
       const contextPrante = browser.newContext();
   
    // open context tab on parant windows use veriable
    const contextchild = await contextPrante.newPage();

    // open url child tab
    
    await contextchild.goto("https://www.google.com/");

    const childpage1 = contextchild.pages();
    console.log("Total tabs : ", childpage1.length);

     await contextchild.goto("https://www.facebook.com//");

    const childpage12 = contextchild.pages();
    console.log("Total tabs1 : ", childpage12.length);

     await contextchild.goto("https://www.google.com/");

    const childpage3 = contextchild.pages();
    console.log("Total tabs : ", childpage3.length);

});