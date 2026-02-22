/* 
Task 4 – Filter Testi
    Login ol
    Filter dropdown-dan:
    Price (low to high) seç
    Məhsulların qiymətlərinin artan sıra ilə düzülməsini yoxla
*/



import { test, expect, chromium } from '@playwright/test';
import { text } from 'node:stream/consumers';

test('Positive Login Test', async ({page}) => {
test.setTimeout(0);  // test ucun vaxt limiti artirilir
  

  await page.goto('https://www.saucedemo.com/');
  await page.locator('[data-test="username"]').click();
  await page.locator('[data-test="username"]').fill('standard_user');
  await page.locator('[data-test="password"]').click();
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();
  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  // URL əldə edirik /inventory.html
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html'); // to check assertions;
  //  Filter edirik: low to high
  await page.selectOption('.product_sort_container', 'lohi');


  // Get all products prices as a text
  const allPrices = await page.locator('.inventory_item_price').allTextContents();


  // Convert string to integer data type
  const pricesTointeger = allPrices.map(text =>parseFloat(text.replace('$', '')));

  console.log.apply('Prices as an integer:', pricesTointeger);

  // Create sorted copy
  const sortedPrices = [...pricesTointeger].sort((a,b)=>a - b);

  console.log('Expected sorted prices:',  sortedPrices);

  expect(pricesTointeger).toEqual(sortedPrices);

  });
