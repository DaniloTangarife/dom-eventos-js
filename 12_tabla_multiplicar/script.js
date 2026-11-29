// 1. Seleccionar elementos
const inputNumero = document.getElementById("inputNumero");
const btnGenerar = document.getElementById("btnGenerar");
const aviso = document.getElementById("aviso");
const mensajeVacio = document.getElementById("mensajeVacio");
const tabla = document.getElementById("tablaMultiplicar");
const cuerpoTabla = document.getElementById("cuerpoTabla");

// 2. Auxiliares para el aviso
function mostrarAviso(texto) {
  aviso.textContent = texto;
  aviso.hidden = false;
  inputNumero.classList.add("error");
  inputNumero.focus();
}

function ocultarAviso() {
  aviso.hidden = true;
  inputNumero.classList.remove("error");
}

// 3. Función principal
function generarTabla() {
  // a) Leer y convertir
  const numero = parseFloat(inputNumero.value);

  // b) Validar
  if (isNaN(numero)) {
    mostrarAviso("Por favor, escribe un número antes de generar la tabla.");
    return;
  }

  // c) Limpiar estado anterior
  ocultarAviso();
  mensajeVacio.hidden = true;
  cuerpoTabla.innerHTML = "";   // borra las filas de la tabla anterior

  // d) Generar las 10 filas
  for (let i = 1; i <= 10; i++) {
    const resultado = numero * i;

    const fila = document.createElement("tr");
    const celdaOperacion = document.createElement("td");
    const celdaResultado = document.createElement("td");

    celdaOperacion.textContent = `${numero} × ${i}`;
    celdaResultado.textContent = resultado;

    fila.appendChild(celdaOperacion);
    fila.appendChild(celdaResultado);

    cuerpoTabla.appendChild(fila);
  }

  // e) Mostrar la tabla y devolver foco
  tabla.hidden = false;
  inputNumero.focus();
}

// 4. Eventos
btnGenerar.addEventListener("click", generarTabla);

inputNumero.addEventListener("keydown", (evento) => {
  if (evento.key === "Enter") generarTabla();
});

inputNumero.addEventListener("input", () => {
  if (!aviso.hidden) ocultarAviso();
});