import { Locator, Page } from "@playwright/test";

export class CustomerPage {
    private readonly addressLink: Locator;
    private readonly deleteButton: Locator;
    private readonly principalPageLink: Locator;
    private readonly errorMessage: Locator;

    constructor(private readonly page: Page) {
        this.addressLink = page.getByRole('link', { name: 'Addresses', exact: true });
        this.deleteButton = page.getByRole('button', { name: 'Delete', exact: true });
        this.principalPageLink = page.getByRole('img', { name: 'Tricentis Demo Web Shop' });
        this.errorMessage = page.getByText("We're sorry, an internal error occurred.");

    }

    async deleteAddress() {
        await this.addressLink.click();
        if (await this.deleteButton.isVisible()) {
            await this.page.once('dialog', async (dialog) => {
                await dialog.accept();
            });
            await this.deleteButton.click();
            await this.errorMessage.waitFor({ state: 'visible' });
            await this.page.goBack();
        }
        else {
            await this.principalPageLink.click();
        }
    }
}