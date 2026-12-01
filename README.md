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

---

## Estructura del proyecto

```text
primer-proyecto/
├── index.html      # Estructura semántica, formulario, panel lateral y template HTML
├── styles.css      # Variables CSS, media queries y animaciones personalizadas
├── app.js          # Lógica de negocio, renderizado dinámico, filtros y LocalStorage
└── README.md       # Documentación técnica del proyecto