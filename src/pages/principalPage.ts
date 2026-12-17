import { Page , Locator } from "@playwright/test";

export class PrincipalPage {

    private readonly linkRegister: Locator; 
    private readonly linkLogin: Locator;
    private readonly linkCustomerInfo?: Locator;

    constructor(page: Page, correo?: string){
        this.linkRegister = page.getByRole('link', { name: 'Register', exact: true });
        this.linkLogin = page.getByRole('link', { name: 'Log in', exact: true });
        if (correo) {
            this.linkCustomerInfo = page.getByRole('link', { name: correo, exact: true });
        }
    }

    async clickRegister(){
        await this.linkRegister.click();
    }   

    async clickLogin(){
        await this.linkLogin.click();
    }
}