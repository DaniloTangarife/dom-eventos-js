// ==============================
// 1. ESTADO
// ==============================
let tareas = [];             // [{ id, nombre, prioridad, completada, fecha }]
let filtroActual = "todas";  // "todas" | "pendientes" | "completadas"
let siguienteId = 1;

// ==============================
// 2. ELEMENTOS DEL DOM
// ==============================
const inputTarea = document.getElementById("inputTarea");
const selectPrioridad = document.getElementById("selectPrioridad");
const btnAgregar = document.getElementById("btnAgregar");
const aviso = document.getElementById("aviso");

const contadorPendientes = document.getElementById("contadorPendientes");
const botonesFiltro = document.querySelectorAll(".filtro");

const listaTareas = document.getElementById("listaTareas");
const mensajeVacio = document.getElementById("mensajeVacio");

// ==============================
// 3. HELPERS
// ==============================
function formatearFecha(fecha) {
  return fecha.toLocaleString("es-CO", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}

// ==============================
// 4. RENDERIZADO
// ==============================
function renderizar() {
  const pendientes = tareas.filter(t => !t.completada).length;
  const completadas = tareas.length - pendientes;

  // Contador
  contadorPendientes.textContent =
    `${pendientes} pendiente${pendientes === 1 ? "" : "s"}`;

  // Contadores en botones de filtro
  document.querySelector('[data-filtro="todas"]').textContent =
    `Todas (${tareas.length})`;
  document.querySelector('[data-filtro="pendientes"]').textContent =
    `Pendientes (${pendientes})`;
  document.querySelector('[data-filtro="completadas"]').textContent =
    `Completadas (${completadas})`;

  // Filtrado
  let visibles = tareas;
  if (filtroActual === "pendientes")  visibles = tareas.filter(t => !t.completada);
  if (filtroActual === "completadas") visibles = tareas.filter(t =>  t.completada);

  // Lista
  listaTareas.innerHTML = "";

  if (visibles.length === 0) {
    mensajeVacio.hidden = false;
    mensajeVacio.textContent =
      filtroActual === "pendientes"  ? "No hay tareas pendientes."  :
      filtroActual === "completadas" ? "No hay tareas completadas." :
                                       "No hay tareas. ¡Agrega la primera!";
    return;
  }
  mensajeVacio.hidden = true;

  visibles.forEach(tarea => {
    listaTareas.appendChild(crearElementoTarea(tarea));
  });
}

function crearElementoTarea(tarea) {
  const li = document.createElement("li");
  li.className = "tarea-item";
  li.dataset.prioridad = tarea.prioridad;
  if (tarea.completada) li.classList.add("completada");

  // Nombre + badge
  const contenido = document.createElement("div");
  contenido.className = "tarea-contenido";

  const nombre = document.createElement("span");
  nombre.className = "tarea-nombre";
  nombre.textContent = tarea.nombre;

  const badge = document.createElement("span");
  badge.className = "prioridad-badge prioridad-" + tarea.prioridad;
  badge.textContent = tarea.prioridad;

  contenido.appendChild(nombre);
  contenido.appendChild(badge);

  // Info al hover
  const info = document.createElement("div");
  info.className = "tarea-info";
  info.textContent =
    `Creada: ${formatearFecha(tarea.fecha)} · ` +
    `Estado: ${tarea.completada ? "Completada" : "Pendiente"}`;

  // Acciones
  const acciones = document.createElement("div");
  acciones.className = "tarea-acciones";

  const btnCompletar = document.createElement("button");
  btnCompletar.className = "btn-accion btn-completar";
  btnCompletar.textContent = tarea.completada ? "Reabrir" : "Completar";
  btnCompletar.addEventListener("click", () => toggleCompletada(tarea.id));

  const btnEliminar = document.createElement("button");
  btnEliminar.className = "btn-accion btn-eliminar";
  btnEliminar.textContent = "Eliminar";
  btnEliminar.addEventListener("click", () => eliminarTarea(tarea.id));

  acciones.appendChild(btnCompletar);
  acciones.appendChild(btnEliminar);

  // Ensamblar
  li.appendChild(contenido);
  li.appendChild(info);
  li.appendChild(acciones);

  return li;
}

// ==============================
// 5. ACCIONES
// ==============================
function agregarTarea() {
  const nombre = inputTarea.value.trim();

  if (nombre === "") {
    aviso.textContent = "Escribe un nombre para la tarea.";
    aviso.hidden = false;
    inputTarea.classList.add("error");
    inputTarea.focus();
    return;
  }

  aviso.hidden = true;
  inputTarea.classList.remove("error");

  tareas.push({
    id: siguienteId++,
    nombre,
    prioridad: selectPrioridad.value,
    completada: false,
    fecha: new Date()
  });

  inputTarea.value = "";
  inputTarea.focus();

  renderizar();
}

function toggleCompletada(id) {
  const tarea = tareas.find(t => t.id === id);
  if (!tarea) return;
  tarea.completada = !tarea.completada;
  renderizar();
}

function eliminarTarea(id) {
  tareas = tareas.filter(t => t.id !== id);
  renderizar();
}

function cambiarFiltro(nuevoFiltro) {
  filtroActual = nuevoFiltro;
  botonesFiltro.forEach(btn => {
    btn.classList.toggle("activo", btn.dataset.filtro === nuevoFiltro);
  });
  renderizar();
}

// ==============================
// 6. EVENTOS
// ==============================
btnAgregar.addEventListener("click", agregarTarea);

inputTarea.addEventListener("keydown", (e) => {
  if (e.key === "Enter") agregarTarea();
});

inputTarea.addEventListener("input", () => {
  if (!aviso.hidden) {
    aviso.hidden = true;
    inputTarea.classList.remove("error");
  }
});

botonesFiltro.forEach(btn => {
  btn.addEventListener("click", () => cambiarFiltro(btn.dataset.filtro));
});

// ==============================
// 7. RENDER INICIAL
// ==============================
renderizar();