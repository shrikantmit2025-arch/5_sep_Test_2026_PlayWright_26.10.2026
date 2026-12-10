import { test, expect } from '@playwright/test';
import { start } from 'node:repl';

test.only("Test1 static table ", async ({ page }) => {
    
    await page.goto("https://testautomationpractice.blogspot.com/");
    await page.locator('//h2[contains(text(),"Static Web Table")]').scrollIntoViewIfNeeded();

    const tableRow = page.locator('//table[@name="BookTable"]//tr');
   // const tableRowClean = tableRow.textContent()?.trim();

    const rowCount = await tableRow.count();
    // table tow count 
    console.log("Static table", rowCount);

    await expect(rowCount).toBe(7);
    
    const tableColumen = page.locator('//table[@name="BookTable"]//tr//th');
   // const tableColumenclean = tableColumen?.trim();
    
    const tableCount = await tableColumen.count();

    await expect(tableCount).toBe(4);

    console.log("table columen", tableCount);
    
    // print the row

    // for (let i = 0; i < rowCount; i++) { 

    // const rowprint = await tableRow.nth(i).textContent();
    //    const cleanRowData = rowprint ? rowprint.replace( /\s +/g," |     ").trim() : "";
    //     console.log(cleanRowData);
    // }
     let i = 0;
    for (let j = 2; j <= rowCount; j++) { // row data strit at 2 not 1 तो j=2 होगा and data के लिये tag है td नाकी th 
        const authorBook = page.locator(`//table[@name="BookTable"]//tbody//tr[${j}]//td[2]`);
        
        const autorBook1 = await authorBook.textContent();

        if (autorBook1?.trim() === "Amit") { 
            const bookName =  page.locator(`//table[@name="BookTable"]//tbody//tr[${j}]//td[1]`);
            const bookName1 = await bookName.textContent();
            console.log(++i, autorBook1 + ":" + bookName1);
            continue;
        }
     }
});

test("Test2 Dynamic table", async ({ page }) => { 
    await page.goto("https://testautomationpractice.blogspot.com/");
    page.locator('//div[@id="HTML12"]//h2').scrollIntoViewIfNeeded();

    //table columen
    const tableColumen = page.locator('//table[@id="taskTable"]//thead//th');
    const tablecount = tableColumen.count();
    console.log("Table columen count", tablecount);

    //table row 
    const tableRow = page.locator('//table[@id="taskTable"]//thead//tr');
    const tableCount = tableRow.count();
    console.log("Table Row count ", tableCount);

    for (let i = 0; i <= tableColumen;i++) {

       // const 

     }


});