const numero = document.getElementById("numero");
const btnSumar = document.getElementById("btnSumar");
const btnReiniciar = document.getElementById("btnReiniciar");

let contador = 0;

function actualizarPantalla() {
    numero.textContent = contador;

    if (contador >= 10) {
        numero.classList.add("meta");
    }else {
        numero.classList.remove("meta");
    }
}

btnSumar.addEventListener("click", () => {
    contador++;
    actualizarPantalla();
});

btnReiniciar.addEventListener("click", () => {
    contador = 0;
    actualizarPantalla();
});