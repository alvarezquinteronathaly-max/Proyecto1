/**
 * PROYECTO: Ejercicios Básicos de Pruebas Unitarias con Jest
 * AUTOR: Patricia Paredes
 * DESCRIPCIÓN: Suite de pruebas unitarias automatizadas para validar casos de éxito,
 * errores y valores límite de las 5 funciones del sistema.
 */

const funciones = require('./funciones');

/**
 * PRUEBAS: Ejercicio 1 — calcularDescuento()
 */
describe('Pruebas para calcularDescuento', () => {
    
    test('Debe aplicar un descuento válido correctamente (Caso feliz)', () => {
        expect(funciones.calcularDescuento(1000, 20)).toBe(800);
    });

    test('Debe retornar "Porcentaje inválido" si el porcentaje es mayor a 100 (Caso límite)', () => {
        expect(funciones.calcularDescuento(300, 120)).toBe("Porcentaje inválido");
    });

    test('Debe retornar "Porcentaje inválido" si el porcentaje es menor a 0', () => {
        expect(funciones.calcularDescuento(500, -5)).toBe("Porcentaje inválido");
    });

    test('Debe funcionar correctamente con un descuento del 0% (Caso neutro)', () => {
        expect(funciones.calcularDescuento(500, 0)).toBe(500);
    });

    test('Debe retornar 0 si el descuento aplicado es del 100%', () => {
        expect(funciones.calcularDescuento(1500, 100)).toBe(0);
    });
});

/**
 * PRUEBAS: Ejercicio 2 — validarPassword()
 */
describe('Pruebas para validarPassword', () => {

    test('Debe aceptar una contraseña válida (8 caracteres y números)', () => {
        expect(funciones.validarPassword("abc12345")).toBe(true);
    });

    test('Debe rechazar una contraseña si no tiene números', () => {
        expect(funciones.validarPassword("abcdefgh")).toBe(false);
    });

    test('Debe rechazar una contraseña si es demasiado corta (menos de 8 caracteres)', () => {
        expect(funciones.validarPassword("a1b2c3")).toBe(false);
    });

    test('Debe aceptar una contraseña compuesta únicamente de números si cumple con el largo', () => {
        expect(funciones.validarPassword("12345678")).toBe(true);
    });
});

/**
 * PRUEBAS: Ejercicio 3 — celsiusAFahrenheit()
 */
describe('Pruebas para celsiusAFahrenheit', () => {

    test('Debe convertir el punto de congelación (0°C a 32°F)', () => {
        expect(funciones.celsiusAFahrenheit(0)).toBe(32);
    });

    test('Debe convertir temperaturas de calor (25°C a 77°F)', () => {
        expect(funciones.celsiusAFahrenheit(25)).toBe(77);
    });

    test('Debe calcular correctamente temperaturas bajo cero (-10°C a 14°F)', () => {
        expect(funciones.celsiusAFahrenheit(-10)).toBe(14);
    });
});

/**
 * PRUEBAS: Ejercicio 4 — esMayorDeEdad()
 */
describe('Pruebas para esMayorDeEdad', () => {

    test('Debe confirmar mayoría de edad exactamente a los 18 años (Valor límite)', () => {
        expect(funciones.esMayorDeEdad(18)).toBe(true);
    });

    test('Debe rechazar la mayoría de edad a los 17 años (Valor límite inferior)', () => {
        expect(funciones.esMayorDeEdad(17)).toBe(false);
    });

    test('Debe confirmar mayoría de edad para alguien de 25 años', () => {
        expect(funciones.esMayorDeEdad(25)).toBe(true);
    });

    test('Debe rechazar la mayoría de edad para un menor de 16 años', () => {
        expect(funciones.esMayorDeEdad(16)).toBe(false);
    });
});

/**
 * PRUEBAS: Ejercicio 5 — generarNombreCompleto()
 */
describe('Pruebas para generarNombreCompleto', () => {

    test('Debe concatenar el nombre y el apellido separados por un espacio', () => {
        expect(funciones.generarNombreCompleto("Ana", "Martínez")).toBe("Ana Martínez");
    });

    test('Debe unir correctamente un segundo conjunto de nombres', () => {
        expect(funciones.generarNombreCompleto("Luis", "Ramírez")).toBe("Luis Ramírez");
    });
});