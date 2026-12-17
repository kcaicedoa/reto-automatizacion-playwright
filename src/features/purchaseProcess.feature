Feature: Validar Proceso de Compra
    Scenario: Compra exitosa de un producto
        Given el usuario se encuentra en la página principal de la tienda
        And el usuario ha iniciado sesión con credenciales válidas
        When el usuario selecciona un producto y lo agrega al carrito de compras
        And el usuario procede al checkout y completa la información requerida
        Then el sistema debe mostrar un mensaje de éxito indicando que la compra fue exitosa