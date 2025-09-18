import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://apply.mykaleidoscope.com/program/sdet-test-scholarship');
  await page.getByRole('button', { name: 'Log In to Apply' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).click();
  await page.getByRole('textbox', { name: 'Email Address' }).fill('fkewfkfkwe@gmail.com');
  await page.getByRole('textbox', { name: 'Email Address' }).press('Enter');
  await page.getByRole('button', { name: 'Next' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Johny');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Depp');
  await page.getByRole('textbox', { name: '1 (702) 123-' }).click();
  await page.getByRole('textbox', { name: '1 (702) 123-' }).fill('+1 (768) 767-86877');
  await page.getByRole('textbox', { name: 'Create a Password' }).click();
  await page.getByRole('textbox', { name: 'Create a Password' }).fill('gfjhgvhjgjhfj@SR8');
  await page.getByRole('checkbox', { name: 'I confirm that I am at least' }).check();
  await page.getByRole('button', { name: 'Submit' }).click();
  await page.goto('https://apply.mykaleidoscope.com/program/a0DTP00000H3PUy2AN/application/start');
});