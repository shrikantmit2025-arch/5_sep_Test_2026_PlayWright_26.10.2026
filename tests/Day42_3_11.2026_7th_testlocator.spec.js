import { test, expect } from '@playwright/test';

test('test Web 1', async ({ page }) => {
    
    await page.goto('https://testsheepnz.github.io/BasicCalculator.html');

    /*await page.getByRole('textbox', { name: 'First Numebr' }).fill(10);
    await page.getByRole('testbox', { name: 'Second Number' }).fill(20)
    await page.locator('//select[@name="selectOperation"]').fill('Add');
    await page.getByRole('button', { id: 'calculateButton' }).click();

   //await expect(page).toBe*/
    
});