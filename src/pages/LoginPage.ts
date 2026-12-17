import { Locator, Page } from "@playwright/test";

export class LoginPage {
    private readonly correo: Locator;
    private readonly contrasena: Locator;
    private readonly botonLogin: Locator;

    constructor(page: Page) {
        this.correo = page.getByRole('textbox', { name: 'Email:' });
        this.contrasena = page.getByRole('textbox', { name: 'Password:' });
        this.botonLogin = page.getByRole('button', { name: 'Log in' });
    }

    async fillCredentials(correo: string, contrasena: string) {
        await this.correo.fill(correo);
        await this.contrasena.fill(contrasena);
        await this.botonLogin.click();
    }
}
