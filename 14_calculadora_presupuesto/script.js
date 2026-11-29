// ==============================
// 1. ESTADO
// ==============================
let presupuestoInicial = 0;
let gastos = [];   // [{ nombre, valor }, ...]

// ==============================
// 2. ELEMENTOS DEL DOM
// ==============================
const inputPresupuesto = document.getElementById("inputPresupuesto");

const inputNombreGasto = document.getElementById("inputNombreGasto");
const inputValorGasto = document.getElementById("inputValorGasto");
const btnAgregarGasto = document.getElementById("btnAgregarGasto");
const avisoGasto = document.getElementById("avisoGasto");

const resumenPresupuesto = document.getElementById("resumenPresupuesto");
const resumenGastado = document.getElementById("resumenGastado");
const resumenRestante = document.getElementById("resumenRestante");
const contenedorRestante = resumenRestante.closest(".resumen-restante");
const mensajeExcedido = document.getElementById("mensajeExcedido");

const listaGastos = document.getElementById("listaGastos");
const mensajeSinGastos = document.getElementById("mensajeSinGastos");

// ==============================
// 3. HELPERS
// ==============================
function formatearDinero(valor) {
  return "$" + valor.toLocaleString("es-CO");
}

// ==============================
// 4. RENDERIZADO
// ==============================
function actualizarResumen() {
  const totalGastado = gastos.reduce((suma, g) => suma + g.valor, 0);
  const restante = presupuestoInicial - totalGastado;

  resumenPresupuesto.textContent = formatearDinero(presupuestoInicial);
  resumenGastado.textContent = formatearDinero(totalGastado);
  resumenRestante.textContent = formatearDinero(restante);

  if (restante < 0) {
    contenedorRestante.classList.add("negativo");
    mensajeExcedido.hidden = false;
  } else {
    contenedorRestante.classList.remove("negativo");
    mensajeExcedido.hidden = true;
  }
}

function renderizarGastos() {
  listaGastos.innerHTML = "";

  if (gastos.length === 0) {
    mensajeSinGastos.hidden = false;
    return;
  }
  mensajeSinGastos.hidden = true;

  gastos.forEach((gasto) => {
    const li = document.createElement("li");

    const spanNombre = document.createElement("span");
    spanNombre.className = "gasto-nombre";
    spanNombre.textContent = gasto.nombre;

    const spanValor = document.createElement("span");
    spanValor.className = "gasto-valor";
    spanValor.textContent = formatearDinero(gasto.valor);

    li.appendChild(spanNombre);
    li.appendChild(spanValor);
    listaGastos.appendChild(li);
  });
}

// ==============================
// 5. ACCIONES
// ==============================
function agregarGasto() {
  const nombre = inputNombreGasto.value.trim();
  const valor = parseFloat(inputValorGasto.value);

  const faltaNombre = nombre === "";
  const faltaValor = isNaN(valor) || valor <= 0;

  if (faltaNombre || faltaValor) {
    avisoGasto.hidden = false;

    if (faltaNombre && faltaValor) {
      avisoGasto.textContent = "Completa el nombre y un valor mayor a 0.";
      inputNombreGasto.classList.add("error");
      inputValorGasto.classList.add("error");
    } else if (faltaNombre) {
      avisoGasto.textContent = "Escribe el nombre del gasto.";
      inputNombreGasto.classList.add("error");
      inputValorGasto.classList.remove("error");
    } else {
      avisoGasto.textContent = "Escribe un valor mayor a 0.";
      inputValorGasto.classList.add("error");
      inputNombreGasto.classList.remove("error");
    }
    return;
  }

  // Todo válido: limpiar estado de error
  avisoGasto.hidden = true;
  inputNombreGasto.classList.remove("error");
  inputValorGasto.classList.remove("error");

  // Actualizar estado
  gastos.push({ nombre, valor });

  // Re-renderizar
  renderizarGastos();
  actualizarResumen();

  // Limpiar inputs
  inputNombreGasto.value = "";
  inputValorGasto.value = "";
  inputNombreGasto.focus();
}

// ==============================
// 6. EVENTOS
// ==============================
inputPresupuesto.addEventListener("input", () => {
  const valor = parseFloat(inputPresupuesto.value);
  presupuestoInicial = isNaN(valor) ? 0 : valor;
  actualizarResumen();
});

btnAgregarGasto.addEventListener("click", agregarGasto);

function limpiarAvisoGasto() {
  if (!avisoGasto.hidden) {
    avisoGasto.hidden = true;
    inputNombreGasto.classList.remove("error");
    inputValorGasto.classList.remove("error");
  }
}

inputNombreGasto.addEventListener("input", limpiarAvisoGasto);
inputValorGasto.addEventListener("input", limpiarAvisoGasto);