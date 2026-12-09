const config = require('./config/env'); // Valida .env antes de levantar nada
const express = require('express');
const cors = require('cors');
const taskRoutes = require('./routes/task.routes');

const app = express();

// 1. Middlewares globales de seguridad y parseo
app.use(cors());
app.use(express.json());

// 2. Middleware personalizado de auditoría y métricas de latencia
const loggerAcademico = (req, res, next) => {
  const inicio = performance.now();

  res.on('finish', () => {
    const duracion = performance.now() - inicio;
    console.log(
      `[${new Date().toISOString()}] [${req.method}] ${req.originalUrl} -> Estado: ${res.statusCode} (${duracion.toFixed(2)} ms)`
    );
  });

  next();
};

app.use(loggerAcademico);

// 3. Montaje de rutas versionadas
app.use('/api/v1/tasks', taskRoutes);

// Ruta de control para endpoints inexistentes (404)
app.use((req, res) => {
  res.status(404).json({ error: `La ruta ${req.originalUrl} no existe en esta API.` });
});

// 4. Middleware global de manejo de excepciones (siempre con 4 parámetros: err, req, res, next)
app.use((err, req, res, next) => {
  if (err.message === 'NOT_FOUND') {
    return res.status(404).json({
      error: 'El recurso solicitado no existe.'
    });
  }

  if (err.message === 'DUPLICATE_TASK') {
    return res.status(409).json({
      error: 'Ya existe una tarea con ese mismo título.'
    });
  }

  // Error de sintaxis si el cliente envía un JSON mal formado
  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({
      error: 'El cuerpo de la petición contiene un JSON inválido.'
    });
  }

  // Cualquier error inesperado se registra en consola pero NO se filtra al cliente
  console.error('[ERROR NO CONTROLADO]:', err);
  return res.status(500).json({
    error: 'Error interno del servidor. Inténtalo de nuevo más tarde.'
  });
});

// Arranque del proceso demonio solo en local (fuera de Vercel)
if (!process.env.VERCEL) {
  app.listen(config.port, () => {
    console.log(`Servidor TaskFlow ejecutándose en http://localhost:${config.port} [Entorno: ${config.nodeEnv}]`);
  });
}

// Exportamos la app para que Vercel la ejecute como Serverless Function
module.exports = app;