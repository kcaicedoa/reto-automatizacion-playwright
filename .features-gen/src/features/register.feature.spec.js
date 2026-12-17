// Generated from: src\features\register.feature
import { test } from "playwright-bdd";

test.describe('Validar correcto funcionamiento del flujo de registro de usuario', () => {

  test('Registro exitoso de un nuevo usuario', async ({ Given, When, Then, page }) => { 
    await Given('el usuario se encuentra en la página de registro', null, { page }); 
    await When('el usuario ingresa información válida en todos los campos requeridos', null, { page }); 
    await Then('el sistema debe mostrar un mensaje de éxito indicando que el registro fue exitoso', null, { page }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\features\\register.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given el usuario se encuentra en la página de registro","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When el usuario ingresa información válida en todos los campos requeridos","stepMatchArguments":[]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then el sistema debe mostrar un mensaje de éxito indicando que el registro fue exitoso","stepMatchArguments":[]}]},
]; // bdd-data-end