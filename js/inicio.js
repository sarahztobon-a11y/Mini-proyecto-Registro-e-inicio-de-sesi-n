const bienvenida = document.querySelector("#bienvenida");
const cerrarSesion = document.querySelector("#cerrarSesion");

const usuario = JSON.parse(
  localStorage.getItem("usuarioActivo")
);

if (!usuario) {
  window.location.href = "index.html";
} else {
  bienvenida.textContent = usuario.nombre;
}

cerrarSesion.addEventListener("click", function () {
  localStorage.removeItem("usuarioActivo");
  window.location.href = "index.html";
});

const formReposteria = document.querySelector("#formReposteria");
const resultado = document.querySelector("#resultado");

formReposteria.addEventListener("submit", function (event) {
  event.preventDefault();

  const datos = new FormData(formReposteria);
  const receta = {};

  for (const [campo, valor] of datos.entries()) {
    if (valor.trim() === "") {
      alert(`El campo ${campo} está vacío`);
      return;
    }
    receta[campo] = valor;
  }

  receta.aptaVenta = datos.has("aptaVenta") ? "Sí" : "No";

  localStorage.setItem("recetaReposteria", JSON.stringify(receta));
  mostrarReceta(receta);
});

function mostrarReceta(receta) {
  resultado.innerHTML = "";

  for (const campo in receta) {
    resultado.innerHTML += `<p>${campo}: ${receta[campo]}</p>`;
  }
}

const recetaGuardada = localStorage.getItem("recetaReposteria");

if (recetaGuardada) {
  mostrarReceta(JSON.parse(recetaGuardada));
}