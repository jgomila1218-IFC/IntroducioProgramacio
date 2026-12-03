const prompt = require('prompt-sync')();
let numNotes = 0
let totalNotes = 0
let i = 0
let num
while (i != -1) {
    num = Number(prompt("Introdueix una nota (-1 per sortir): "));
    if (num === -1) {
        i = -1;
    } else if (num == '' ) { 
        console.log("No s'ha introduit cap nota");
        i = -1
    } else {
        numNotes ++
        totalNotes += num    
    }
}
if (num == '') {
    console.log();
} else {
    console.log(`totalNotes Total: ${totalNotes}`)
    console.log(`Nombre de notes: ${numNotes}`)
    console.log(`Mitjana: ${totalNotes / numNotes}`)
}