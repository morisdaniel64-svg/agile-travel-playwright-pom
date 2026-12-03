import { Page, Locator, expect } from '@playwright/test';

export class LoginPage {
    readonly page: Page;
    readonly usernameInput: Locator;
    readonly passwordInput: Locator;
    readonly signInButton: Locator;
    readonly flashNotice: Locator;

    constructor(page: Page) {
        this.page = page;
        this.usernameInput = page.locator('[name="username"]');
        this.passwordInput = page.locator('[name="password"]');
        this.signInButton = page.locator('[name="commit"]');
        this.flashNotice = page.locator('#flash_notice');
    }

    async goto(url: string) {
        await this.page.goto(url);
    }

    async login(username: string, password: string) {
        await this.page.waitForTimeout(1000);
        await this.usernameInput.fill(username);
        await this.page.waitForTimeout(1000);
        await this.passwordInput.fill(password);
        await this.page.waitForTimeout(1000);
        await this.signInButton.click();
        await expect(this.flashNotice).toContainText('Signed in!');
    }
}