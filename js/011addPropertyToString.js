/*
 * ============================================================
 *  EJERCICIO 11 · ¿Puedo agregar una propiedad a un string?
 *  Tema: Primitivos · Nivel: Medio
 * ============================================================
 *
 * ENUNCIADO
 *
 * Considera el siguiente código:
 *
 *     let str = "Peter";
 *     str.test = 5;
 *     alert(str.test);
 *
 * ¿Funcionará? ¿Qué mostrará? ¿Por qué?
 *
 * Primero piensa tu respuesta, después copia el código en tu fichero .js,
 * pruébalo y contesta a las preguntas en comentarios dentro del código.
 *
 * Escribe tu código debajo, guarda el fichero y recarga la página
 * del ejercicio en el navegador para ver la Salida y las comprobaciones.
 */

// ===== TU CÓDIGO =====

// En modo no estricto se ejecuta y muestra undefined.
// Un string es un primitivo: no puede conservar propiedades nuevas.
// El objeto envoltorio temporal usado al acceder a propiedades se descarta.
// En modo estricto, la asignación provocaría un TypeError.
let str = "Peter";
str.test = 5;
alert(str.test);
