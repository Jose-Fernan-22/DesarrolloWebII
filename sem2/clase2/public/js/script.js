"use strict";
// Object.defineProperty(exports, "__esModule", { value: true });
let nombre = 'Enzo';
console.log(nombre);
let edad = 24;
console.log(edad);
// Función declarativa
function sumar(valor1, valor2) {
    return valor1 + valor2;
}
// Invocar
console.log(sumar(2, 15));
// Funciones expresadas
const multiplicar = function (valor1, valor2) {
    return valor1 * valor2;
};
// Invocar
console.log(multiplicar(2, 2));
// Funciones Arrow
const dividir = (valor1, valor2) => {
    return valor1 / valor2;
};
// Invocar
console.log(dividir(50, 2));
// Otra forma de crear una función flecha
const dividir1 = (valor1, valor2) => valor1 / valor2;
// Invocar
console.log(dividir1(100, 2));
