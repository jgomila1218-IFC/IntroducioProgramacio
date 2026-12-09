const prompt = require('prompt-sync')();
const NOM_EMPRESA = "NETLLEVANT";
let opc = 1
let producteAfegit = 0
let producteNum = 0
let producteActual = 0
let producteTotal = ''
let nom
let preu
do {
    console.log(`=== CAIXA · ${NOM_EMPRESA}===`);
    console.log("1. Afegir producte");
    console.log("2. veure el tiquet");
    console.log("3. Buidar el tiquet");
    console.log("0. Cobrar i sortir");
    opc = Number(prompt("Tria una opció: ", 1));

    switch (opc) {
        case 1:
            console.log("Cataleg")
            for (let codi = 1; codi <= 5; codi++) {
                
                switch (codi) {
                    case 1: nom = "Ratolí"; preu = 15; break;
                    case 2: nom = "Teclat"; preu = 25; break;
                    case 3: nom = "Auriculars"; preu = 40; break;
                    case 4: nom = "Cable HDMI"; preu = 8; break;
                    case 5: nom = "Memoria USB"; preu = 12; break;
                }
                console.log(`${codi}. ${nom} · ${preu} €`);
            }
            while ((producteAfegit < 1 || producteAfegit > 5) || (producteNum < 1)) {
                producteAfegit = Number(prompt("Codi del producte: "));
                producteNum = Number(prompt("qusnts: "));
                                switch (producteAfegit) {
                    case 1: nom = "Ratolí"; preu = 15; break;
                    case 2: nom = "Teclat"; preu = 25; break;
                    case 3: nom = "Auriculars"; preu = 40; break;
                    case 4: nom = "Cable HDMI"; preu = 8; break;
                    case 5: nom = "Memoria USB"; preu = 12; break;
                }
                if (producteAfegit < 1 || producteAfegit > 5) {
                    console.log("mostra Codi no vàlid.")
                }
                if (producteNum < 1) {
                    console.log("La quantitat ha de ser 1 o més.")
                }
                producteActual = (`Afegit: ${producteNum} ${nom} = ${preu * producteNum} €`)
                console.log(producteActual)
                producteTotal = producteTotal + producteActual
            }

            break;
        case 2:
            break;
        case 3:
            break;
        default:
            console.log("Opcio no valida")
    }

} while (opc != 0);
console.log(producteTotal)
