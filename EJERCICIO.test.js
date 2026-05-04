import { mostrarnumeros, sumarNumeros, mostrarPares } from './EJERCICIO.js';

// Prueba para la suma
test('sumarNumeros debería devolver 5050', () => {
    expect(sumarNumeros()).toBe(5050);
});

// Prueba para los números del 1 al 10
test('mostrarnumeros debería tener 10 elementos y el primero ser 1', () => {
    const res = mostrarnumeros();
    expect(res.length).toBe(10);
    expect(res[0]).toBe(1);
});

// Prueba para pares
test('mostrarPares no debería contener el número 3', () => {
    const res = mostrarPares();
    expect(res).not.toContain(3);
});