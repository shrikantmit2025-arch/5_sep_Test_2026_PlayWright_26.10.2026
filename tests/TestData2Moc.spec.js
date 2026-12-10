import { test, expect } from '@playwright/test';

test('test 1 Mouse actions validation', async ({ page }) => {
     //single click Example 1 
  await page.goto('https://qa-practice.razvanvancea.ro/show-hide-element.html');

    const button = page.locator('#showHideBtn');
    
    // Click
  await button.click();
    await expect(page.locator('#hiddenText')).toHaveText('This text will be hidden');
    
    // Double click
    await page.goto('https://qa-practice.razvanvancea.ro/double-click.html');
  await page.locator('#double-click-btn').dblclick();
  await expect(page.locator('#double-click-result')).toHaveText('Congrats, you double clicked!');

    //Right click (context menu)
    
    await page.goto('https://qaplayground.dev/apps/context-menu/');
    const mouseButton = page.locator('//p[@id="msg"]');
    await mouseButton.click({ button: 'right' });
  await expect(page.locator('.menu-content')).toBeVisible();

    // Hover
    await page.goto('https://qa-practice.razvanvancea.ro/mouse-hover.html');
    
    const buttonHover = page.locator('#button-hover-over');
    await buttonHover.hover();
  await expect(page.locator('.hide')).toContainText('I am shown when someone hovers over the text above.');
    

    // Drag and Drop
    await page.goto('https://testautomationpractice.blogspot.com/');
    const mouseDrag = page.locator('//div[@id="draggable"]');
    await mouseDrag.dragTo(page.locator('//div[@id="droppable"]'));
  await expect(page.locator('//div[@id="droppable"]')).toContainText('Dropped!');

  // Low-level mouse
  await page.mouse.move(200, 300);
  await page.mouse.down();
  await page.mouse.move(400, 300);
  await page.mouse.up();
});
//await page.goto('file:///path/to/form.html');

test('test 2 Checkbox and Radio Button validation', async ({ page }) => {
  
await page.goto('https://demo.automationtesting.in/Register.html');
  // ---- Checkboxes ----
    const cricket = page.locator('#checkbox1');
    const movies  = page.locator('#checkbox2');
  const hockey = page.locator('#checkbox3');

  await  cricket.check();
  await expect( cricket ).toBeChecked();          // Playwright assertion

  await hockey.check();
  await expect(hockey).toBeChecked();

  await movies.uncheck();
  await expect(movies).not.toBeChecked();

  // ---- Radio Buttons ----
  await page.locator('//input[@value="Male"]').check();
  await expect(page.locator('//input[@value="Male"]')).toBeChecked();
  await expect(page.locator('//input[@value="FeMale"]')).not.toBeChecked();

  // Selecting female auto-unchecks male (radio behavior)
  await page.locator('//input[@value="FeMale"]').check();
  await expect(page.locator('//input[@value="FeMale"]')).toBeChecked();
  await expect(page.locator('//input[@value="Male"]')).not.toBeChecked();
});

test.only('Test 3 Keyboard actions validation', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

    const userName   = page.locator('#name');
    const userEmail  = page.locator('#email');
    const userPhone = page.locator('#phone');
    const userAddress = page.locator('#textarea');
      
  // Type into field
    await userName.click();
    await page.keyboard.type('shrikant', { delay: 100 })
    await expect(userName).toHaveValue('shrikant');
    
    //Press Tab to move focus
    await userName.press('Tab');
    await page.keyboard.type('shrikant@123');
    await expect(userEmail).toHaveValue('shrikant@123');
    
    //Press Tab to move focus
    await userEmail.press('Tab');
    await page.keyboard.type('9090909900');
  await expect(userPhone).toHaveValue('9090909900');

  //Press Tab to move focus
   await userPhone.press('Tab');
    // Select all + delete
  await page.keyboard.type('9090909900');
  await page.keyboard.press('Control+A');
  await page.keyboard.press('Backspace');
  await expect(userAddress).toHaveValue('');

    // Re-type and change name 
    await userName.click();  
    await page.keyboard.type('ganesh');
 
});

