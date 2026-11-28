// 1. Seleccionar elementos
const inputPeso = document.getElementById("peso");
const inputEstatura = document.getElementById("estatura");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

// 2. Función que devuelve la categoría según el IMC (reto extra)
function obtenerCategoria(imc) {
  if (imc < 18.5) return { clase: "bajo", texto: "Bajo peso" };
  if (imc < 25)   return { clase: "normal", texto: "Peso normal" };
  if (imc < 30)   return { clase: "sobrepeso", texto: "Sobrepeso" };
  return { clase: "obesidad", texto: "Obesidad" };
}

// 3. Función auxiliar para mostrar un mensaje de error
function mostrarError(texto) {
  resultado.className = "resultado mensaje-error";
  resultado.textContent = texto;
}

// 4. Listener del botón
btnCalcular.addEventListener("click", () => {
  // a) Leer y convertir los valores
  const peso = parseFloat(inputPeso.value);
  const estatura = parseFloat(inputEstatura.value);

  // b) Limpiar estilos de error previos
  inputPeso.classList.remove("error");
  inputEstatura.classList.remove("error");

  // c) Validar
  const faltaPeso = isNaN(peso) || peso <= 0;
  const faltaEstatura = isNaN(estatura) || estatura <= 0;

  if (faltaPeso || faltaEstatura) {
    if (faltaPeso) inputPeso.classList.add("error");
    if (faltaEstatura) inputEstatura.classList.add("error");

    if (faltaPeso && faltaEstatura) {
      mostrarError("Para calcular el IMC, necesitas ingresar el peso y la estatura.");
    } else if (faltaPeso) {
      mostrarError("Para calcular el IMC, necesitas ingresar el peso.");
    } else {
      mostrarError("Para calcular el IMC, necesitas ingresar la estatura.");
    }
    return;
  }

  // d) Calcular el IMC
  const imc = peso / (estatura * estatura);
  const imcRedondeado = imc.toFixed(2);

  // e) Obtener categoría y pintar el resultado
  const categoria = obtenerCategoria(imc);

  resultado.className = "resultado " + categoria.clase;
  resultado.innerHTML = `
    <span class="imc-numero">Tu IMC es ${imcRedondeado}</span>
    <span class="imc-categoria">${categoria.texto}</span>
  `;
});