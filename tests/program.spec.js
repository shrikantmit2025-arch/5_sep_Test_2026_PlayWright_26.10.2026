import { test, expect }from  '@playwright/test';


test('my FirstTest Case_Tc001', async ({ page }) => {
  // Page 1
  await page.goto('https://www.facebook.com/');
  await expect(page).toHaveTitle(/Facebook/);

  // Page 2
  await page.goto('https://www.facebook.com/login/');
  await expect(page).toHaveURL(/login/);

  // Back to Page 1
  await page.goBack();
  await expect(page).toHaveURL('https://www.facebook.com/');

  // Forward to Page 2
  await page.goForward();
  await expect(page).toHaveURL(/login/);

  // Reload the current page
  await page.reload();
  await expect(page).toHaveURL(/login/);
});

test("test dynamic drop down", async ({ page }) => {
  
  await page.goto("https://www.amazon.in/");

  const DynamicdropDownList = page.locator('//div[@role="button"]/span');
  
  await expect(DynamicdropDownList.first()).toBeVisible()

  const total_item = DynamicdropDownList.count();
  console.log("count total item ", total_item);

  for (let i = 0; i <= total_item; i++) {
    
    const item = await page.dynamicdropdownlist.nth(i).textContent();

    const cline = await item ? item.trim() : "";
    console.log('menu item ${i+1}. ${cline}');
  }


});

test("test 3 ", async ({ page }) => { 
    
    await page.goto("https://the-internet.herokuapp.com/tables");

  const tablerow = page.locator("#table1 tbody tr");

  const row = await tablerow.count();

  console.log("row count ", row);
  
  const row0 = await tablerow.nth(0).allTextContents();
  const row1 = await tablerow.nth(1).allTextContents();
  const row2 = await tablerow.nth(2).allTextContents();
  const row3 = await tablerow.nth(3).allTextContents();

  console.log("1st row", row0);
  console.log("2nd row", row1);
  console.log("3rd row", row2);
  console.log("4th row", row3);
  const test1 =  await tablerow.nth(0).locator('td').nth(2).textContent();
    
  //await expect(test1).toHaveText('jsmith@gmail.com');
  
  await expect(test1).toBe("jsmith@gmail.com");

    console.log("row frist ", test1);

});

test.only("test 4iframe ", async ({ page }) => {
  
  await page.goto("https://the-internet.herokuapp.com/iframes_advanced");

  const iframeSandbox = page.frameLocator('//iframe[@id="sandboxed-frame"]');
  
  const iframeButton = iframeSandbox.locator('//button[@id="send-message"]');
  // sandbox iframe 
  await iframeButton.click(); 
  const frameOutput = await page.locator('//p[@id="message-log"]').textContent("Message from the sandboxed frame: hello");

  expect(frameOutput).toBe('Message from the sandboxed frame: hello');
  console.log("iframe output :", frameOutput);
  // ifreme को find किया 
  const secondiframe = page.frameLocator('//iframe[@id="srcdoc-frame"]'); 
  // ifreme के अंदर के locator को find कारना  
  const secondChild = secondiframe.locator('//input[@id="srcdoc-input"]');
  await secondChild.fill("Shrikant Gopnarayan");
  
 // const childcontent = await secondChild.textContent();

  await expect(secondChild).not.toBeEmpty();
   
});