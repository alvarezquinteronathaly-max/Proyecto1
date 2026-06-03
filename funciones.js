/**
 * PROYECTO: Ejercicios Básicos de Pruebas Unitarias con Jest
 * AUTOR: Patricia Paredes
 * DESCRIPCIÓN: Implementación de funciones lógicas para validación y cálculo.
 */

// Ejercicio 1 — Calculadora de descuento
function calcularDescuento(precio, porcentaje) {
    if (porcentaje < 0 || porcentaje > 100) {
        return "Porcentaje inválido";
    }
    const descuento = (precio * porcentaje) / 100;
    return precio - descuento;
}

// Ejercicio 2 — Validación de contraseña
function validarPassword(password) {
    // Regla 1: Mínimo 8 caracteres
    const tieneLargoCorrecto = password.length >= 8;
    // Regla 2: Al menos un número
    const tieneNumero = /\d/.test(password); 

    return tieneLargoCorrecto && tieneNumero;
}

// Ejercicio 3 — Conversor de temperatura
function celsiusAFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}

// Ejercicio 4 — Verificador de mayoría de edad
function esMayorDeEdad(edad) {
    return edad >= 18;
}

// Ejercicio 5 — Generador de nombre completo
function generarNombreCompleto(nombre, apellido) {
    return `${nombre} ${apellido}`;
}

// EXPORTACIÓN: Registramos todas las funciones para que Jest las pueda evaluar
module.exports = {
    calcularDescuento,
    validarPassword,
    celsiusAFahrenheit,
    esMayorDeEdad,
    generarNombreCompleto
};