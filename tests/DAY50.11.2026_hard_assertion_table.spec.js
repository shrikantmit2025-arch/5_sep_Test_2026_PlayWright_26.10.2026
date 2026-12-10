import { test, expect } from "@playwright/test"


test("Hart Assetion", async ({ page }) => {

    await page.goto("https://the-internet.herokuapp.com/add_remove_elements/");

    const addElement = page.locator('//button[text()="Add Element"]');
    //validate button using xpath 
    await expect(addElement).toBeVisible();
    await expect(addElement).toHaveCount(1);
    await expect(addElement).toHaveText("Add Element");
   
    //await addElement.click();
    //await expect(buttonAddElement).toHaveCount(0); // fail test case if check 
    //find xpath using //tagname[@attribute="value"]
    let buttonAddElement = page.locator('//button[@class="added-manually"]');

    // validate to check before click delete buton not appear 
    await expect(buttonAddElement).toHaveCount(0);
    
    // find xpath using CSS [attribute="value"]

    const addDeletButton = page.locator('[onclick="addElement()"]');
    await addDeletButton.click(); // 1st Delete button add 
    await addDeletButton.click(); // 2nd delete button add 
    await addDeletButton.click(); // 3rd delete button add


    //const buttonDelete = page.locator('[onclick="deleteElement()"]');// xapth
    const buttonDelete = page.locator('.added-manually');// xpath using CSS 
    let deleteButtonCount = await buttonDelete.count();

    console.log("Number of Delete buttonadd ", deleteButtonCount);

    expect(buttonDelete).toHaveCount(3); // toHaveCount work on locator count only

    //await expect(buttonDelete).toHaveText("Delete");
     // delete last button
    const newcount = await buttonDelete.last().click();

    await expect(buttonDelete.last()).toHaveText("Delete");
     deleteButtonCount = await buttonDelete.count();
    console.log("last button Delete ", deleteButtonCount);

}); 

test.only("test table row and columns ", async ({ page }) => {
    // xpath using "#id_value"
    await page.goto("https://the-internet.herokuapp.com/tables");

    // table find using locator
    const tabel = page.locator("#table1");

    // table row list locate usieng xpath using locator 
    //const tableRow = page.locator('//table[@id="table1"]/tbody/tr');
    const tablerow = page.locator('#table1 tbody tr');
    // table row count 
    const rowCount = await tablerow.count(); // यहा await use कारण जरुती है नहींतो Error आयेगा 
    // print row count 
    console.log("Table row count :- ", rowCount);
    //validate table row count 
    await expect(tablerow).toHaveCount(4);

    //count table head row 

    const tableHead = page.locator('#table1 thead tr');

    const tableColumeCount = await tableHead.count();

    console.log("Table Head row:-", tableColumeCount);

    await expect(tableHead).toHaveCount(1);

    // table columele

    const tableColumn1 = page.locator("#table1 thead");

    const tablecolumnCount1 = await tableColumn1.count();
    console.log("Table column count : -", tablecolumnCount1);
    

    // validate fist row data cell 

    const fistRow = tablerow.first();

    const cell = fistRow.locator("td");

    await expect(cell.nth(0)).toHaveText("Smith");

    await expect(cell.nth(1)).toHaveText("John");

   // console.log("tabe colume counnt:-",cell);



});  // output Table row :

test.only("test 3 ", async ({ page }) => { 
    
    await page.goto("https://the-internet.herokuapp.com/tables");

    const tablerow = page.locator("#table1 tbody tr");
    
    await expect(tablerow).first().tohaveText('fbach@yahoo.com');

    console.log("test doen");




});