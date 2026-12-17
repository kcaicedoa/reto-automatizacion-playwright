// Generated from: src\features\purchaseProcess.feature
import { test } from "playwright-bdd";

test.describe('Validar Proceso de Compra', () => {

  test('Compra exitosa de un producto', async ({ Given, When, Then, And, page }) => { 
    await Given('el usuario se encuentra en la página principal de la tienda', null, { page }); 
    await And('el usuario ha iniciado sesión con credenciales válidas', null, { page }); 
    await When('el usuario selecciona un producto y lo agrega al carrito de compras', null, { page }); 
    await And('el usuario procede al checkout y completa la información requerida', null, { page }); 
    await Then('el sistema debe mostrar un mensaje de éxito indicando que la compra fue exitosa', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\features\\purchaseProcess.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":2,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":3,"keywordType":"Context","textWithKeyword":"Given el usuario se encuentra en la página principal de la tienda","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"And el usuario ha iniciado sesión con credenciales válidas","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When el usuario selecciona un producto y lo agrega al carrito de compras","stepMatchArguments":[]},{"pwStepLine":10,"gherkinStepLine":6,"keywordType":"Action","textWithKeyword":"And el usuario procede al checkout y completa la información requerida","stepMatchArguments":[]},{"pwStepLine":11,"gherkinStepLine":7,"keywordType":"Outcome","textWithKeyword":"Then el sistema debe mostrar un mensaje de éxito indicando que la compra fue exitosa","stepMatchArguments":[]}]},
]; // bdd-data-end