const boton = document.querySelector("#btnProbar");
const mensaje = document.querySelector("#mensaje");
const contador = document.querySelector("#contador");
let clics = 0;

boton.addEventListener("click", () => {
  clics = clics + 2;
  mensaje.textContent = "Versión final sincronizada: el contador aumenta de dos en dos.";
  contador.textContent = clics;
});
