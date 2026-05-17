# Suite de pruebas Cypress

En esta suite de pruebas se usa cypress, haciendo las pruebas en el sitio web de OpenCart Demo, una web que simula una página web de compras que al ser una demo no implica un peligro real. La página web original está protegida contra bots, así que es complicado hacer la suite de pruebas con la paǵina web original.

En este caso, y para tocar algo útil como docker, se correrá la página web en local usando un contenedor.


<!-- Espero que funcione, si no, tocará hacer de nuevo la suite de pruebas con otra página web -->

## Conifguración del Docker

1. Verificar tener instalado Docker y Docker Compose

    ```shell
        # Version de docker-compose
        docker-compose -v
    ```
    > Si no están instalados, ir a [La página de instalación para windows](https://docs.docker.com/desktop/setup/install/windows-install/), en linux puedes usar tu administrador de paquetes.
2. Levantar la base de datos y la página web de opencart, estos comandos deben ser ejecutados:

    ```shell
        # Limpia todo lo anterior
        docker-compose down -v

        # Levanta de nuevo
        docker-compose up -d

        # Mira los logs de opencart en tiempo real (opcional en caso de que no funcione la base de datos)
        # docker-compose logs -f opencart
    ```

3. Iremos a ```http://localhost:8080/install``` para realizar la configuración de la base de datos con los siguientes datos:
   1. Hostname: ```db```
   2. Username: ```opencart```
   3. Password: ```opencartpass```
   4. Database: ```opencart```

   Puedes poner las credenciales de adminsitrador como desees.
   
   Una vez hayamos guardado, hay que esperar a que termine de instalarse.
4. Una vez finalizada la instalación, podremos ir al panel de administrador y hacer las recomendaciones de seguridad, aunque esto último es opcional, dado que es un entorno local.

## Configuración de Cypress

1. Abrir una terminal en la carpeta Verificar tener instalado npm y npx:

    ```shell
        npm -v
        npx -v
    ```

2. Ejecutar cypress desde la carpeta de cypress:

    ```shell
        # Dirigirnos a la carpeta de cypress
        cd 03_Herramientas/Cypress

        # Iniciar la interfaz de cypress
        npx cypress open
    ```
