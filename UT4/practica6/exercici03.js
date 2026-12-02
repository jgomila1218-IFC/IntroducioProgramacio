const prompt = require('prompt-sync')();
let num = Number(prompt("Donem un nombre positiu: "));
console.log();
for (let i = 1; i <= 10; i++) {
    console.log(`${num} * ${i} = ${num * i}`);
}