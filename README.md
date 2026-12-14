# TaskFlow - Gestor de Tareas

Aplicación web interactiva de arquitectura desacoplada para la gestión, priorización y seguimiento de tareas diarias. Combina una interfaz rápida y responsiva en JavaScript moderno con persistencia local en el navegador y una API REST desarrollada en Node.js y Express, ofreciendo estadísticas actualizadas en tiempo real y una experiencia accesible desde cualquier dispositivo.

## Enlace al proyecto desplegado
* **Demo en vivo (Vercel):** [https://primer-proyecto-alpha.vercel.app](https://primer-proyecto-alpha.vercel.app)
* **Repositorio oficial (GitHub):** [Stef17-hub/primer-proyecto](https://github.com/Stef17-hub/primer-proyecto)

---

## Características principales

* **Gestión completa de tareas (CRUD):** Creación de tareas mediante formulario validado, edición de estado (pendiente/completada) y eliminación individual con actualización inmediata de la vista.
* **Sistema de prioridades:** Clasificación visual en tres niveles (**Alta**, **Media** y **Baja**) mediante etiquetas diferenciadas por color para facilitar la organización diaria.
* **Filtros dinámicos en tiempo real:** Vista segmentada para alternar entre **Todas**, **Pendientes** o **Completadas** sin necesidad de recargar la página.
* **Panel de estadísticas en vivo:** Cálculo automático del total de tareas registradas, tareas pendientes, completadas y porcentaje de avance ante cada interacción.
* **Persistencia híbrida (`LocalStorage` + API REST):** Almacenamiento automático en `LocalStorage` para conservar los datos entre sesiones y capa cliente modular (`src/api/client.js`) diseñada para sincronizar operaciones con el servidor backend.
* **Diseño responsivo y animaciones:** Adaptación fluida a pantallas móviles, tabletas y escritorio mediante CSS moderno, acompañado de transiciones suaves al añadir o completar elementos.
* **Accesibilidad y usabilidad:** Soporte de navegación por teclado, asignación automática de foco en el campo principal tras crear una tarea y uso de etiquetas `<label>` semánticas.

---

## Arquitectura y flujo de datos

El proyecto está organizado en dos capas independientes dentro del mismo repositorio:

1. **Capa Frontend (Raíz del proyecto):** Construida con HTML5, CSS3 y JavaScript (ES6+) sin dependencias de frameworks pesados. `app.js` gestiona los eventos del DOM, el renderizado de tarjetas, los filtros y el almacenamiento en `LocalStorage`, delegando las peticiones de red al módulo `src/api/client.js`.
2. **Capa Backend (`server/`):** Servidor HTTP construido con Node.js y Express que expone los endpoints de la API REST, gestiona las reglas de negocio y lee la configuración sensible desde variables de entorno (`.env`).

---

## Tecnologías utilizadas

* **Frontend:** HTML5 semántico, CSS3 (Flexbox/Grid, variables CSS y animaciones) y JavaScript (ES6+ / Fetch API).
* **Backend:** Node.js, Express y `dotenv` para gestión de variables de entorno.
* **Despliegue e infraestructura:** Vercel (`vercel.json`) con integración continua desde GitHub.
* **Control de versiones y documentación:** Git, GitHub y Markdown (`docs/`).

---

## Estructura del proyecto

```text
primer-proyecto/
├── index.html              # Estructura HTML principal y accesible
├── styles.css              # Hoja de estilos responsivos, temas y animaciones
├── app.js                  # Lógica de interfaz, manejo de estado, filtros y DOM
├── vercel.json             # Configuración de rutas y despliegue en Vercel
├── src/
│   └── api/
│       └── client.js       # Cliente HTTP encargado de consumir la API del servidor
├── server/                 # Servidor Backend (API REST)
│   ├── package.json        # Dependencias y scripts de ejecución del backend
│   ├── .env                # Variables de entorno locales (excluido en .gitignore)
│   └── src/                # Punto de entrada, rutas, controladores y lógica API
├── docs/
│   ├── backend-api.md      # Documentación técnica de endpoints y contratos API
│   └── ai/                 # Notas de diseño y prompts de apoyo al desarrollo
└── README.md               # Documentación general del proyecto
```

---

## Requisitos previos

Para ejecutar este proyecto en tu entorno local necesitarás tener instalado:

* **Node.js** (versión 18 o superior recomendada) y **npm**.
* **Git** (opcional, si deseas clonar el repositorio desde la terminal).
* Un navegador web moderno (Chrome, Edge, Firefox o Safari).

---

## Descargar el repositorio

Puedes obtener una copia completa del código fuente mediante cualquiera de estas opciones:

* **Opción 1 — Clonar con Git (recomendado):**
  ```bash
  git clone [https://github.com/Stef17-hub/primer-proyecto.git](https://github.com/Stef17-hub/primer-proyecto.git)
  cd primer-proyecto
  ```

* **Opción 2 — Clonar con GitHub CLI:**
  ```bash
  gh repo clone Stef17-hub/primer-proyecto
  cd primer-proyecto
  ```

* **Opción 3 — Descarga directa en formato ZIP:**
  1. Entra en [https://github.com/Stef17-hub/primer-proyecto](https://github.com/Stef17-hub/primer-proyecto).
  2. Pulsa el botón verde **Code** y selecciona **Download ZIP**.
  3. Extrae el contenido en tu equipo y abre la carpeta `primer-proyecto` en tu editor de código.

---

## Ejecución en local

Dado que el backend y el frontend operan de forma desacoplada, sigue estos pasos para levantar ambos servicios en local:

1. **Configurar e iniciar el servidor Backend (`server/`):**
   *(El archivo `package.json` se encuentra dentro de la carpeta `server/`, no en la raíz).*
   ```bash
   cd server
   npm install
   ```
   Asegúrate de contar con un archivo `.env` dentro de `server/` con las variables necesarias (por ejemplo, `PORT=3000`) y arranca el servidor en modo desarrollo:
   ```bash
   npm run dev
   ```

2. **Iniciar el Frontend:**
   Abre una segunda terminal en la carpeta raíz `primer-proyecto/` y levanta un servidor estático local:
   ```bash
   npx serve .
   ```
   *(Alternativamente, si utilizas Visual Studio Code, haz clic derecho sobre `index.html` y selecciona **Open with Live Server**).*

---

## Despliegue en Vercel

La aplicación está publicada en producción en [https://primer-proyecto-alpha.vercel.app](https://primer-proyecto-alpha.vercel.app) y cuenta con el archivo `vercel.json` en la raíz para gestionar el enrutamiento y comportamiento en la plataforma.

* **Frontend:** Se despliega directamente desde la raíz del repositorio (`./`) como sitio estático sin paso de compilación (*build*), sirviendo `index.html`, `styles.css`, `app.js` y `src/api/client.js` con despliegue automático tras cada `git push` a la rama principal.
* **Backend (`server/`):** Para desplegar la API en Vercel, se configura un proyecto independiente apuntando al **Root Directory** `server` y se registran las variables de entorno de `server/.env` en el apartado **Settings → Environment Variables** del panel de Vercel.

---

## Documentación adicional

* **Especificación de la API REST:** Consulta [`docs/backend-api.md`](./docs/backend-api.md) para ver el detalle de rutas, métodos HTTP y respuestas del servidor.
* **Registro de desarrollo:** Consulta [`docs/ai/`](./docs/ai/) para revisar las notas técnicas del proceso de construcción.