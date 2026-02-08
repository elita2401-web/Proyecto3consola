// ===============================
// JavaScript aplicación en consola
// ===============================


// Mensaje inicial
console.log("Bienvenido/a a la aplicación");

// ======================
// FUNCIONES BÁSICAS
// ======================

function solicitarNombre() {
  return prompt("¿Cuál es tu nombre?");
}

function mostrarSaludo(nombre) {
  alert("Hola " + nombre + ", bienvenida/o.");
  console.log("Nombre del usuario:", nombre);
}

// ======================
// FUNCIONES MATEMÁTICAS
// ======================

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

function multiplicar(a, b) {
  return a * b;
}

function dividir(a, b) {
  if (b !== 0) {
    return a / b;
  } else {
    return "No se puede dividir por cero";
  }
}

function ejecutarOperaciones() {
  let numero1 = Number(prompt("Ingresa el primer número"));
  let numero2 = Number(prompt("Ingresa el segundo número"));

  console.log("Suma:", sumar(numero1, numero2));
  console.log("Resta:", restar(numero1, numero2));
  console.log("Multiplicación:", multiplicar(numero1, numero2));
  console.log("División:", dividir(numero1, numero2));
}

// ======================
// ARREGLOS Y CICLOS
// ======================

function recorrerConFor(arreglo) {
  console.log("Recorrido con FOR:");
  for (let i = 0; i < arreglo.length; i++) {
    console.log(arreglo[i]);
  }
}

function recorrerConWhile(arreglo) {
  console.log("Recorrido con WHILE:");
  let i = 0;
  while (i < arreglo.length) {
    console.log(arreglo[i]);
    i++;
  }
}

function filtrarNumerosMayores(arreglo, limite) {
  let resultado = [];

  for (let i = 0; i < arreglo.length; i++) {
    if (arreglo[i] > limite) {
      resultado.push(arreglo[i]);
    }
  }

  return resultado;
}

// ======================
// OBJETOS (LECCIÓN 5)
// ======================

// Objeto simple
let usuario = {
  nombre: "",
  edad: 0,
  saludar: function () {
    console.log("Hola, mi nombre es " + this.nombre);
  }
};

// Arreglo de objetos
let productos = [
  { nombre: "Cuaderno", precio: 2500 },
  { nombre: "Lápiz", precio: 500 },
  { nombre: "Mochila", precio: 15000 }
];

// Recorrer arreglo de objetos
function mostrarProductos(lista) {
  console.log("Listado de productos:");
  lista.forEach(function (producto) {
    console.log(
      "Producto: " + producto.nombre + " - Precio: $" + producto.precio
    );
  });
}

// ======================
// EJECUCIÓN DEL PROGRAMA
// ======================

let nombreUsuario = solicitarNombre();
mostrarSaludo(nombreUsuario);

usuario.nombre = nombreUsuario;
usuario.edad = Number(prompt("¿Cuál es tu edad?"));
usuario.saludar();

ejecutarOperaciones();

let numeros = [3, 7, 12, 5, 20, 9];

recorrerConFor(numeros);
recorrerConWhile(numeros);

let numerosFiltrados = filtrarNumerosMayores(numeros, 10);
console.log("Números mayores a 10:", numerosFiltrados);

mostrarProductos(productos);

alert(
  nombreUsuario +
  ", revisa la consola para ver el uso de objetos y arreglos de objetos."
);

console.log("=== Fin de la ejecución ===");
