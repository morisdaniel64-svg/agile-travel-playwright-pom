import { Page, Locator } from '@playwright/test';

export class SearchFlightsPage {
    readonly page: Page;
    readonly returnRadio: Locator;
    readonly oneWayRadio: Locator;
    readonly fromSelect: Locator;
    readonly toSelect: Locator;
    readonly departDaySelect: Locator;
    readonly departMonthSelect: Locator;
    readonly returnDaySelect: Locator;
    readonly returnMonthSelect: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.returnRadio = page.locator('input[name="tripType"][value="return"]');
        this.oneWayRadio = page.locator('input[name="tripType"][value="oneway"]');
        this.fromSelect = page.locator('[name="fromPort"]');
        this.toSelect = page.locator('[name="toPort"]');
        this.departDaySelect = page.locator('[name="departDay"]');
        this.departMonthSelect = page.locator('[name="departMonth"]');
        this.returnDaySelect = page.locator('[name="returnDay"]');
        this.returnMonthSelect = page.locator('[name="returnMonth"]');
        this.continueButton = page.locator('input[value="Continue"]');
    }

    async buscarVuelo(flight: any) {
        await this.page.waitForTimeout(1000);

        if (flight.tripType === 'return') {
            await this.returnRadio.check();
        } else {
            await this.oneWayRadio.check();
        }

        await this.fromSelect.selectOption(flight.from);
        await this.toSelect.selectOption(flight.to);
        await this.departDaySelect.selectOption(flight.departDay);
        await this.departMonthSelect.selectOption(flight.departMonth);

        if (flight.tripType === 'return' && flight.returnDay && flight.returnMonth) {
            await this.returnDaySelect.selectOption(flight.returnDay);
            await this.returnMonthSelect.selectOption(flight.returnMonth);
        }

        await this.page.waitForTimeout(1000);
        await this.page.locator(`tr:has-text("${flight.flightNumber}") input[type="checkbox"]`).check();
        await this.page.waitForTimeout(1000);
        await this.continueButton.click();
    }
}