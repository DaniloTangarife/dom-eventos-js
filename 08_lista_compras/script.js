// 1. Seleccionar elementos
const entradaProducto = document.getElementById("entradaProducto");
const btnAgregar = document.getElementById("btnAgregar");
const listaCompras = document.getElementById("listaCompras");
const aviso = document.getElementById("aviso");
const mensajeVacio = document.getElementById("mensajeVacio");

// 2. Funciones auxiliares para el aviso
function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.hidden = false;
  entradaProducto.classList.add("error");
  entradaProducto.focus();
}

function ocultarAviso() {
  aviso.hidden = true;
  entradaProducto.classList.remove("error");
}

// 3. Función principal
function agregarProducto() {
  const texto = entradaProducto.value.trim();

  // Reto extra: no permitir productos vacíos
  if (texto === "") {
    mostrarAviso("Por favor, escribe un producto antes de agregarlo.");
    return;
  }

  ocultarAviso();
  mensajeVacio.classList.add("oculto");

  // Crear el <li> y agregarlo
  const li = document.createElement("li");
  li.textContent = texto;
  listaCompras.appendChild(li);

  // Limpiar input y devolver foco
  entradaProducto.value = "";
  entradaProducto.focus();
}

// 4. Eventos
btnAgregar.addEventListener("click", agregarProducto);

entradaProducto.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") agregarProducto();
});

entradaProducto.addEventListener("input", () => {
  if (!aviso.hidden) ocultarAviso();
});