// Estado inicial cargado desde LocalStorage
let tareas = JSON.parse(localStorage.getItem('taskflow_tareas')) || [];
let filtroActual = 'todas';

// Referencias al DOM
const formTarea = document.getElementById('form-tarea');
const inputTitulo = document.getElementById('input-titulo');
const selectPrioridad = document.getElementById('select-prioridad');
const listaTareas = document.getElementById('lista-tareas');
const templateTarea = document.getElementById('template-tarea');
const botonesFiltro = document.querySelectorAll('.btn-filtro');

// Guardar en LocalStorage
function guardarTareas() {
  localStorage.setItem('taskflow_tareas', JSON.stringify(tareas));
}

// Actualizar panel de estadísticas en tiempo real
function actualizarEstadisticas() {
  const total = tareas.length;
  const completadas = tareas.filter(t => t.completada).length;
  const pendientes = total - completadas;

  document.getElementById('stat-total').textContent = total;
  document.getElementById('stat-completadas').textContent = completadas;
  document.getElementById('stat-pendientes').textContent = pendientes;
}

// Renderizado dinámico en el DOM usando <template>
function renderizarTareas() {
  listaTareas.innerHTML = '';

  const tareasFiltradas = tareas.filter(tarea => {
    if (filtroActual === 'pendientes') return !tarea.completada;
    if (filtroActual === 'completadas') return tarea.completada;
    return true;
  });

  tareasFiltradas.forEach(tarea => {
    const clon = templateTarea.content.cloneNode(true);
    const li = clon.querySelector('.tarea-item');
    const checkbox = clon.querySelector('.check-completar');
    const texto = clon.querySelector('.texto-tarea');
    const badge = clon.querySelector('.badge-prioridad');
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

// Crear nueva tarea
formTarea.addEventListener('submit', (e) => {
  e.preventDefault();
  const titulo = inputTitulo.value.trim();
  if (!titulo) return;

  // Estructura del objeto tarea
  const nuevaTarea = {
    id: Date.now(),
    titulo: titulo,
    prioridad: selectPrioridad.value,
    completada: false
  };

  tareas.push(nuevaTarea);
  guardarTareas();
  renderizarTareas();
  formTarea.reset();
  inputTitulo.focus();
});

// Configurar botones de filtro
botonesFiltro.forEach(btn => {
  btn.addEventListener('click', () => {
    botonesFiltro.forEach(b => b.classList.remove('bg-indigo-100', 'text-indigo-700'));
    btn.classList.add('bg-indigo-100', 'text-indigo-700');
    filtroActual = btn.dataset.filtro;
    renderizarTareas();
  });
});

// Carga inicial al abrir la app
renderizarTareas();