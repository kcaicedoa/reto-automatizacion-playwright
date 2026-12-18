# Reto de automatizacion con Playwright

Proyecto de automatizacion de pruebas E2E para [Demo Web Shop](https://demowebshop.tricentis.com/) usando Playwright, TypeScript y Playwright BDD con Cucumber.

## Escenarios cubiertos

- Registro exitoso de un nuevo usuario.
- Inicio de sesion y compra exitosa de un producto.

## Tecnologias

- Node.js
- Playwright Test
- Playwright BDD
- Cucumber
- TypeScript

## Requisitos

- Node.js 18 o superior.
- npm.
- Acceso a Internet para entrar a Demo Web Shop.
- Navegadores compatibles con Playwright.

## Instalacion

Desde la raiz del proyecto:

```powershell
npm install
npx playwright install
```

## Ejecucion de pruebas

Ejecuta todos los escenarios en Chromium, Firefox y WebKit:

```powershell
npm test
```

El script ejecuta primero `bddgen` para generar las pruebas de Playwright a partir de los archivos `.feature` y despues ejecuta `playwright test`.

Para ejecutar un navegador especifico:

```powershell
npx bddgen
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Para ejecutar un archivo de escenario:

```powershell
npx bddgen
npx playwright test src/features/register.feature
npx playwright test src/features/purchaseProcess.feature
```

La configuracion usa un unico worker, ejecuta las pruebas con navegador visible y desactiva el modo headless. En CI se permiten hasta dos reintentos por prueba y se fuerza la variable `CI=true`.

## Integracion continua con Azure Pipelines

El archivo `azure-pipelines.yml` configura la ejecucion automatica del proyecto al publicar cambios en la rama `main`.

El pipeline realiza los siguientes pasos:

- Obtiene el codigo fuente.
- Instala Node.js 26.x.
- Ejecuta `npm ci` para instalar las dependencias del proyecto.
- Instala Chromium, Firefox y WebKit con sus dependencias del sistema.
- Ejecuta `npm test`, que genera las pruebas BDD y las ejecuta en los tres navegadores configurados.
- Publica los resultados JUnit y los marca como obligatorios para el resultado de la tarea.
- Publica el reporte HTML como artefacto `playwright-report`.
- Publica capturas y trazas como artefacto `playwright-evidencias`.

Los resultados y artefactos se generan aunque alguna prueba falle, gracias a la condicion `succeededOrFailed()`.

Para ejecutar el pipeline se debe disponer de un agente autoalojado registrado en el pool `Default`.

## Reportes y evidencias

- Reporte HTML: `playwright-report/index.html`
- Evidencias y resultados fallidos: `test-results/`
- Las capturas se generan segun la configuracion de Playwright.

Para abrir el reporte despues de ejecutar las pruebas:

```powershell
npx playwright show-report
```

## Datos de prueba

Los datos se encuentran en `src/data/`:

- `userRegister.json`: datos usados para el registro de usuarios.
- `userInformation.json`: credenciales e informacion usada durante la compra.

El flujo de registro genera un correo aleatorio para evitar usar la misma direccion en cada ejecucion.

## Estructura del proyecto

```text
src/
  data/       Datos de registro y compra
  features/   Escenarios escritos en Gherkin
  pages/      Page Objects de la aplicacion bajo prueba
  steps/      Implementacion de los pasos de Cucumber
  tests/      Pruebas generadas por Playwright BDD
```

## Configuracion principal

El archivo `playwright.config.ts` configura:

- Navegadores Chromium, Firefox y WebKit.
- Escenarios ubicados en `src/features/**/*.feature`.
- Pasos ubicados en `src/steps/**/*.ts`.
- Reporte HTML.
- Capturas y trazas de Playwright.

## Comandos utiles

```powershell
# Generar las pruebas de Playwright desde los archivos .feature
npx bddgen

# Ejecutar todas las pruebas
npx playwright test

# Ejecutar una prueba con depuracion
npx playwright test --debug

# Listar las pruebas detectadas
npx playwright test --list

# Limpiar el reporte y los resultados anteriores
Remove-Item -Recurse -Force playwright-report, test-results
```
