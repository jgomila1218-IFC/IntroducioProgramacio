const prompt = require('prompt-sync')();
let numNotes = 0
let totalNotes = 0
let i = 0

while (i != -1) {
    let num = Number(prompt("Introdueix un nombre: "));
    if (num === -1) {
        i = -1;
    } else if (num == '' ) { 
        console.log("No s'ha introduit cap nota");
    } else {
        numNotes ++
        totalNotes += num    
    }
}
console.log(`totalNotes Total: ${totalNotes}`)
console.log(`Nombre de notes: ${numNotes}`)

console.log(`Mitjana: ${totalNotes / numNotes}`)
