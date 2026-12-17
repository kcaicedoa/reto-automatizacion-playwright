import { Locator, Page } from "@playwright/test";

export class ShoppingCartPage {
    readonly productInCart: Locator;
    private readonly termsOfService: Locator;
    private readonly checkoutButton: Locator;

    constructor(page: Page) {
        this.productInCart = page.getByRole('link', { name: '14.1-inch Laptop', exact: true });
        this.termsOfService = page.locator('#termsofservice');
        this.checkoutButton = page.getByRole('button', { name: 'Checkout', exact: true });
    }

    async proceedToCheckout() {
        await this.termsOfService.click();
        await this.checkoutButton.click();
    }
}
