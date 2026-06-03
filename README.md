# Sistema de Pruebas Unitarias Básicas con Jest

Este repositorio contiene un módulo de lógica de negocio en JavaScript (`funciones.js`) acompañado de una suite completa de pruebas unitarias automatizadas (`funciones.test.js`) configuradas bajo el entorno de **Jest**.

## 🚀 Propósito del Proyecto
El objetivo principal es asegurar la calidad y estabilidad del software mediante la validación de comportamientos correctos, manejo de errores y análisis de casos límite en funciones cotidianas de desarrollo.

---

## 📄 Descripción de Funciones y Casos de Prueba

### 1. Calculadora de Descuento (`calcularDescuento`)
* **Propósito:** Aplica una reducción porcentual al precio base de un artículo de forma segura.
* **Casos de Prueba Documentados:**
    * *Descuento estándar (20%):* Verifica la correcta operación matemática reduciendo el costo original.
    * *Límite superior excedido (120%):* Intercepta la entrada y retorna `"Porcentaje inválido"`.
    * *Límite inferior (Negativo):* Protege el sistema bloqueando números por debajo del 0%.
    * *Caso neutro (0%):* Asegura que el precio original no sufra alteraciones indebidas.

### 2. Validación de Contraseña (`validarPassword`)
* **Propósito:** Evalúa los filtros mínimos de seguridad requeridos para el alta de un usuario (mínimo 8 caracteres y al menos un dígito numérico).
* **Casos de Prueba Documentados:**
    * *Estructura ideal:* Cumple longitud y tipo de datos (`true`).
    * *Ausencia numérica:* Identifica cadenas puramente alfabéticas y las rechaza (`false`).
    * *Insuficiencia de caracteres:* Detecta contraseñas cortas aunque incluyan números y las bloquea (`false`).

### 3. Conversor de Temperatura (`celsiusAFahrenheit`)
* **Propósito:** Transforma valores termométricos escalares de grados Celsius a Fahrenheit aplicando la ecuación física estándar.
* **Casos de Prueba Documentados:**
    * *Punto de congelación (0°C):* Valida el desfase base devolviendo `32`.
    * *Temperatura ambiente templada (25°C):* Resuelve la operación hasta `77`.
    * *Escenarios gélidos (-10°C):* Controla números negativos devolviendo `14`.

### 4. Verificador de Mayoría de Edad (`esMayorDeEdad`)
* **Propósito:** Dictamina si un usuario cuenta con la edad legal de responsabilidad (18 años o más).
* **Casos de Prueba Documentados:**
    * *Frontera exacta (18 años):* Concede el acceso afirmativo (`true`).
    * *Frontera inferior inmediata (17 años):* Deniega el acceso (`false`).
    * *Rango adulto extendido (25 años):* Valida la continuidad lógica (`true`).

### 5. Generador de Nombre Completo (`generarNombreCompleto`)
* **Propósito:** Da formato y unifica las propiedades de identidad nominal del usuario.
* **Casos de Prueba Documentados:**
    * *Estructura síncrona:* Concatena las cadenas insertando exactamente un espacio intermedio entre el nombre y el apellido.

---

## 📋 Tabla Resumen de Casos de Prueba

| Función | Entrada (Parámetros) | Resultado Esperado | Tipo de Escenario |
| :--- | :--- | :--- | :--- |
| `calcularDescuento` | `1000, 20` | `800` | Caso Feliz (Éxito) |
| `calcularDescuento` | `300, 120` | `"Porcentaje inválido"` | Valor Límite Superior Erróneo |
| `validarPassword` | `"abc12345"` | `true` | Cumple Criterios |
| `validarPassword` | `"abcdefgh"` | `false` | Error (Falta Número) |
| `celsiusAFahrenheit`| `0` | `32` | Conversión Base |
| `esMayorDeEdad` | `18` | `true` | Límite Exacto |
| `esMayorDeEdad` | `17` | `false` | Exclusión de Rango |
| `generarNombreCompleto`| `"Ana", "Martínez"`| `"Ana Martínez"` | Formateo Exitoso |

---

## 🛠️ Tecnologías y Ejecución
* **Entorno:** Node.js
* **Motor de Pruebas:** Jest v30.4

Para ejecutar la suite de pruebas localmente y comprobar los resultados visuales en verde, escribe en la consola de comandos de tu proyecto:
```bash
npm test