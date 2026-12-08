// Persistencia simulada en memoria RAM del servidor
let tasks = [
  {
    id: 1,
    titulo: 'Configurar arquitectura por capas en Express',
    prioridad: 'alta',
    completada: false
  }
];

/**
 * Devuelve todas las tareas almacenadas en memoria.
 * @returns {Array<Object>} Lista completa de tareas.
 */
const obtenerTodas = () => {
  return tasks;
};

/**
 * Crea una nueva tarea y la añade al arreglo en memoria.
 * @param {Object} data - Datos limpios enviados desde el controlador.
 * @returns {Object} La tarea recién creada.
 */
const crearTarea = ({ titulo, prioridad }) => {
  const duplicada = tasks.some(
    t => t.titulo.toLowerCase() === titulo.trim().toLowerCase()
  );

  if (duplicada) {
    throw new Error('DUPLICATE_TASK');
  }

  const nuevaTarea = {
    id: Date.now(),
    titulo: titulo.trim(),
    prioridad,
    completada: false
  };

  tasks.push(nuevaTarea);
  return nuevaTarea;
};

/**
 * Actualiza parcialmente una tarea existente (estado completada o título).
 * @param {number} id - Identificador numérico de la tarea.
 * @param {Object} cambios - Campos a modificar.
 * @returns {Object} La tarea actualizada.
 */
const actualizarTarea = (id, cambios) => {
  const indice = tasks.findIndex(t => t.id === id);

  if (indice === -1) {
    throw new Error('NOT_FOUND');
  }

  tasks[indice] = {
    ...tasks[indice],
    ...(cambios.titulo !== undefined && { titulo: cambios.titulo.trim() }),
    ...(cambios.completada !== undefined && { completada: cambios.completada })
  };

  return tasks[indice];
};

/**
 * Elimina una tarea por su ID. Lanza error si no existe.
 * @param {number} id - Identificador numérico de la tarea.
 * @returns {void}
 */
const eliminarTarea = (id) => {
  const existe = tasks.some(t => t.id === id);

  if (!existe) {
    throw new Error('NOT_FOUND');
  }

  tasks = tasks.filter(t => t.id !== id);
};

module.exports = {
  obtenerTodas,
  crearTarea,
  actualizarTarea,
  eliminarTarea
};