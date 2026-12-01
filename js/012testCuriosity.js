/*
 * ============================================================
 *  EJERCICIO 12 · Una curiosidad con los números
 *  Tema: Number · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Prueba a ejecutar esto:
 *
 *     alert( 9999999999999999 );
 *
 * ¿Qué está pasando? ¿Por qué?
 *
 * Contesta a las preguntas en comentarios dentro del código.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

// Muestra 10000000000000000. Number usa coma flotante binaria de 64 bits.
// Este entero supera Number.MAX_SAFE_INTEGER (9007199254740991), por lo que
// no se representa exactamente y se aproxima al valor representable más cercano.
alert(9999999999999999);
