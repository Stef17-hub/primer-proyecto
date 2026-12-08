# TaskFlow - Gestor de Tareas

Aplicación web interactiva para la gestión y organización de tareas diarias. Permite crear, clasificar por prioridad, completar, eliminar y filtrar tareas, manteniendo la persistencia de datos en el navegador y ofreciendo estadísticas en tiempo real en un diseño totalmente responsivo

## Enlace al proyecto desplegado
* **Demo en vivo (Vercel):** `https://primer-proyecto-alpha.vercel.app`
* **Repositorio:** [Stef17-hub/primer-proyecto](https://github.com/Stef17-hub/primer-proyecto)

---

## Características principales

* **Gestión completa de tareas (CRUD):** Creación de tareas mediante formulario validado, marcado de estado (completada/pendiente) y eliminación individual.
* **Sistema de prioridades:** Clasificación visual de tareas en niveles **Alta**, **Media** y **Baja** mediante etiquetas diferenciadas por color.
* **Filtros dinámicos:** Visualización segmentada para consultar **Todas**, **Pendientes** o **Completadas** sin recargar la página.
* **Estadísticas en tiempo real:** Panel lateral que recalcula automáticamente el total de tareas, las pendientes y las completadas ante cada acción.
* **Persistencia local:** Almacenamiento automático en `LocalStorage` para conservar los datos entre sesiones o recargas del navegador.
* **Diseño responsivo y animaciones:** Adaptación fluida a dispositivos móviles y pantallas de escritorio con transiciones suaves al añadir elementos.
* **Accesibilidad:** Navegación por teclado, foco automático tras crear tareas, uso de etiquetas `<label>` vinculadas y atributos `aria-label` / `aria-live`.

---

## Tecnologías y arquitectura

* **HTML5 Semántico:** Estructuración mediante etiquetas `<header>`, `<main>`, `<nav>`, `<aside>` y uso de `<template>` para la clonación limpia de nodos en el DOM.
* **CSS3 y Tailwind CSS:** Combinación de variables CSS (`:root`), Flexbox, Media Queries, animaciones con `@keyframes` y clases de utilidad de Tailwind CSS para el diseño responsivo y estados `:hover` / `:focus`.
* **JavaScript (ES6+):** Manipulación dinámica del DOM, manejo de eventos, filtrado de arreglos y serialización JSON para `LocalStorage`.
* **Control de versiones y despliegue:** Git y GitHub para el flujo de ramas y control de cambios, conectado a **Vercel** para despliegue continuo (CI/CD).

## Arquitectura Full-Stack y Backend (Node.js + Express)

TaskFlow evoluciona de una aplicación local con `LocalStorage` a una arquitectura cliente-servidor desacoplada:

### Estructura de carpetas
* **`/src/api/client.js`:** Capa de red del frontend que encapsula las peticiones `fetch` asíncronas y normaliza los errores HTTP.
* **`/server/src/config/env.js`:** Carga y validación *Fail-Fast* de variables de entorno mediante `dotenv` siguiendo la metodología **12-Factor App**.
* **`/server/src/index.js`:** Punto de entrada del servidor Express y pipeline de middlewares.
* **`/server/src/routes/task.routes.js`:** Capa de enrutamiento declarativo bajo el prefijo versionado `/api/v1/tasks`.
* **`/server/src/controllers/task.controller.js`:** Frontera de red encargada de la validación defensiva de entradas y emisión de códigos semánticos HTTP.
* **`/server/src/services/task.service.js`:** Lógica de negocio pura desacoplada del protocolo HTTP.

### Pipeline de Middlewares
1. **`cors()`:** Gestiona las cabeceras de Intercambio de Recursos de Origen Cruzado para permitir peticiones desde el origen del frontend.
2. **`express.json()`:** Parsea los flujos entrantes con cabecera `application/json` hacia `req.body`.
3. **`loggerAcademico`:** Middleware personalizado de auditoría que mide la latencia exacta en milisegundos (`performance.now()`) suscribiéndose al evento `'finish'` del stream de respuesta.
4. **Manejador global de errores `(err, req, res, next)`:** Intercepta excepciones propagadas desde los controladores, traduce errores de dominio (`NOT_FOUND` -> `404`, `DUPLICATE_TASK` -> `409`) y oculta detalles técnicos internos devolviendo un `500` genérico ante fallos no controlados.

### Ejemplos de interacción con la API REST

* **Listar todas las tareas (`200 OK`):**
  ```bash
  curl -X GET http://localhost:3000/api/v1/tasks

---

## Estructura del proyecto

```text
primer-proyecto/
├── index.html                        # Estructura semántica, filtros, buscador y plantilla <template>
├── styles.css                        # Variables CSS y ajustes visuales complementarios
├── app.js                            # Lógica CRUD, filtros combinados, validaciones y JSDoc
├── README.md                         # Documentación general del proyecto
└── docs/
    └── ai/                           # Documentación de prácticas con Inteligencia Artificial
        ├── comparativa-asistentes.md # Pruebas técnicas comparando ChatGPT y Claude
        ├── flujo-cursor.md           # Atajos, flujos de trabajo y configuración MCP en Cursor
        └── reflexiones.md            # Beneficios, riesgos y comparativa Cursor vs. Copilot