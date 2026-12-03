const prompt = require('prompt-sync')();
const NOMEMPRESA = "Net Llevant"
let i = 0
do {
    console.log();
    console.log(`========= ${NOMEMPRESA} =========`);
    console.log("1. Consultar ordinadors");
    console.log("2. Consultar periferics");
    console.log("3. Consultar serveis tecnics");
    console.log("0. Sortir");
    console.log();
    i = Number(prompt("Selecciona una opció: "));
    console.log()
    console.log()
    
    switch(i) { 
        case 1:
            console.log("Has seleccionat ordinadors");
            prompt("Pitja [ENTER] per continuar: ")
            break;

        case 2:
            console.log("Has seleccionat periferics");
            prompt("Pitja [ENTER] per continuar: ")
            break;
        case 3:
            console.log("Has seleccionat serveis tecnics");
            prompt("Pitja [ENTER] per continuar: ")
            break;
        case 0:
            break;
        default:
            console.log("Opció no valida");
            prompt("Pitja [ENTER] per continuar: ")
    }    
} while (i != 0)
    console.log(`Gracies per visitar ${NOMEMPRESA}!`);