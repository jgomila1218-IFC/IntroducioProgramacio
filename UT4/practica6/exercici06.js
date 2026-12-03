const prompt = require('prompt-sync')();
//Les dues maneres que se m'han ocos de fer l'escript i perque 
// despreshe vist que no podiem emplear brake
//16 i 100 estan inclosos?? Com no s'especifica asusmesc que no.

//let i = 0;
//do {
//    i = Number(prompt("Introdueix la teva edat: "));
//    if (i > 16 && i < 100) {
//        console.log("Edat introduida correctament!!");
//        break;
//    } else {
//        console.log("Edat incorrecta. Torna-ho a provar.");
//    }
//} while (i < 16 || i > 100);


let i = 0
do {
    i = Number(prompt("Introdueix la teva edat: "));
    if (i < 16 || i > 100) {
        console.log("Edat incorrecta. Torna-ho a provar.");
    } 
} while (i < 16 || i > 100)
    console.log("Edat registrada correctament")
