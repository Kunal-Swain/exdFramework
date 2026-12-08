import {Page, Locator} from '@playwright/test';

// Class concept: here creating class

export class LoginPage {
    // 1. Class Properties fields (private/public) with Type Annotations
    private readonly page: Page;
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly submitButton: Locator;
    readonly successHeader: Locator;

    // 2. Constructor (Notice the keyword is literally "constructor", NOT the class name!)
    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('#username');
        this.passwordInput = page.locator('#password');
        this.submitButton = page.getByRole('button', { name: 'Submit' });
        this.successHeader = page.locator('.post-title');
    }

    async goto(): Promise<void> {
        await this.page.goto('https://practicetestautomation.com/practice-test-login/');
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.submitButton.click();
    }

    async getSuccessMessage(): Promise<string> {
        const message: string | null = await this.successHeader.textContent();
        return message ?? '';
    }
}

