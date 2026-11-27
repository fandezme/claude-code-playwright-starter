import { test, expect, Page } from '@playwright/test';

// One test per rule in SPEC.md.
async function addItem(page: Page, name: string, price: string, qty = '1') {
  await page.fill('#name', name);
  await page.fill('#price', price);
  await page.fill('#qty', qty);
  await page.click('text=Add item');
}

test.beforeEach(async ({ page }) => {
  await page.goto('index.html');
});

test('rule 1: line totals and subtotal', async ({ page }) => {
  await addItem(page, 'Notebook', '12.50', '2');
  await addItem(page, 'Pen', '1.75', '4');
  await expect(page.locator('#subtotal')).toHaveText('32.00');
});

test('rule 2: discount codes are not case-sensitive', async ({ page }) => {
  await addItem(page, 'Desk lamp', '100', '1');
  await page.fill('#code', 'save10');
  await page.click('#apply');
  await expect(page.locator('#msg')).toHaveText('Code applied');
  await expect(page.locator('#discount')).toHaveText('10.00');
});

test('rules 3-5: discount before VAT, VAT on the discounted amount', async ({ page }) => {
  await addItem(page, 'Desk lamp', '100', '1');
  await page.fill('#code', 'SAVE10');
  await page.click('#apply');
  // subtotal 100 - discount 10 = 90; VAT 12% of 90 = 10.80; total 100.80
  await expect(page.locator('#discount')).toHaveText('10.00');
  await expect(page.locator('#vat')).toHaveText('10.80');
  await expect(page.locator('#total')).toHaveText('100.80');
});

test('rule 6: unknown code changes nothing', async ({ page }) => {
  await addItem(page, 'Desk lamp', '100', '1');
  await page.fill('#code', 'FREEMONEY');
  await page.click('#apply');
  await expect(page.locator('#msg')).toHaveText('Invalid code');
  await expect(page.locator('#total')).toHaveText('112.00');
});

// Follow-up prompt: "List the rules and edge cases you did not test, then add tests for them."
test('edge: WELCOME20 across several lines', async ({ page }) => {
  await addItem(page, 'Mug', '8.00', '3');      // 24.00
  await addItem(page, 'Tea', '6.00', '1');      // 6.00 -> subtotal 30.00
  await page.fill('#code', 'welcome20');
  await page.click('#apply');
  // discount 6.00; VAT 12% of 24.00 = 2.88; total 26.88
  await expect(page.locator('#discount')).toHaveText('6.00');
  await expect(page.locator('#vat')).toHaveText('2.88');
  await expect(page.locator('#total')).toHaveText('26.88');
});

test('edge: rounding with cents', async ({ page }) => {
  await addItem(page, 'Cable', '19.99', '3');   // 59.97
  await page.fill('#code', 'SAVE10');
  await page.click('#apply');
  // discount 5.997 -> 6.00; VAT 12% of 53.973 = 6.47676 -> 6.48; total 60.44976 -> 60.45
  await expect(page.locator('#discount')).toHaveText('6.00');
  await expect(page.locator('#vat')).toHaveText('6.48');
  await expect(page.locator('#total')).toHaveText('60.45');
});
