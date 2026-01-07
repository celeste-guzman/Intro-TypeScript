// Ejercicio 1: Declarar y asignar tipos primitivos 
// Crea un programa en TypeScript donde se declaren variables para almacenar tu 
// nombre, edad y si eres estudiante, utilizando los tipos de datos correctos. 
// Luego, imprime esos valores en la consola. 

let nombre: string = 'Celeste';
let edad: number = 27;
let esEstudiante: boolean = true;

console.log(`Nombre: ${nombre}`);
console.log(`Edad: ${edad}`);
console.log(`¿Es estudiante?: ${esEstudiante}`);

// Ejercicio 2: Modifica el valor de una variable 
// Declara una variable con el tipo any, asigna inicialmente un valor numérico, 
// luego cambia su valor por una cadena de texto, y finalmente imprime ambos 
// valores. 

let dato: any = 10;
console.log(dato);

dato = 'Me convertí en un texto';
console.log(dato);

// Ejercicio 3: Combina variables primarias 
// Declara variables para almacenar tu nombre y edad. Combina esas variables en 
// un solo mensaje usando plantillas de cadena (template literals) e imprímelo en 
// la consola. 

let nombrePersona: string = 'Celeste';
let edadPersona: number = 27;

console.log(`Hola, mi nombre es ${nombrePersona} y tengo ${edadPersona} años.`);

// Ejercicio 4: Parámetros opcionales simulados 
// Declara dos variables, una para almacenar un nombre y otra para almacenar una 
// edad. Si la edad no se asigna, debes imprimir un mensaje que diga "Edad no 
// proporcionada". Si se asigna la edad, imprímela junto al nombre. 

let nombreUser: string = 'Amanda';
let edadUser: number | undefined;

if (edadUser === undefined) {
    console.log('Edad no proporcionada.');
} else {
    console.log(`${nombreUser} tiene ${edadUser} años.`);
}

// Ejercicio 5: Datos nulos y diferenciados 
// Declara una variable de tipo string | null. Asigna inicialmente un valor de cadena, 
// y luego cambia su valor a null. Imprime ambos estados en la consola, explicando 
// el significado de null en TypeScript. 

let mensaje: string | null = 'Hola TypeScript';
console.log(mensaje);

mensaje = null;
console.log(mensaje);

// Ejercicio 6: Uso de unknown 
// Declara una variable de tipo unknown. Asigna diferentes tipos de valores a esta 
// variable, y utiliza el operador typeof para verificar el tipo antes de imprimir los 
// valores. 

let valor: unknown;

valor = 42;
if (typeof valor === 'number') {
    console.log('Es un número: ', valor);
}

valor = 'Texto secreto';
if (typeof valor === 'string') {
    console.log('Es un string: ', valor);
}

valor = true;
if (typeof valor === 'boolean') {
    console.log('Es un boolean: ', valor);
}

// Ejercicio 7: Tipos literales 
// Usa un tipo literal para declarar una variable que solo acepte uno de los valores: 
// "Lunes", "Martes", "Miércoles". Intenta asignar otros valores y observa el error en 
// TypeScript. 

let dia: 'Lunes' | 'Martes' | 'Miércoles';

dia = 'Martes';
// dia = 'Viernes'; // error de TS

// Ejercicio 8: Cálculo simple con datos primitivos 
// Declara dos variables numéricas, realiza una operación matemática simple con 
// ellas (como una suma), y guarda el resultado en una tercera variable. Imprime el 
// resultado. 

let numero1: number = 10;
let numero2: number = 35;

let resultado: number = numero1 + numero2;
console.log(resultado);

// Ejercicio 9: Comparaciones lógicas 
// Declara dos variables booleanas y realiza una comparación lógica (como AND, 
// OR). Imprime el resultado. 

let tieneTrabajo: boolean = false;
let esEstudianteActivo: boolean = true;

let resultadoLogico: boolean = tieneTrabajo && esEstudianteActivo;
console.log(resultadoLogico);

// Ejercicio 10: Uso de objetos 
// Declara un objeto en TypeScript con propiedades de tipo string, number y 
// boolean. Accede a estas propiedades e imprímelas en la consola.

let persona = {
    nombre: 'Celeste',
    edad: 27,
    esEstudiante: true
};

console.log(persona.nombre);
console.log(persona.edad);
console.log(persona.esEstudiante);