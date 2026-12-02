const prompt = require('prompt-sync')();

let neg = 0
let pos = 0
let zer = 0
console.log();
for (let i = 1; i <= 10; i++) {
    let num = Number(prompt("Donem un nombre positiu: ", 0));
    if (num < 0) {
        neg++
    } else if (num > 0) {
        pos++
    } else if (num === 0) {
        zer++
    }
}
console.log(`Nombres negatius: ${neg}`)
console.log(`Nombres positius: ${pos}`)
console.log(`Zeros: ${zer}`)
