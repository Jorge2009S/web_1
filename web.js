//practica1.js - Código JavaScript en archivo independiente 
alert ("La has cagado, algo has hecho mal")
//practica2.js - Escritura directa y formatos de saltos de línea document.write("Cabecera del <br> documento");
alert("Debes de iniciar sesión \n ¡Suscríbete!");
//practica3.js - Declaración de variables y tipos de datos 
var edad = 17 // Variable numérica (sin comillas) 
var saludo = "Jorge Hernández"; // Variable de texto / String (con comillas) 
var esEstudiante = true; // Variable booleana (true o false) 
document.write(saludo);
//practica4.js - Operaciones aritméticas y concatenación de cadenas 
var precioProducto = 10;
var cantidadComprada = 6;
var costeTotal = precioProducto * cantidadComprada;

var resumen ="<br>El coste total de su curso es: " + costeTotal + "€.";
document.write(resumen)
//practica5.js - Captura de datos del usuario mediante prompt
var nombreUsuario = prompt("Por favor, introduce tu nombre:");
var mensajeBienvenida = "<br>Bienvenido/a a nuestra web, "+ nombreUsuario;

document.write(mensajeBienvenida);
//practica7.js - Estructura condicional if/ else
var edadUsuario = parseInt(prompt("Dime tu edad:"));
if (edadUsuario>= 18){
    document.write("<br>Acceso concedido: Eres mayor de edad.");
} else{
    document.write("<br>Acceso restringido: Eres menor de edad.");
}
//practico9 - js - Definición  de función ejecutada por evento onlick function ejecutarMensaje()
{alert("¡Estupendo! El botón ha ejecutado la función correctamente");}
//practica10 - js - Lectura de campos de texto de formularios de HTML function escribe ()
{var textoIngresado = document.getElementsByName(`cuadro1`)[0].value;
    document.write("Has indicado que tu asignatura favorita es:" + textoIngresado);}