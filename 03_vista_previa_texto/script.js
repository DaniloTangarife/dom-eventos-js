const entrada = document.getElementById("entrada");
const vistaPrevia = document.getElementById("vistaPrevia");

entrada.addEventListener("input", () => {
  const texto = entrada.value;

  if (texto.trim() === "") {
    vistaPrevia.textContent = "Tu texto aparecerá aquí...";
    vistaPrevia.classList.remove("con-texto");
  } else {
    vistaPrevia.textContent = texto;
    vistaPrevia.classList.add("con-texto");
  }
});