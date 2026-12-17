import { Locator , Page } from "@playwright/test";

export class RegisterPage {

    private readonly genero: Locator;
    private readonly nombre: Locator;
    private readonly apellido: Locator;
    private readonly correo: Locator;
    private readonly contrasena: Locator; 
    private readonly confirmarContrasena: Locator;
    private readonly botonRegistrar: Locator;


    constructor(page: Page){
        this.genero = page.getByRole('radio', { name: 'Male', exact: true });
        this.nombre = page.getByRole('textbox', { name: 'First name:' });
        this.apellido = page.getByRole('textbox', { name: 'Last name:' });
        this.correo = page.getByRole('textbox', { name: 'Email:' });
        this.contrasena = page.getByRole('textbox', { name: 'Password:', exact: true });
        this.confirmarContrasena = page.getByRole('textbox', { name: 'Confirm password:' });
        this.botonRegistrar = page.getByRole('button', { name: 'Register' });
    }

    async userRegister(nombre: string, apellido: string, correo: string, contrasena: string){
        await this.genero.check();
        await this.nombre.fill(nombre);
        await this.apellido.fill(apellido);
        await this.correo.fill(correo);
        await this.contrasena.fill(contrasena);
        await this.confirmarContrasena.fill(contrasena);
        await this.botonRegistrar.click();
    }
}