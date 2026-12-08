const taskService = require('../services/task.service');

const PRIORIDADES_VALIDAS = ['alta', 'media', 'baja'];

/**
 * GET /api/v1/tasks - Recupera todas las tareas.
 */
const listarTareas = (req, res, next) => {
  try {
    const tareas = taskService.obtenerTodas();
    res.status(200).json(tareas);
  } catch (error) {
    next(error);
  }
};

/**
 * POST /api/v1/tasks - Valida el payload y crea una nueva tarea.
 */
const crearTarea = (req, res, next) => {
  try {
    const { titulo, prioridad } = req.body;

    // Validación estricta en la frontera de red
    if (!titulo || typeof titulo !== 'string' || titulo.trim().length < 3) {
      return res.status(400).json({
        error: 'El título es obligatorio, debe ser texto y tener al menos 3 caracteres.'
      });
    }

    if (!prioridad || !PRIORIDADES_VALIDAS.includes(prioridad)) {
      return res.status(400).json({
        error: 'La prioridad es obligatoria y debe ser: alta, media o baja.'
      });
    }

    const nuevaTarea = taskService.crearTarea({ titulo, prioridad });
    return res.status(201).json(nuevaTarea);
  } catch (error) {
    next(error);
  }
};

/**
 * PATCH /api/v1/tasks/:id - Modifica parcialmente título o estado de completado.
 */
const actualizarTarea = (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'El ID proporcionado no es un número válido.' });
    }

    const { titulo, completada } = req.body;

    if (titulo !== undefined && (typeof titulo !== 'string' || titulo.trim().length < 3)) {
      return res.status(400).json({
        error: 'Si envías un título nuevo, debe tener al menos 3 caracteres.'
      });
    }

    if (completada !== undefined && typeof completada !== 'boolean') {
      return res.status(400).json({
        error: 'El campo completada debe ser un valor booleano (true o false).'
      });
    }

    const tareaActualizada = taskService.actualizarTarea(id, { titulo, completada });
    return res.status(200).json(tareaActualizada);
  } catch (error) {
    next(error);
  }
};

/**
 * DELETE /api/v1/tasks/:id - Elimina un recurso por ID y devuelve 204 No Content.
 */
const eliminarTarea = (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      return res.status(400).json({ error: 'El ID proporcionado no es un número válido.' });
    }

    taskService.eliminarTarea(id);
    return res.status(204).send();
  } catch (error) {
    next(error);
  }
};

module.exports = {
  listarTareas,
  crearTarea,
  actualizarTarea,
  eliminarTarea
};