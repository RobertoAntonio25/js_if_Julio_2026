const boton = document.getElementsByClassName("enviar");

console.log(boton[0].innerText);

if (boton[0].innerText === "Enviar") {
  console.log("enviado");
} else if (boton[0].innerText === "azul") {
  console.log("esto es un color...");
} else {
  console.log("no se envia");
}

switch (boton[0].innerText) {
  case "azul":
    console.log("y si lo haces verde");
    break;

  case "Enviar":
    console.log("Enviando en MAYUSCULA");
    break;
  case "enviar":
    console.log("enviando en minuscula");
    break;
  default:
    console.log("ya no se que escribir");
    break;
}

let contador = document.getElementById("contador");
let numero = parseInt(contador.textContent);
while (contador <= 10) {
  contador.textContent = numero;
  numero++;
  setTimeout(() => {}, 1000);
}
