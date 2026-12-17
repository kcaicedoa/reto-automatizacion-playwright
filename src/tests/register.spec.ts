import {test , expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { PrincipalPage } from '../pages/principalPage';

test('Prueba Regitro usuario', async({page}) => {
    const registerPage = new RegisterPage(page);
    const principalPage = new PrincipalPage(page);
    const randomEmail = 'choucairprueba' + Math.floor(Math.random() * 1000000) + '@gmail.com';
    await page.goto('https://demowebshop.tricentis.com/')
    await principalPage.clickRegister();
    await registerPage.userRegister('Juan', 'Perez', randomEmail, '123456');
    await expect(page.getByText('Your registration completed')).toBeVisible();
});

