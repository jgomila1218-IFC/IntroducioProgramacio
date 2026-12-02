const prompt = require('prompt-sync')();
let num = Number(prompt("Diguem un nombre positiu: ", 5));
let i = 1;
let suma = 0;
while (i <= num) {
    suma += i; // suma = suma + i
    i++;
}
console.log(`La suma dels numeros de l'1 al ${num} es ${suma}`);