// EJERCICIO.js
export function mostrarnumeros() {
    let array = [];
    for (let i = 1; i <= 10; i++) array.push(i);
    return array;
}

export function sumarNumeros() {
    let suma = 0;
    for (let i = 1; i <= 100; i++) suma += i;
    return suma;
}

export function mostrarPares() {
    let pares = [];
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) pares.push(i);
    }
    return pares;
}

export function tablaMultiplicar() {
    let resultados = [];
    for (let i = 1; i <= 10; i++) resultados.push(5 * i);
    return resultados;
}