# Herramientas del Ecosistema Backend y APIs

## 1. Axios
* **¿Qué es?** Es una librería cliente HTTP basada en promesas para JavaScript que funciona tanto en el navegador como en entornos Node.js.
* **¿Por qué se usa?** Aunque los navegadores modernos incluyen la API nativa `fetch`, Axios simplifica tareas repetitivas de ingeniería de red: transforma automáticamente las respuestas a JSON, rechaza promesas directamente ante códigos de error HTTP (`4xx` y `5xx`), permite configurar instancias base con cabeceras comunes, soporta cancelación de peticiones y ofrece **interceptores** para inyectar tokens de autenticación o registrar errores de forma global.

## 2. Postman
* **¿Qué es?** Es una plataforma colaborativa y cliente de pruebas para diseñar, documentar y testear APIs (REST, GraphQL, WebSockets).
* **¿Por qué se usa?** Permite enviar peticiones HTTP (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) con cabeceras, parámetros y cuerpos JSON personalizados sin necesidad de tener un frontend construido. Además, permite guardar colecciones de pruebas automatizadas para verificar tanto casos de éxito como respuestas de error (`400`, `404`, `500`).

## 3. Sentry
* **¿Qué es?** Es una plataforma de monitorización de aplicaciones y seguimiento de excepciones (*error tracking*) y rendimiento en tiempo real.
* **¿Por qué se usa?** En producción, los errores no ocurren delante del desarrollador. Sentry captura automáticamente las excepciones no controladas tanto en el backend (Node.js/Express) como en el frontend, registrando la traza completa (*stack trace*), el navegador o versión de Node, los parámetros de la petición y el contexto exacto del fallo para depurarlo antes de que afecte a más usuarios.

## 4. Swagger (OpenAPI)
* **¿Qué es?** Es un conjunto de herramientas de código abierto construido alrededor de la especificación **OpenAPI**, el estándar de la industria para describir APIs RESTful.
* **¿Por qué se usa?** Permite generar documentación interactiva directamente desde el código o desde un archivo YAML/JSON. Gracias a **Swagger UI**, cualquier desarrollador frontend o cliente externo puede explorar todos los endpoints disponibles, ver qué estructura exacta exige cada `req.body`, qué códigos HTTP devuelve y probar las peticiones directamente desde el navegador.