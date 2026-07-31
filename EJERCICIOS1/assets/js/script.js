// Tema 1: Condicionales (if / else if / else)

//     Ejercicio 1 (Guiado): Verificador de Edad
// Enunciado: Crea un programa que le pida al usuario su edad. Si tiene 18 años o más,
// debe imprimir en consola "Puedes entrar a la discoteca". Si es menor, debe imprimir
// "No tienes la edad suficiente".
// Paso a paso para resolverlo:
// Paso 1: Necesitas un lugar donde guardar la edad. Crea una variable llamada edad.
// Puedes asignarle un número manualmente (ej. let edad = 20;) o usar
// prompt("Ingresa tu edad") (recuerda que prompt devuelve un texto, podrías necesitar
// convertirlo a número).
// Paso 2: Piensa en la lógica. La palabra clave es "Si...". En código, eso es un if.
// Escribe la estructura básica: if (condición) { ... } else { ... }.
// Paso 3: La condición es que la edad sea mayor o igual a 18.
//  Traduce eso a código: edad >= 18. Colócalo entre los paréntesis del if.
// Paso 4: Dentro de las llaves {} del if, escribe el console.log para el mensaje
// de éxito. Dentro de las llaves del else, el mensaje de rechazo.

// 3

// Ejercicio 2: Par o Impar
// Enunciado: Crea un programa que evalúe una variable con un número. El programa debe
// imprimir si el número es par o impar. (Pista: investiga el operador módulo %).

// let numeroPar = Number(prompt("Escribe un número: "));

// if (numeroPar % 2 === 0) {
//   console.log("El numero es par");
// } else {
//   console.log("EL numero es impar");
// }

// Ejercicio 3: Sistema de Descuentos
// Enunciado: Tienes una variable con el total de una compra en una
//  tienda.
// Si la compra es mayor a $100, aplica un 10% de descuento e
//  imprime el total a pagar.
//  Si no, imprime el total a pagar sin descuento.

// let total = Number(prompt("¿Cuál fue el total de la compra?"));

// if (total > 100) {
//   console.log(total - total * 0.1) ;
// } else {
//   console.log(total) ;
// }

// Tema 2: Selección Múltiple (switch)

// Ejercicio 4 (Guiado): El Semáforo
// Enunciado: Crea una variable llamada colorSemaforo.
//  Dependiendo del color (Rojo, Amarillo, Verde), imprime qué debe
//  hacer un conductor (Detenerse, Precaución, Avanzar).
// Paso a paso para resolverlo:
// Paso 1: Crea la variable let colorSemaforo = "rojo";.
// Paso 2: El switch es ideal cuando evalúas el valor exacto de una
//  misma variable múltiples veces. Escribe la estructura: switch
// (colorSemaforo) { ... }.
// Paso 3: Crea los "casos" (case). Escribe case "rojo":.
//  Justo debajo, pon el console.log("Detenerse"); y, ¡muy importante!, no olvides escribir break; para que el programa no siga ejecutando los demás colores.
// Paso 4: Repite el Paso 3 para "amarillo" y "verde".
// Paso 5: Agrega un default: al final por si alguien escribe
// "azul" u otro color inválido, imprimiendo "Color no válido".

// let colorSemaforo = prompt("Escribe un color (Rojo,Verde,Amarillo)");

// switch (colorSemaforo) {
//   case "Rojo":
//     console.log("Detente");

//     break;
//   case "Amarillo":
//     console.log("Precaución");
//     break;
//   case "Verde":
//     console.log("Avance");
//     break;

//   default:
//     console.log("Color no Válido");
//     break;
// }

// Ejercicio 5: Días de la Semana
// Enunciado: Crea una variable con un número del 1 al 7.
//  Usa un switch para imprimir el día de la semana correspondiente
//  (1 = Lunes, 2 = Martes, etc.). Si el número no está en ese rango,
//  imprime un error.

let numeroSemana = Math.floor(Math.random() * (7 - 1 + 1) + 1);

switch (numeroSemana) {
  case 1:
    console.log("Lunes");

    break;
  case 2:
    console.log("Martes");

    break;
  case 3:
    console.log("Miercoles");

    break;
  case 4:
    console.log("Jueves");

    break;
  case 5:
    console.log("Viernes");

    break;
  case 6:
    console.log("Sabado");

    break;
  case 7:
    console.log("Domingo");

    break;

  default:
    break;
}

// Ejercicio 6: Calculadora Básica
// Enunciado: Crea dos variables con números (num1 y num2) y una
// variable llamada operacion que contenga un símbolo matemático
//  (texto: "+", "-", "*", "/"). Usa un switch para realizar la
//  operación correspondiente e imprimir el resultado.

// const num1 = Number(prompt("Escribe el primer numero"));
// const num2 = Number(prompt("Escribe el segundo numero"));

// let operacion = prompt("Escribe simbolo de operacion(+ - * /)");

// switch (operacion) {
//   case "+":
//     console.log(num1 + num2);

//     break;

//   case "-":
//     console.log(num1 - num2);

//     break;
//   case "*":
//     console.log(num1 * num2);

//     break;
//   case "/":
//     console.log(num1 / num2);

//     break;

//   default:
//     break;
// }

// Tema 3: Ciclos Definidos (for)

// Ejercicio 7 (Guiado): Contador Ascendente
// Enunciado: Usa un ciclo for para imprimir en consola todos los
//  números del 1 al 10.
// Paso a paso para resolverlo:
// Paso 1: Entiende la anatomía del for. Consta de 3 partes separadas
// por punto y coma: for
// (inicio; condición_para_seguir; incremento) { ... }.
// Paso 2: Inicio: Crea una variable contador. Generalmente se llama i.
// Escribe let i = 1;.
// Paso 3: Condición: ¿Hasta cuándo debe repetirse? Hasta llegar al 10.
//  Escribe i <= 10;.
// Paso 4: Incremento: ¿De cuánto en cuánto avanza? De 1 en 1.
//  Escribe i++ (que es igual a i = i + 1).
// Paso 5: Une todo: for (let i = 1; i <= 10; i++). Dentro de las
// llaves, haz un console.log(i).

for (let i = 1; i <= 10; i++) {
  console.log(i);
}

// Ejercicio 8: Tabla de Multiplicar
// Enunciado: Crea una variable con un número. Usa un for para
//  imprimir la tabla de multiplicar de ese número del 1 al 10
// (Ej: "5 x 1 = 5", "5 x 2 = 10"...).

let numMult = 5;

for (let i = 1; i <= 10; i++) {
  console.log(5 * i);
}

// Ejercicio 9: Sumatoria
// Enunciado: Usa un ciclo for para sumar todos los números
// del 1 al 100. Al finalizar el ciclo, imprime el resultado total
// de la suma.

let numTotal = 0;

for (let i = 1; i <= 100; i++) {
  numTotal += i;
}

console.log(numTotal);

// Tema 4: Ciclos Indefinidos (while)

// Ejercicio 10 (Guiado): Cuenta Regresiva
// Enunciado: Crea un programa que cuente hacia atrás desde el 10 hasta
//  el 0, diciendo "¡Despegue!" al final.
// Paso a paso para resolverlo:
// Paso 1: A diferencia del for, el while solo lleva la condición entre
//  paréntesis. Necesitamos declarar la variable inicial por fuera.
//  Escribe let contador = 10;.
// Paso 2: Escribe la estructura: while (condición) { ... }. Traducido al
//  español significa "Mientras que (esto sea verdad) haz { esto }".
// Paso 3: La condición es que el contador sea mayor o igual a 0. while
//  (contador >= 0).
// Paso 4: Adentro, imprime el contador con console.log.
// Paso 5: ¡PELIGRO! Si no modificas el contador, el ciclo será infinito
// y tu navegador se colgará. Dentro de las llaves, al final, debes
// restarle 1 al contador usando contador--;.
// Paso 6: Fuera de las llaves del while (cuando termine), imprime
// "¡Despegue!".

let counter = 10;

while (counter >= 0) {
  console.log(counter);
  counter--;
}
console.log("Despegue!");

// // Ejercicio 11: La Contraseña Secreta
// Enunciado: Usa un while junto con prompt() para pedirle al
//  usuario una contraseña. Mientras la contraseña no sea "secreto123",
//  debe seguir pidiéndola. Cuando acierte, imprime "Acceso concedido".

// let contraseña = String(prompt("escribe la contraseña secreta: "));

// while (contraseña !== "secreto123") {
//   contraseña = prompt("vuelve a intentarlo");
// }
// console.log("acceso concedido");

// Ejercicio 12: Múltiplos de 7
// Enunciado: Empieza con una variable en 1.
//  Usa un while para encontrar el primer número que sea múltiplo
// de 7 y que, a la vez, sea mayor a 50. Imprime ese número y detén
//  el ciclo.

let numSeven = 1;

while (numSeven % 7 !== 0 || numSeven <= 50) {
  numSeven++;
}

console.log(numSeven);

// Tema 5: Ciclo Garantizado (do...while)

// Ejercicio 13 (Guiado): Lanzamiento de Dado
// Enunciado: Simula lanzar un dado. El programa debe lanzar el dado
// una y otra vez, deteniéndose solo cuando salga un 6.
// Paso a paso para resolverlo:
// El Enfoque: El do...while ejecuta el código al menos una
//  vez antes de preguntar si debe repetirlo. Esto es perfecto porque
// necesitas lanzar el dado antes de saber si es un 6.
// Paso 1: Crea una variable vacía afuera: let dado;.
// Paso 2: Escribe la estructura: do { ... } while (condicion);.
// Paso 3: Dentro del do, genera un número aleatorio del 1 al 6. Puedes
// usar: dado = Math.floor(Math.random() * 6) + 1; y pon un
// console.log("Salió el: " + dado).
// Paso 4: En el while, piensa: "¿Mientras qué condición debe seguir
//  repitiéndose?". Debe repetirse mientras el dado no sea 6. Así que
// la condición es dado !== 6.

let dado;

do {
  dado = Math.floor(Math.random() * (6 - 1 + 1) + 1);
} while (dado !== 6);

console.log(dado);

// Ejercicio 14: Sumadora Interactiva
// Enunciado: Usa do...while para pedirle al usuario números
//  mediante prompt(). El programa debe sumar los números ingresados.
//  El ciclo se detendrá cuando el usuario ingrese el número 0,
// imprimiendo la suma total.

// let sumaTotal = 0;
// let numeroIngresado;

// do {
//   numeroIngresado = Number(prompt("Escribe un numero"));
//   sumaTotal += numeroIngresado;
// } while (numeroIngresado !== 0);

// console.log("la suma total es: " + sumaTotal);

// Tema 6: Iteración de Arreglos (forEach)

// Ejercicio 15 (Guiado): Lista de Asistencia
// Enunciado: Tienes un arreglo con nombres de estudiantes.
// Imprime un saludo personalizado para cada uno.
// Paso a paso para resolverlo:
// Paso 1: Define tu arreglo:
//  const alumnos = ["Juan", "María", "Pedro", "Ana"];.
// Paso 2: El método forEach recorre cada elemento de un arreglo
//  uno por uno. Se aplica así: alumnos.forEach(...).
// Paso 3: Dentro de los paréntesis, debes pasarle una función.
//  Usemos una función flecha (arrow function) que representará cada elemento individual: (alumno) => { ... }.
// Paso 4: Te queda así: alumnos.forEach((alumno) => { ... });.
//  Ahora la variable alumno tomará el valor de "Juan", luego "María", etc.
// Paso 5: Adentro, usa un console.log combinando texto y la
//  variable alumno: console.log(`¡Bienvenido/a ${alumno}!`);.

const alumnos = ["Juan", "María", "Pedro", "Ana"];

alumnos.forEach((element) => {
  console.log("Hola " + element);
});

// Ejercicio 16: Filtrador de Mayores
// Enunciado: Dado el arreglo [4, 15, 8, 23, 42, 7, 10], usa forEach
//  para recorrerlo. Imprime en consola únicamente los números que sean
//  mayores a 10.

const num16 = [4, 15, 8, 23, 42, 7, 10];

num16.forEach((numero) => {
  if (numero > 10) {
    console.log(numero);
  }
});

// Ejercicio 17: Sumador de Arreglo
// Enunciado: Dado el arreglo [5, 10, 15, 20], usa forEach para
// sumar todos sus elementos y guardar el resultado en una variable
//  externa (declarada antes del forEach). Al final, imprime el
//  resultado.

const num17 = [5, 10, 15, 20];
let sumaTotal = 0;

num17.forEach((numero) => {
  sumaTotal += numero;
});
console.log("El resultado es: " + sumaTotal);

// Tema 7: Transformación de Arreglos (map)

// Ejercicio 18 (Guiado): Precios con IVA
// Enunciado: Tienes un arreglo con precios base. Quieres crear un
//  nuevo arreglo donde cada precio tenga agregado un 20% de impuesto
// (es decir, multiplicarlo por 1.20).
// Paso a paso para resolverlo:
// El Enfoque: A diferencia de forEach, map crea y retorna un
//  arreglo completamente nuevo basado en el original, sin modificar
//  el primero.
// Paso 1: Crea tu arreglo inicial: const precios = [10, 20, 50, 100];.
// Paso 2: Como map devuelve algo, necesitas atraparlo en una variable.
//  Crea: const preciosConIva = precios.map(...).
// Paso 3: Igual que en forEach, pásale una función flecha:
//  (precio) => { ... }.
// Paso 4: La magia de map está en la palabra return. Lo que retornes,
//  es lo que se guardará en la nueva lista. Dentro de la función, haz la matemática: let nuevoPrecio = precio * 1.20; return nuevoPrecio;. (O la versión resumida: precio => precio * 1.20;)
// Paso 5: Haz un console.log de tu nuevo arreglo preciosConIva para
//  ver el resultado.

const precioBase = [10, 20, 50, 100];

const nuevoPrecio = precioBase.map((precio) => {
  return precio * 1.2;
});

console.log(nuevoPrecio);

// Ejercicio 19: Nombres en Mayúsculas
// Enunciado: Tienes el arreglo ["manzana", "banana", "pera"].
//  Usa map para crear un nuevo arreglo donde todas las palabras
//  estén en mayúsculas. (Pista: investiga el método .toUpperCase()
// en strings).

const frutas = ["manzana", "banana", "pera"];
const frutasUpper = frutas.map((fruta) => {
  return fruta.toUpperCase();
});

console.log(frutasUpper);

// Ejercicio 20: Extractor de Nombres
// Enunciado: Tienes un arreglo de objetos (diccionarios),
//  donde cada objeto representa a un usuario y tiene propiedades
// nombre y edad. Usa map para crear un nuevo arreglo que contenga
//  únicamente los nombres de los usuarios en una lista de texto,
//  ignorando la edad.
// ¡Mucho éxito codificando! Recuerda probar cada script en el navegador.

const usuarios = [
  { nombre: "Roberto", edad: 31 },
  { nombre: "Marina", edad: 37 },
];

const soloNombres = usuarios.map((usuario) => {
  return usuario.nombre;
});

console.log(soloNombres);
