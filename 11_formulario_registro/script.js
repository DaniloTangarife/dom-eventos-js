// 1. Seleccionar elementos
const formRegistro = document.getElementById("formRegistro");
const inputNombre = document.getElementById("nombre");
const inputCorreo = document.getElementById("correo");
const inputEdad = document.getElementById("edad");
const mensajeExito = document.getElementById("mensajeExito");

// 2. Funciones auxiliares para los errores
function mostrarError(input, texto) {
  input.classList.add("error");
  const spanError = document.querySelector(`[data-error-para="${input.id}"]`);
  spanError.textContent = texto;
}

function limpiarError(input) {
  input.classList.remove("error");
  const spanError = document.querySelector(`[data-error-para="${input.id}"]`);
  spanError.textContent = "";
}

// 3. Listener del submit
formRegistro.addEventListener("submit", (evento) => {
  // a) Evitar la recarga de la página (¡IMPRESCINDIBLE!)
  evento.preventDefault();

  // b) Bandera de validez
  let esValido = true;

  // c) Validar nombre
  const nombre = inputNombre.value.trim();
  if (nombre === "") {
    mostrarError(inputNombre, "Escribe tu nombre.");
    esValido = false;
  } else {
    limpiarError(inputNombre);
  }

  // d) Validar correo
  const correo = inputCorreo.value.trim();
  if (correo === "") {
    mostrarError(inputCorreo, "Escribe tu correo.");
    esValido = false;
  } else if (!correo.includes("@")) {
    mostrarError(inputCorreo, "Escribe un correo válido (debe incluir @).");
    esValido = false;
  } else {
    limpiarError(inputCorreo);
  }

  // e) Validar edad
  const edad = parseFloat(inputEdad.value);
  if (isNaN(edad)) {
    mostrarError(inputEdad, "Escribe tu edad.");
    esValido = false;
  } else if (edad < 18) {
    mostrarError(inputEdad, "Debes ser mayor de 18 años.");
    esValido = false;
  } else {
    limpiarError(inputEdad);
  }

  // f) Resultado final
  if (esValido) {
    mensajeExito.hidden = false;
    formRegistro.reset();
  } else {
    mensajeExito.hidden = true;
  }
});

// 4. (Opcional) Limpiar errores mientras el usuario escribe
[inputNombre, inputCorreo, inputEdad].forEach((input) => {
  input.addEventListener("input", () => limpiarError(input));
});