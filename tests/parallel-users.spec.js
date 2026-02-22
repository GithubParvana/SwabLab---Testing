/*Task 5 – Parallel Test
    2 fərqli istifadəçi ilə test yaz:
    standard_user
    problem_user
*/


import { test, expect } from '@playwright/test';

const users = [
  { username: 'standard_user', password: 'secret_sauce' },
  { username: 'problem_user', password: 'secret_sauce' },
];


// Bütün testləri bir blok daxilində işlədək
// Test 1 - standard_user
// Test 2 - problem_user

test.describe.parallel('Parallel Login Tests', () => {

  for (const user of users) {

    test(`Login test for ${user.username}`, async ({ page }) => {

      await page.goto('https://www.saucedemo.com/');

      await page.fill('[data-test="username"]', user.username);
      await page.fill('[data-test="password"]', user.password);
      await page.click('[data-test="login-button"]');

      await expect(page).toHaveURL(/inventory.html/);
      await expect(page.locator('.inventory_item')).toHaveCount(6);

    });

  }

});





