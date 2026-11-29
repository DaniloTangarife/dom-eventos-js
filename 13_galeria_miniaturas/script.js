const imagenPrincipal = document.getElementById("imagenPrincipal");
const tituloImagen = document.getElementById("tituloImagen");
const miniaturas = document.querySelectorAll(".miniatura");

function seleccionarMiniatura(miniaturaActiva) {
  // a) Quitar "activa" de todas
  miniaturas.forEach((m) => m.classList.remove("activa"));

  miniaturaActiva.classList.add("activa");

  const nuevaSrc = miniaturaActiva.dataset.src;
  const nuevoTitulo = miniaturaActiva.dataset.titulo;
  const nuevoAlt = miniaturaActiva.dataset.alt;

  imagenPrincipal.src = nuevaSrc;
  imagenPrincipal.alt = nuevoAlt;
  tituloImagen.textContent = nuevoTitulo;
}

miniaturas.forEach((miniatura) => {
  miniatura.addEventListener("click", () => {
    seleccionarMiniatura(miniatura);
  });
});