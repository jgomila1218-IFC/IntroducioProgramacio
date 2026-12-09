const prompt = require('prompt-sync')();
let i = Number(prompt("Introdueix un nombre: "));
for (; i >= 0; i--) {
    console.log(i);
}
console.log("La classe comença ara!!!")