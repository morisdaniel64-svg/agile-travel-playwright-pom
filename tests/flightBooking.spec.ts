import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SearchFlightsPage } from '../pages/SearchFlightsPage';
import { PassengaerDetailsPage } from '../pages/PassengaerDetailsPage';
import { PaymentPage } from '../pages/PaymentPage';
import returnVisaData from '../data/returnVisa.json';
import oneWayMasterData from '../data/oneWayMaster.json';

let loginPage: LoginPage;
let searchFlightsPage: SearchFlightsPage;
let passengaerDetailsPage: PassengaerDetailsPage;
let paymentPage: PaymentPage;

test.beforeAll(async () => {
    console.log('Iniciando Laboratorio #3 - Reservación de vuelos Agile Travel');
});

test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    searchFlightsPage = new SearchFlightsPage(page);
    passengaerDetailsPage = new PassengaerDetailsPage(page);
    paymentPage = new PaymentPage(page);
});

test.afterEach(async ({ page }) => {
    await page.waitForTimeout(2000);
    console.log('Flujo de reservación completado');
});

test.afterAll(async () => {
    console.log('Finalizaron todas las pruebas del Laboratorio #3');
});

test('Flujo completo Return con Visa', async () => {
    await loginPage.goto(returnVisaData.url);
    await loginPage.login(returnVisaData.login.username, returnVisaData.login.password);
    await searchFlightsPage.buscarVuelo(returnVisaData.flight);
    await passengaerDetailsPage.ingresarDetallesPasajero(
        returnVisaData.passenger.firstName,
        returnVisaData.passenger.lastName
    );
    await paymentPage.pagarYConfirmar(
        returnVisaData.payment,
        returnVisaData.flight,
        returnVisaData.passenger.firstName
    );
});

test('Flujo completo One way con MasterCard', async () => {
    await loginPage.goto(oneWayMasterData.url);
    await loginPage.login(oneWayMasterData.login.username, oneWayMasterData.login.password);
    await searchFlightsPage.buscarVuelo(oneWayMasterData.flight);
    await passengaerDetailsPage.ingresarDetallesPasajero(
        oneWayMasterData.passenger.firstName,
        oneWayMasterData.passenger.lastName
    );
    await paymentPage.pagarYConfirmar(
        oneWayMasterData.payment,
        oneWayMasterData.flight,
        oneWayMasterData.passenger.firstName
    );
});