import { Page, Locator, expect } from '@playwright/test';

export class PaymentPage {
    readonly page: Page;
    readonly visaRadio: Locator;
    readonly masterRadio: Locator;
    readonly cardHolderInput: Locator;
    readonly cardNumberInput: Locator;
    readonly expiryMonthSelect: Locator;
    readonly expiryYearSelect: Locator;
    readonly payNowButton: Locator;
    readonly bodyText: Locator;

    constructor(page: Page) {
        this.page = page;
        this.visaRadio = page.locator('input[name="card_type"][value="visa"]');
        this.masterRadio = page.locator('input[name="card_type"][value="master"]');
        this.cardHolderInput = page.locator('[name="holder_name"]');
        this.cardNumberInput = page.locator('[name="card_number"]');
        this.expiryMonthSelect = page.locator('[name="expiry_month"]');
        this.expiryYearSelect = page.locator('[name="expiry_year"]');
        this.payNowButton = page.locator('input[value="Pay now"]');
        this.bodyText = page.locator('body');
    }

    async pagarYConfirmar(payment: any, flight: any, passengerName: string) {
        await this.page.waitForTimeout(1000);

        if (payment.cardType === 'visa') {
            await this.visaRadio.check();
        } else {
            await this.masterRadio.check();
        }

        await this.cardHolderInput.fill(payment.cardHolder);
        await this.page.waitForTimeout(1000);
        await this.cardNumberInput.fill(payment.cardNumber);
        await this.page.waitForTimeout(1000);
        await this.expiryMonthSelect.selectOption(payment.expiryMonth);
        await this.expiryYearSelect.selectOption(payment.expiryYear);
        await this.page.waitForTimeout(1000);

        await this.payNowButton.click();

        // Esperamos hasta 60 segundos a que termine de girar el spinner y cargue Confirmation
        await expect(this.bodyText).toContainText('Confirmation', { timeout: 60000 });
        await expect(this.bodyText).toContainText('Booking number:', { timeout: 15000 });
        await expect(this.bodyText).toContainText(passengerName, { timeout: 15000 });

       if (flight.tripType === 'return') {
            await expect(this.bodyText).toContainText('Flights (return Trip)', { timeout: 15000 });
            await expect(this.bodyText).toContainText(`2027-02-02 ${flight.from} to ${flight.to}`, { timeout: 15000 });
            await expect(this.bodyText).toContainText(`2027-03-03 ${flight.to} to ${flight.from}`, { timeout: 15000 });
        } else {
            await expect(this.bodyText).toContainText('Flights (oneway Trip)', { timeout: 15000 });
            await expect(this.bodyText).toContainText(`2027-02-02 ${flight.from} to ${flight.to}`, { timeout: 15000 });
        }

        // Pausa de 4 segundos para observar la pantalla de confirmación antes de cerrar
        await this.page.waitForTimeout(4000);
    }
}