const entradaTarea = document.getElementById("entradaTarea");
const resultado = document.getElementById("resultado");

// Escuchar el teclado en el input
entradaTarea.addEventListener("keydown", (evento) => {
  // a) Solo nos interesa la tecla Enter
  if (evento.key !== "Enter") return;

  // b) Leer y limpiar el texto
  const texto = entradaTarea.value.trim();

  // c) Si está vacío, no hacemos nada
  if (texto === "") return;

  // d) Eliminar el mensaje de "vacío" si existe
  const mensajeVacio = resultado.querySelector(".vacio");
  if (mensajeVacio) mensajeVacio.remove();

  // e) Crear el párrafo con la nueva tarea
  const nuevaTarea = document.createElement("p");
  nuevaTarea.classList.add("tarea");
  nuevaTarea.textContent = "Nueva tarea: " + texto;

  // f) Insertarlo en el área de resultados
  resultado.appendChild(nuevaTarea);

  // g) Limpiar el input para la siguiente tarea
  entradaTarea.value = "";
});