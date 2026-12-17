import { expect, test } from '@playwright/test';
import { CheckoutPage } from '../pages/CheckoutPage';
import { LoginPage } from '../pages/LoginPage';
import { PrincipalPage } from '../pages/principalPage';
import { ProductPage } from '../pages/ProductPage';
import { ShoppingCartPage } from '../pages/ShoppingCartPage';



test('completar proceso de compra en Demo Web Shop', async ({ page }) => {
    const correo = 'kevinprueba@gmail.com';
    const contrasena = 'Prueba123##';

    const principalPage = new PrincipalPage(page, correo);
    const loginPage = new LoginPage(page);
    const productPage = new ProductPage(page);
    const shoppingCartPage = new ShoppingCartPage(page);
    const checkoutPage = new CheckoutPage(page);



    await page.goto('https://demowebshop.tricentis.com/');
    await principalPage.clickLogin();
    await loginPage.fillCredentials(correo, contrasena);
    await productPage.openLaptop();
    await productPage.addToCart();
    await productPage.openShoppingCart();
    await expect(shoppingCartPage.productInCart).toBeVisible();
    await shoppingCartPage.proceedToCheckout();
    await checkoutPage.completePurchase();
    await expect(page.getByText('Your order has been successfully processed!')).toBeVisible();
});
