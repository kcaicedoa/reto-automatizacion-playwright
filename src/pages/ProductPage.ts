import { Locator, Page } from "@playwright/test";

export class ProductPage {
    private readonly laptopLink: Locator;
    private readonly addToCartButton: Locator;
    private readonly shoppingCartLink: Locator;

    constructor(page: Page) {
        this.laptopLink = page.getByRole('link', { name: '14.1-inch Laptop', exact: true });
        this.addToCartButton = page.locator('#add-to-cart-button-31');
        this.shoppingCartLink = page.locator('a[href="/cart"]').first();
    }

    async openLaptop() {
        await this.laptopLink.visible();
        await this.laptopLink.click();
    }

    async addToCart() {
        await this.addToCartButton.click();
    }

    async openShoppingCart() {
        await this.shoppingCartLink.click();
    }
}
