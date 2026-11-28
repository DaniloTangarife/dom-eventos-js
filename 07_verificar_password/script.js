const input = document.getElementById("password");
const ayuda = document.getElementById("ayuda");
const barra = document.getElementById("barra");

input.addEventListener("input", () => {
  const longitud = input.value.length;

  if (longitud === 0) {
    ayuda.textContent = "Escribe una contraseña para ver su nivel de seguridad.";
    ayuda.className = "ayuda";
    barra.className = "barra";
    barra.style.width = "0%";
    return;
  }

  if (longitud < 6) {
    ayuda.textContent = "Contraseña muy corta";
    ayuda.className = "ayuda corta";
    barra.className = "barra corta";
    barra.style.width = "33%";
  }
  else if (longitud < 10) {
    ayuda.textContent = "Contraseña aceptable";
    ayuda.className = "ayuda aceptable";
    barra.className = "barra aceptable";
    barra.style.width = "66%";
  }
  else {
    ayuda.textContent = "Contraseña fuerte";
    ayuda.className = "ayuda fuerte";
    barra.className = "barra fuerte";
    barra.style.width = "100%";
  }
});