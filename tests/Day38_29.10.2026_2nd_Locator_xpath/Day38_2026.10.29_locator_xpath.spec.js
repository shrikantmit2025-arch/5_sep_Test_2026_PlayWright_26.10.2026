// dome - > right click -> inspect - > dom open
// actio  fatch -> click to arraw to find path
// after tab come attributes like class name, palceholder, type,
// equl to 1st attribute after equl = to is value

/*attribute = 'value' to find out xpath step 1) wab page right click - > inspect 
                                        step 2) salet arrow witch one x path need to find
                                        move to over the arrow and selet them is show code to 
                                        salet one proparty need to find xpath 
                                        step 3) after select prese ctrl + f  it show to you 
                                               xpath as per you need xpath not found 
                                               add maualy the fild in x path copy 
                                               create await in test cass 

                                        */


import { test, expect } from '@playwright/test';

test('Test xpath Tc-1',async({ page }) => { 
await page.goto(
    'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
    { waitUntil: 'domcontentloaded' }
  );

  let userName = page.locator('//input[@name="username"]');
  let password1 = page.locator('//input[@type="password"]');
  let buttonTest = page.locator('//button[normalize-space()="Login"]');
  
  await expect(userName).toBeVisible();
  await userName.fill("Admin");
  
  await expect(password1).toBeVisible();
  await password1.fill('admin123');
  
  await expect(buttonTest).toBeVisible();
  await buttonTest.click();
  await expect(page).toHaveURL( "https://opensource-demo.orangehrmlive.com/web/index.php/dashboard/index");
  
});
/*
test.only("insta Test-1", async ({ page }) => {
  await page.goto('https://www..com/');

  const instaUser = page.locator('/username|email|phone/i');
  const instaPass = page.locator('//input[@name="password"]');
  const buttonPress= page.locator('//button[@type="submit"]');

  //await expect(instaUser).toBeVisible({ timeout: 30000 });
  await instaUser.fill('playwright5sup2026');

 // await expect(instaPass).toBeVisible();
  await instaPass.fill('PlayWright@2026');

  await buttonPress.click();
  await expect(page).not.toHaveURL(/accounts\/login/);
});*/
