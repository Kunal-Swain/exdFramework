import { test, expect, Page } from '@playwright/test';

// 1. standard function to login to the application
async function loginToApp(page: Page, username: string, password: string): Promise<void> {
    //if we remove :promise<void> still works but we want to be explicit about the return type
    await page.locator('#username').fill(username);
    await page.locator('#password').fill(password);
    await page.getByRole('button', { name: 'Submit' }).click();
}

// 2. Arrow Function Syntax (very common in TS/JS) & Returning a Value (Promise<string>)
const getSuccessMessage = async (page: Page): Promise<string> => {
    const message: string | null = await page.locator('.post-title').textContent();
    return message ?? '';
}
//I added here different ways of returning a value from a function, you can also use return await message ?? ''
/*  // a. Standard function Declaration (The Classic "Default" Way)

    async function getSuccessMessage(page: Page): Promise<string> {
        const message = await page.locator('.post-title').textContent();
        return message ?? '';
    }

    // b. Arrow Function Expression (Modern Default for Helpers/Callbacks)
    const getSuccessMessage = async (page: Page): Promise<string> => {
        const message = await page.locator('.post-title').textContent();
        return message ?? '';
    }

    // c. Single-Line Concise Arrow Function (Implicit Return)
    const getSuccessMessage = async (page: Page): Promise<string> => await page.locator('.post-title').textContent() ?? '';
*/
// 3. Optional Parameter (?) and Default Parameter (=)
async function navigateTo(page: Page, url: string, waitMs: number = 1000): Promise<void> {
    await page.goto(url);
    await page.waitForTimeout(waitMs); // Optional/default param in action
}

// --- Test Execution ---
test('Using reusable functions in TypeScript', async ({ page }) => {
    // Calling navigateTo without the 3rd argument uses the default (1000ms)
    await navigateTo(page, 'https://practicetestautomation.com/practice-test-login/');

    // Calling our reusable login function
    await loginToApp(page, 'student', 'Password123');

    // Calling a function that returns a Promise<string>
    const actualHeader: string = await getSuccessMessage(page);
    console.log('Actual Header:', actualHeader);
    expect(actualHeader).toBe('Logged In Successfully');
});