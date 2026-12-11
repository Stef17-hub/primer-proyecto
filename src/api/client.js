const esLocal =
  window.location.protocol === 'file:' ||
  window.location.hostname === '' ||
  window.location.hostname === 'localhost' ||
  window.location.hostname === '127.0.0.1';

const API_BASE_URL = esLocal
  ? 'http://localhost:3000/api/v1/tasks'
  : '/api/v1/tasks';

/**
 * Procesa la respuesta HTTP de fetch y extrae el mensaje de error del servidor si falla.
 * @param {Response} response - Objeto Response nativo de fetch.
 * @returns {Promise<any>} Datos parseados o null si es 204 No Content.
 */
async function manejarRespuesta(response) {
  if (response.status === 204) {
    return null;
  }

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || `Error HTTP ${response.status}`);
  }

  return data;
}

export async function fetchTareas() {
  const response = await fetch(API_BASE_URL);
  return manejarRespuesta(response);
}

export async function apiCrearTarea(nuevaTarea) {
  const response = await fetch(API_BASE_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(nuevaTarea)
  });
  return manejarRespuesta(response);
}

export async function apiActualizarTarea(id, cambios) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cambios)
  });
  return manejarRespuesta(response);
}

export async function apiEliminarTarea(id) {
  const response = await fetch(`${API_BASE_URL}/${id}`, {
    method: 'DELETE'
  });
  return manejarRespuesta(response);
}