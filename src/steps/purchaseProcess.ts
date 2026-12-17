import { createBdd } from "playwright-bdd";
import { PrincipalPage } from "../pages/principalPage";
import { LoginPage } from "../pages/LoginPage";
import { ProductPage } from "../pages/ProductPage";
import { ShoppingCartPage } from "../pages/ShoppingCartPage";
import { CheckoutPage } from "../pages/CheckoutPage";
import { expect } from "@playwright/test";
import usuario from "../data/userinformation.json"


const { Given,When, Then } = createBdd();


Given('el usuario se encuentra en la página principal de la tienda', async ({ page }) => {
    await page.goto('https://demowebshop.tricentis.com/');
});

Given('el usuario ha iniciado sesión con credenciales válidas', async ({ page }) => {
    const principalPage = new PrincipalPage(page);
    const loginPage = new LoginPage(page);
    await principalPage.clickLogin();
    await loginPage.fillCredentials(usuario.mail, usuario.password);
});

When('el usuario selecciona un producto y lo agrega al carrito de compras', async ({ page }) => {
    const productPage = new ProductPage(page);
    await productPage.openLaptop();
    await productPage.addToCart();
    await expect(page.getByText('The product has been added to your shopping cart')).toBeVisible();
});

When('el usuario procede al checkout y completa la información requerida', async ({ page }) => {
    const productPage = new ProductPage(page);
    const shoppingCartPage = new ShoppingCartPage(page);
    const checkoutPage = new CheckoutPage(page);
    await productPage.openShoppingCart();
    await shoppingCartPage.proceedToCheckout();
    await checkoutPage.completePurchase();
}); 

Then('el sistema debe mostrar un mensaje de éxito indicando que la compra fue exitosa', async ({ page }) => {
    await expect(page.getByText('Your order has been successfully processed!')).toBeVisible();
});
