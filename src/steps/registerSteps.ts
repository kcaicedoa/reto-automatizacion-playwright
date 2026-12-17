import { expect } from "@playwright/test";
import { createBdd } from "playwright-bdd";
import { PrincipalPage } from "../pages/principalPage";
import { RegisterPage } from "../pages/RegisterPage";
import userRegister from "../data/userRegister.json"

const { Given, When, Then } = createBdd();

Given('el usuario se encuentra en la página de registro', async ({ page }) => {
    const principalPage = new PrincipalPage(page);
    await page.goto('https://demowebshop.tricentis.com');
    await principalPage.clickRegister();
});

When('el usuario ingresa información válida en todos los campos requeridos', async ({ page }) => {
    const randomEmail = userRegister.user + Math.floor(Math.random() * 1000000) + '@gmail.com';
    const registerPage = new RegisterPage(page);
    await registerPage.userRegister(userRegister.name, userRegister.lastname, randomEmail, userRegister.password);
});

Then('el sistema debe mostrar un mensaje de éxito indicando que el registro fue exitoso', async ({ page }) => {
    await expect(page.getByText('Your registration completed')).toBeVisible();
});