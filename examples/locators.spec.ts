import { test, expect } from '@playwright/test';

// Change BASE_URL to your deployed URL
const BASE_URL = process.env.BASE_URL || 'https://playwright-locators-practice.vercel.app';

test.beforeEach(async ({ page }) => { await page.goto(BASE_URL); });

test('getByRole - button, heading, link', async ({ page }) => {
  await expect(page.getByRole('heading', { name: 'Playwright Locators Practice' })).toBeVisible();
  await page.getByRole('button', { name: 'Click Me' }).click();
  await expect(page.getByText('You clicked the button!')).toBeVisible();
  await page.getByRole('link', { name: 'Playwright Docs' }).click(); // opens new tab in real use
});

test('getByRole - textbox, checkbox, radio, combobox', async ({ page }) => {
  await page.getByRole('textbox', { name: 'Your Name' }).fill('Noman');
  await page.getByRole('checkbox', { name: 'Subscribe to newsletter' }).check();
  await page.getByRole('radio', { name: 'Male' }).check();
  await page.getByRole('combobox', { name: 'Country' }).selectOption('Pakistan');
  await page.getByRole('spinbutton', { name: 'Age' }).fill('28');
  await page.getByRole('slider', { name: 'Volume' }).fill('80');
});

test('getByText - exact and partial', async ({ page }) => {
  await expect(page.getByText('Welcome back, tester!')).toBeVisible();
  await expect(page.getByText(/order has been placed/i)).toBeVisible();
  await expect(page.getByText('Submit', { exact: true })).toBeVisible();
  await page.getByRole('button', { name: 'Add to Cart', exact: true }).click();
  await expect(page.getByText(/Cart:/)).toBeVisible();
});

test('getByLabel - login form', async ({ page }) => {
  await page.getByLabel('Username').fill('noman');
  await page.getByLabel('Password').fill('secret123');
  await page.getByLabel('Remember me').check();
  await page.getByLabel('Account Type').selectOption('Business');
  await page.getByRole('button', { name: 'Sign In' }).click();
  await expect(page.getByText('Login successful! Welcome, noman')).toBeVisible();
});

test('getByPlaceholder', async ({ page }) => {
  await page.getByPlaceholder('name@example.com').fill('test@example.com');
  await page.getByPlaceholder('Enter your first name').fill('Muhammad');
  await page.getByPlaceholder('Search for products, brands and more').fill('headphones');
  await page.getByPlaceholder('Tell us about yourself...').fill('I am an SQA Engineer');
});

test('getByAltText', async ({ page }) => {
  await expect(page.getByAltText('Playwright logo')).toBeVisible();
  await expect(page.getByAltText('Red sports car on road')).toBeVisible();
  await expect(page.getByAltText('User profile avatar')).toBeVisible();
});

test('getByTitle', async ({ page }) => {
  await page.getByTitle('Print this page').click();
  await expect(page.getByText('Print button clicked')).toBeVisible();
  await expect(page.getByTitle('Home page')).toBeVisible();
});

test('getByTestId - todo and counter', async ({ page }) => {
  await expect(page.getByTestId('user-name')).toHaveText('Muhammad Noman Shahid');
  await page.getByTestId('todo-input').fill('Write Playwright tests');
  await page.getByTestId('add-todo-button').click();
  await expect(page.getByTestId('todo-list')).toContainText('Write Playwright tests');
  await page.getByTestId('increment-button').click();
  await page.getByTestId('increment-button').click();
  await page.getByTestId('increment-button').click();
  await expect(page.getByTestId('counter-value')).toHaveText('3');
});

test('getByRole - tabs and dialog', async ({ page }) => {
  await page.getByRole('tab', { name: 'Specifications' }).click();
  await expect(page.getByText('Weight: 500g, Color: Blue')).toBeVisible();
  await page.getByRole('button', { name: 'Open Dialog' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.getByLabel('Dialog Input').fill('Hello Dialog');
  await page.getByRole('button', { name: 'Confirm' }).click();
  await expect(page.getByText('Confirmed: Hello Dialog')).toBeVisible();
  await page.getByRole('button', { name: 'Close Dialog' }).click();
});

test('getByRole - table, list, alert', async ({ page }) => {
  await expect(page.getByRole('list', { name: 'Shopping list' }).getByRole('listitem')).toHaveCount(5);
  await expect(page.getByRole('cell', { name: 'Noman Shahid' })).toBeVisible();
  await expect(page.getByRole('cell', { name: 'SQA Engineer' })).toBeVisible();
  await page.getByRole('button', { name: 'Show Alert Banner' }).click();
  await expect(page.getByRole('alert')).toContainText('important alert message');
});
