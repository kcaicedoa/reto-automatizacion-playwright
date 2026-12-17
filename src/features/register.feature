Feature: Validar correcto funcionamiento del flujo de registro de usuario

  Scenario: Registro exitoso de un nuevo usuario
    Given el usuario se encuentra en la página de registro
    When el usuario ingresa información válida en todos los campos requeridos
    Then el sistema debe mostrar un mensaje de éxito indicando que el registro fue exitoso

