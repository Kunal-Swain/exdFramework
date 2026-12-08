import { test, expect, Locator } from '@playwright/test';

test('Basic locators and interactions', async ({ page }) => {
    const appURL: string = 'https://practicetestautomation.com/practice-test-login/';
    await page.goto(appURL);

    const usernameInput = page.locator('#username');
    const passwordInput = page.locator('#password');
    const submitButton = page.locator('#submit');

    await usernameInput.fill('student');
    await passwordInput.fill('Password123');
    await submitButton.click();

    const successHeader: Locator = page.locator('.post-title');
    await expect(successHeader).toBeVisible();
    await expect(successHeader).toHaveText('Logged In Successfully');
});