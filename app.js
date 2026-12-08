import {
  fetchTareas,
  apiCrearTarea,
  apiActualizarTarea,
  apiEliminarTarea
} from './src/api/client.js';

// Estado en memoria sincronizado con el servidor
let tareas = [];
let filtroActual = 'todas';
let textoBusqueda = '';
let prioridadFiltro = 'todas';

// Referencias al DOM
const formTarea = document.getElementById('form-tarea');
const inputTitulo = document.getElementById('input-titulo');
const selectPrioridad = document.getElementById('select-prioridad');
const listaTareas = document.getElementById('lista-tareas');
const templateTarea = document.getElementById('template-tarea');
const botonesFiltro = document.querySelectorAll('.btn-filtro');
const statTotal = document.getElementById('stat-total');
const statCompletadas = document.getElementById('stat-completadas');
const statPendientes = document.getElementById('stat-pendientes');
const inputBusqueda = document.getElementById('input-busqueda');
const filtroPrioridad = document.getElementById('filtro-prioridad');

// Referencias a los estados visuales de red
const estadoCarga = document.getElementById('estado-carga');
const estadoError = document.getElementById('estado-error');
const mensajeError = document.getElementById('mensaje-error');
const btnReintentar = document.getElementById('btn-reintentar');

/**
 * Muestra u oculta el indicador visual de carga durante peticiones de red.
 * @param {boolean} cargando
 */
function setCargando(cargando) {
  estadoCarga.classList.toggle('hidden', !cargando);
}

/**
 * Muestra un banner de error descriptivo en la interfaz.
 * @param {string} texto
 */
function mostrarError(texto) {
  mensajeError.textContent = texto;
  estadoError.classList.remove('hidden');
}

/**
 * Oculta el banner de error.
 */
function ocultarError() {
  estadoError.classList.add('hidden');
  mensajeError.textContent = '';
}

/**
 * Recalcula el panel de estadísticas en tiempo real.
 */
function actualizarEstadisticas() {
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = total - completadas;

  statTotal.textContent = total;
  statCompletadas.textContent = completadas;
  statPendientes.textContent = pendientes;
}

/**
 * Renderiza la lista de tareas aplicando los filtros activos.
 */
function renderizarTareas() {
  listaTareas.innerHTML = '';

  const tareasFiltradas = tareas.filter(tarea => {
    const coincideEstado =
      filtroActual === 'pendientes' ? !tarea.completada :
      filtroActual === 'completadas' ? tarea.completada : true;

    const coincidePrioridad =
      prioridadFiltro === 'todas' || tarea.prioridad === prioridadFiltro;

    const coincideTexto =
      tarea.titulo.toLowerCase().includes(textoBusqueda.toLowerCase());

    return coincideEstado && coincidePrioridad && coincideTexto;
  });

  if (tareasFiltradas.length === 0 && estadoCarga.classList.contains('hidden')) {
    listaTareas.innerHTML = `
      <li class="text-center py-6 text-slate-400 text-sm">
        No hay tareas que coincidan con los filtros actuales.
      </li>
    `;
    actualizarEstadisticas();
    return;
  }

  tareasFiltradas.forEach(tarea => {
    const clon = templateTarea.content.cloneNode(true);
    const checkbox = clon.querySelector('.check-completar');
    const texto = clon.querySelector('.texto-tarea');
    const badge = clon.querySelector('.badge-prioridad');
    const btnEditar = clon.querySelector('.btn-editar');
    const btnEliminar = clon.querySelector('.btn-eliminar');

    texto.textContent = tarea.titulo;
    checkbox.checked = tarea.completada;

    if (tarea.completada) {
      texto.classList.add('line-through', 'text-slate-400');
    }

    // Estilos según prioridad
    const coloresPrioridad = {
      alta: 'bg-rose-100 text-rose-700',
      media: 'bg-amber-100 text-amber-700',
      baja: 'bg-emerald-100 text-emerald-700'
    };
    badge.textContent = tarea.prioridad.toUpperCase();
    badge.className += ` ${coloresPrioridad[tarea.prioridad]}`;

    // Evento PATCH: Completar / desmarcar tarea en el servidor
    checkbox.addEventListener('change', async () => {
      ocultarError();
      try {
        const actualizada = await apiActualizarTarea(tarea.id, {
          completada: checkbox.checked
        });
        tareas = tareas.map(t => (t.id === tarea.id ? actualizada : t));
        renderizarTareas();
      } catch (error) {
        checkbox.checked = !checkbox.checked; // Revertimos el check si falla la red
        mostrarError(`No se pudo actualizar la tarea: ${error.message}`);
      }
    });

    // Evento PATCH: Editar título en el servidor
    btnEditar.addEventListener('click', async () => {
      const nuevoTitulo = prompt('Edita el título de la tarea:', tarea.titulo);
      if (nuevoTitulo === null) return;

      const tituloLimpio = nuevoTitulo.trim();
      if (tituloLimpio.length < 3) {
        mostrarError('El título debe tener al menos 3 caracteres.');
        return;
      }

      ocultarError();
      try {
        const actualizada = await apiActualizarTarea(tarea.id, {
          titulo: tituloLimpio
        });
        tareas = tareas.map(t => (t.id === tarea.id ? actualizada : t));
        renderizarTareas();
      } catch (error) {
        mostrarError(`No se pudo editar la tarea: ${error.message}`);
      }
    });

    // Evento DELETE: Eliminar tarea en el servidor
    btnEliminar.addEventListener('click', async () => {
      ocultarError();
      try {
        await apiEliminarTarea(tarea.id);
        tareas = tareas.filter(t => t.id !== tarea.id);
        renderizarTareas();
      } catch (error) {
        mostrarError(`Error al eliminar la tarea: ${error.message}`);
      }
    });

    listaTareas.appendChild(clon);
  });

  actualizarEstadisticas();
}

/**
 * Carga inicial de tareas desde el backend gestionando estados de carga y error.
 */
async function cargarTareasIniciales() {
  ocultarError();
  setCargando(true);
  try {
    tareas = await fetchTareas();
    renderizarTareas();
  } catch (error) {
    mostrarError(
      'No se pudo conectar con el servidor backend (verifica que Node.js esté ejecutándose en el puerto 3000).'
    );
  } finally {
    setCargando(false);
  }
}

// Evento POST: Crear nueva tarea
formTarea.addEventListener('submit', async (e) => {
  e.preventDefault();
  ocultarError();

  const titulo = inputTitulo.value.trim();
    // 1. Validación de longitud mínima
  if (titulo.length < 3) {
    mostrarError('El título de la tarea debe tener al menos 3 caracteres.');
    inputTitulo.focus();
    return;
  }

  const btnSubmit = formTarea.querySelector('button[type="submit"]');
  btnSubmit.disabled = true;

  try {
    const creada = await apiCrearTarea({
      titulo,
      prioridad: selectPrioridad.value
    });
    tareas.push(creada);
    renderizarTareas();
    formTarea.reset();
    inputTitulo.focus();
  } catch (error) {
    mostrarError(error.message);
  } finally {
    btnSubmit.disabled = false;
  }
});

// Filtros locales en UI
botonesFiltro.forEach(btn => {
  btn.addEventListener('click', () => {
    botonesFiltro.forEach(b => b.classList.remove('bg-indigo-100', 'text-indigo-700'));
    btn.classList.add('bg-indigo-100', 'text-indigo-700');
    filtroActual = btn.dataset.filtro;
    renderizarTareas();
  });
});

// Evento de búsqueda en tiempo real
inputBusqueda.addEventListener('input', (e) => {
  textoBusqueda = e.target.value.trim();
  renderizarTareas();
});

// Evento de filtro por prioridad
filtroPrioridad.addEventListener('change', (e) => {
  prioridadFiltro = e.target.value;
  renderizarTareas();
});

btnReintentar.addEventListener('click', cargarTareasIniciales);

// Inicio de la aplicación
cargarTareasIniciales();