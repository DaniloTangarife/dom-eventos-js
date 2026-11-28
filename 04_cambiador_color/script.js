const selectorColor = document.getElementById("selectorColor");
const tarjeta = document.getElementById("tarjeta");

selectorColor.addEventListener("change", () => {
    const colorElegido = selectorColor.value;
    tarjeta.classList.remove("azul", "verde", "amarillo", "rosa");
    tarjeta.classList.add(colorElegido);
})