import { test, expect } from '@playwright/test';

// test('has title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Expect a title "to contain" a substring.
//   await expect(page).toHaveTitle(/Playwright/);
// });

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });




// test('test', async ({ page }) => {
//   await page.goto('https://turbo.az/');
//   await page.getByText('MarkaMarkanı yazın').click();
//   await page.locator('#new_q span').filter({ hasText: 'Audi' }).click();
//   await page.getByText('ModelModeli yazın').click();
//   await page.locator('label').filter({ hasText: 'A3' }).click();
//   await page.getByText('Qiymət, min.').click();
//   await page.getByRole('textbox', { name: 'Qiymət, min.' }).fill('1000');
//   await page.getByText('maks.').first().click();
//   await page.getByRole('textbox', { name: 'maks.' }).fill('9 0000');
//   await page.getByRole('button', { name: 'Elanları göstər' }).click();
// });