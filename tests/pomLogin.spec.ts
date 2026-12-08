import {test, expect} from '@playwright/test';
import {LoginPage} from '../pages/loginPage';

test('Login using Page Object Model', async ({page}) => {
    // 1. create an object of the LoginPage class using the "new" keyword
    const loginPage = new LoginPage(page);

    // 2. call the methods on the object
    await loginPage.goto();
    await loginPage.login('student', 'Password123');

    // 3. assertion
    await expect(loginPage.successHeader).toBeVisible();
    const message = await loginPage.getSuccessMessage();
    expect(message).toBe('Logged In Successfully');
});