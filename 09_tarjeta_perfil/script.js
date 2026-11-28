const inputNombre = document.getElementById("inputNombre");
const inputProfesion = document.getElementById("inputProfesion");
const inputFoto = document.getElementById("inputFoto");

const nombreMostrado = document.getElementById("nombreMostrado");
const profesionMostrada = document.getElementById("profesionMostrada");
const fotoPerfil = document.getElementById("fotoPerfil");

const FOTO_DEFAULT = "https://i.pravatar.cc/200?img=12";
const NOMBRE_DEFAULT = "Tu nombre";
const PROFESION_DEFAULT = "Tu profesión";

function actualizarTexto(input, elemento, textoDefault) {
  input.addEventListener("input", () => {
    const valor = input.value.trim();
    elemento.textContent = valor === "" ? textoDefault : valor;
  });
}

actualizarTexto(inputNombre, nombreMostrado, NOMBRE_DEFAULT);
actualizarTexto(inputProfesion, profesionMostrada, PROFESION_DEFAULT);

inputFoto.addEventListener("input", () => {
  const url = inputFoto.value.trim();

  if (url === "") {
    fotoPerfil.src = FOTO_DEFAULT;
    return;
  }

  fotoPerfil.src = url;
});

fotoPerfil.addEventListener("error", () => {
  if (fotoPerfil.src !== FOTO_DEFAULT) {
    fotoPerfil.src = FOTO_DEFAULT;
  }
});