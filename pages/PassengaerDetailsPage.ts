import { Page, Locator } from '@playwright/test';

export class PassengaerDetailsPage {
    readonly page: Page;
    readonly firstNameInput: Locator;
    readonly lastNameInput: Locator;
    readonly nextButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstNameInput = page.locator('[name="passengerFirstName"]');
        this.lastNameInput = page.locator('[name="passengerLastName"]');
        this.nextButton = page.locator('input[value="Next"]');
    }

    async ingresarDetallesPasajero(firstName: string, lastName: string) {
        await this.page.waitForTimeout(1000);
        await this.firstNameInput.fill(firstName);
        await this.page.waitForTimeout(1000);
        await this.lastNameInput.fill(lastName);
        await this.page.waitForTimeout(1000);
        await this.nextButton.click();
    }
}