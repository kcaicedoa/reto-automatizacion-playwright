import { Locator, Page } from "@playwright/test";
import usuario  from "../data/userinformation.json";

export class CheckoutPage {
    private readonly country: Locator;
    private readonly state: Locator;
    private readonly city: Locator;
    private readonly address: Locator;
    private readonly postalCode: Locator;
    private readonly phone: Locator;
    private readonly continueButtonBillingAddress: Locator;
    private readonly optionCreditCard: Locator;
    private readonly typeCreditCard: Locator;
    private readonly cardholderName: Locator;
    private readonly cardNumber: Locator;
    private readonly expirationMonth: Locator;
    private readonly expirationYear: Locator;
    private readonly cardCode: Locator;
    private readonly continueButtonShippingAddress: Locator;
    private readonly continueButtonShippingMethod: Locator;
    private readonly continueButtonPaymentMethod: Locator;
    private readonly continueButtonPaymentInfo: Locator;
    private readonly confirmOrderButton: Locator;   
    private readonly selectnewAddressOption: Locator;

    constructor(page: Page) {
        this.country = page.locator('#BillingNewAddress_CountryId');
        this.state = page.locator('#BillingNewAddress_StateProvinceId');
        this.city = page.locator('#BillingNewAddress_City');
        this.address = page.locator('#BillingNewAddress_Address1');
        this.postalCode = page.locator('#BillingNewAddress_ZipPostalCode');
        this.phone = page.locator('#BillingNewAddress_PhoneNumber');
        this.continueButtonBillingAddress = page.locator('//*[@id="billing-buttons-container"]/input');
        this.optionCreditCard = page.getByRole('radio', { name: 'Credit Card Credit Card', exact: true });
        this.confirmOrderButton = page.getByRole('button', { name: 'Confirm', exact: true });
        this.typeCreditCard = page.locator('#CreditCardType');
        this.cardholderName = page.locator('#CardholderName');
        this.cardNumber = page.locator('#CardNumber');
        this.expirationMonth = page.locator('#ExpireMonth');
        this.expirationYear = page.locator('#ExpireYear');
        this.cardCode = page.locator('#CardCode');
        this.continueButtonShippingAddress = page.locator('//*[@id="shipping-buttons-container"]/input');
        this.continueButtonShippingMethod = page.locator('//*[@id="shipping-method-buttons-container"]/input');
        this.continueButtonPaymentMethod = page.locator('//*[@id="payment-method-buttons-container"]/input');
        this.continueButtonPaymentInfo = page.locator('//*[@id="payment-info-buttons-container"]/input');   
        this.selectnewAddressOption = page.locator('#billing-address-select');


    }

    async completePurchase() {
        await this.fillBillingAddressIfNeeded();
        await this.continueButtonShippingAddress.click();
        await this.continueButtonShippingMethod.click();
        await this.selectPaymentMethod();
        await this.fillCreditCardDetails();
        await this.confirmOrderButton.click();
    }

    private async fillBillingAddressIfNeeded() {
        await this.selectnewAddressOption.selectOption({ label: 'New Address' });
        await this.country.selectOption({ label: usuario.country });
        await this.state.selectOption({ label: usuario.state });
        await this.city.fill(usuario.city);
        await this.address.fill(Math.floor(Math.random() * 1000000) + usuario.address);
        await this.postalCode.fill(usuario.postalCode);
        await this.phone.fill(usuario.phone);
        await this.continueButtonBillingAddress.click();
    }

    private async selectPaymentMethod() {
        await this.optionCreditCard.check();
        await this.continueButtonPaymentMethod.click();
    }

    async fillCreditCardDetails() {
        await this.typeCreditCard.selectOption({ label: usuario.typeCreditCard });
        await this.cardholderName.fill(usuario.carddHolderName);
        await this.cardNumber.fill(usuario.cardNumber);
        await this.expirationMonth.selectOption({ label: usuario.exprationMonth });
        await this.expirationYear.selectOption({ label: usuario.expirationYear });
        await this.cardCode.fill(usuario.cvv);
        await this.continueButtonPaymentInfo.click();
    }

}
