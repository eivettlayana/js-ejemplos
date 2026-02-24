//let: Define variables con alcance de bloque y valor reasignable.
//const: Define constantes de solo lectura con alcance de bloque.
//var : ya no se usa

//let le dice al interprete que esto es una variable
let nombre = "mi nombre"



let saludo = "hola"

// esto es una varieble constante no cambia 
const pi = 3.141516


//este console.log manda al navegador lo que le pasemos
console.log(nombre)


//tipos de datos
//esto es texto
let texto = "esto es un string";

//tipo de dato number
let numeros = 1237891378019;


//tipo de dato booleano 
//representa si es verdadero o falso
let verdadero = true;
let falso = false;

let esMayor = true;

//concatenacion 

let nombre1 = "cristian";
let nombre2= "andres";
let edad = 20;

console.log("hola me llamo " + nombre1 + " " +  " " + nombre2 + " " + " y tengo " + " " + edad + " " + " anios");


//operadores matematicos
let a = 1
let b = 2

//suma
console.log(pi + b);
//resta
console.log(a - b);
//multiplicacion
console.log(nombre1 * b);
//division
console.log(a / b);
//modulo
console.log(a % b);



let pepito = document.getElementById("h1");



pepito.addEventListener("mouseover", function(){
    pepito.style.color = "green"
});
 
let boton = document.getElementById("boton");
let botonsubiendo = document.getElementById("botonsubiendo");

boton.addEventListener("click", function()(
    document.getElementById("seccion2").scrollIntoView({
        behavior: "smooth"
    })
))
botonsubiendo.addEventListener("click", function(){
    document.getElementById("seccion1").scrollIntoView({
        behavior: "smooth"
    })
})