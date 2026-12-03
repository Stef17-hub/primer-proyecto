// Estado inicial cargado desde LocalStorage
let tareas = JSON.parse(localStorage.getItem('taskflow_tareas')) || [];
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

/**
 * Guarda el arreglo actual de tareas en el almacenamiento local del navegador.
 * @param {Array<Object>} listaTareas - Arreglo de objetos tarea a persistir.
 * @returns {boolean} True si se guardó correctamente, false si hubo un error.
 */
function guardarTareas(listaTareas = tareas) {
  try {
    localStorage.setItem('taskflow_tareas', JSON.stringify(listaTareas));
    return true;
  } catch (error) {
    console.error('Error al guardar en LocalStorage:', error);
    return false;
  }
}

/**
 * Recalcula el total, las completadas y las pendientes a partir de `tareas`
 * y actualiza el panel de estadísticas con esos tres valores.
 * @returns {void}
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
 * Filtra el arreglo global de tareas según el estado activo, la prioridad y el texto
 * buscado, clona la plantilla HTML por cada coincidencia y actualiza el DOM.
 * @returns {void}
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

    // Evento completar tarea
    checkbox.addEventListener('change', () => {
      tarea.completada = checkbox.checked;
      guardarTareas();
      renderizarTareas();
    });

    // Evento editar tarea
    btnEditar.addEventListener('click', () => {
      const nuevoTitulo = prompt('Edita el título de la tarea:', tarea.titulo);
      if (nuevoTitulo === null) return;

      const tituloLimpio = nuevoTitulo.trim();
      if (tituloLimpio.length < 3) {
        alert('El título debe tener al menos 3 caracteres.');
        return;
      }

      tarea.titulo = tituloLimpio;
      guardarTareas();
      renderizarTareas();
    });

    // Evento eliminar tarea
    btnEliminar.addEventListener('click', () => {
      tareas = tareas.filter(t => t.id !== tarea.id);
      guardarTareas();
      renderizarTareas();
    });

    listaTareas.appendChild(clon);
  });

  actualizarEstadisticas();
}

/**
 * Valida los datos del formulario, evita duplicados o textos demasiado cortos,
 * crea el objeto tarea y actualiza la persistencia y la vista.
 * @param {SubmitEvent} e - Evento de envío del formulario.
 * @returns {void}
 */
formTarea.addEventListener('submit', (e) => {
  e.preventDefault();
  const titulo = inputTitulo.value.trim();

  // 1. Validación de longitud mínima
  if (titulo.length < 3) {
    alert('El título de la tarea debe tener al menos 3 caracteres.');
    inputTitulo.focus();
    return;
  }

  // 2. Validación de duplicados (insensible a mayúsculas/minúsculas)
  const yaExiste = tareas.some(
    t => t.titulo.toLowerCase() === titulo.toLowerCase()
  );
  if (yaExiste) {
    alert('Ya existe una tarea registrada con ese nombre.');
    inputTitulo.select();
    return;
  }

  // 3. Validación de prioridad permitida
  const prioridadesValidas = ['alta', 'media', 'baja'];
  const prioridadSeleccionada = prioridadesValidas.includes(selectPrioridad.value)
    ? selectPrioridad.value
    : 'media';

  // Estructura del objeto tarea
  const nuevaTarea = {
    id: Date.now(),
    titulo: titulo,
    prioridad: prioridadSeleccionada,
    completada: false
  };

  tareas.push(nuevaTarea);
  guardarTareas();
  renderizarTareas();
  formTarea.reset();
  inputTitulo.focus();
});

// Configurar botones de filtro por estado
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

// Carga inicial al abrir la app
renderizarTareas();