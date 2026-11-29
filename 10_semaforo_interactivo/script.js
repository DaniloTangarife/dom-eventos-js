const luzRoja = document.getElementById("luzRoja");
const luzAmarilla = document.getElementById("luzAmarilla");
const luzVerde = document.getElementById("luzVerde");

const btnRojo = document.getElementById("btnRojo");
const btnAmarillo = document.getElementById("btnAmarillo");
const btnVerde = document.getElementById("btnVerde");

const mensaje = document.getElementById("mensaje");

function cambiarLuz(luzActiva, textoMensaje, claseColor) {
  luzRoja.classList.remove("encendida");
  luzAmarilla.classList.remove("encendida");
  luzVerde.classList.remove("encendida");

  luzActiva.classList.add("encendida");

  mensaje.textContent = textoMensaje;

  mensaje.className = "mensaje " + claseColor;
}

btnRojo.addEventListener("click", () => {
  cambiarLuz(luzRoja, "Detente", "rojo");
});

btnAmarillo.addEventListener("click", () => {
  cambiarLuz(luzAmarilla, "Precaución", "amarillo");
});

btnVerde.addEventListener("click", () => {
  cambiarLuz(luzVerde, "Puedes avanzar", "verde");
});