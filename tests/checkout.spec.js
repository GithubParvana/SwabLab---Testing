/* 
Task 3 – Checkout Prosesi
    Səbətə 1 məhsul əlavə et
    Checkout düyməsini kliklə
    First Name, Last Name, Zip Code doldur
    Continue kliklə
    Total qiymətin göründüyünü yoxla
    Finish kliklə
    “Thank you for your order” mesajını assert et

*/



import { test, expect, chromium } from '@playwright/test';
import { text } from 'node:stream/consumers';

test('Checkout Test', async ({page}) => {
test.setTimeout(0);  // test ucun vaxt limiti artirilir
  

  
  await page.goto('https://www.saucedemo.com/'); 
  
  await page.locator('[data-test="username"]').click(); // Fill the username
  await page.locator('[data-test="username"]').fill('standard_user'); // Fill password
  await page.locator('[data-test="password"]').click(); //Click Login Button
  await page.locator('[data-test="password"]').fill('secret_sauce');
  await page.locator('[data-test="login-button"]').click();

  // URL əldə edirik /inventory.html
  await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html'); // to check assertions;

  // Default olaraq 6 məhsul olduğu shəifədə görsənir, -> toHaveCount() istifadə etmək olar;
  await expect(page.locator('.inventory_item')).toHaveCount(6); // .inventory_item = each product card
  

  await expect(page).toHaveURL(/inventory.html/);
  const products = page.locator('.inventory_item');

  await expect(products).toHaveCount(6);

  // Məhsulun adını götürürük, sonra
  const firstProductName = await products
  .first()
  .locator('.inventory_item_name')
  .textContent();


  // Məhsulu 'Add to cart' edirik
  await products.first().locator('button').click();


  // Cart ikonundakı rəqəmi yoxlayırıq
  const cartBadge = page.locator('.shopping_cart_badge');
  await expect(cartBadge).toHaveText('1');

 
  // Karta keçid edirik
  await page.click('.shopping_cart_link');
  await expect(page).toHaveURL(/cart.html/); // eyni səhifədə olduğumuzdan əmin oluruq

// Kart daxilində add edilən məhsul görünür
  const cartItem = page.locator('.cart_item');
  await expect(cartItem).toHaveCount(1);


  const cartProductName = await cartItem
    .first()
    .locator('.inventory_item_name')
    .textContent();


// Kartdakı məhsul ilə ilk əlavə edilən məhsul muqayisə edilir və eyni olub-olmadığını təsdiq edirik
  expect(cartProductName).toBe(firstProductName);


  await page.waitForTimeout(1000); // waits 1 second// Checkout page

  await page.click('[data-test="checkout"]');
  await expect(page).toHaveURL(/checkout-step-one.html/);

  await page.fill('#first-name', 'standard_user');
  await page.fill('#last-name', 'secret_sauce');
  await page.fill('#postal-code', 'az000');


  await page.waitForTimeout(1000); // waits 1 second

  // Continue button click edirik
  await page.click('[data-test="continue"]');


  // Total price görünür
  await expect(page.locator('.summary_total_label')).toBeVisible();

  await page.waitForTimeout(1000); // waits 1 second



// Finish  button click edirik
  await page.click('[data-test="finish"]');



  // Thank you message!
  await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  await page.waitForTimeout(1000); // waits 1 second


});