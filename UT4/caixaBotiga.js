const prompt = require('prompt-sync')();
const NOM_EMPRESA = "NETLLEVANT";
let opc = 1
let producteAfegit = 0
let producteNum = 0
let producteActual = 0
let nom
let preu = 0
let preuTotal = 0
let sumaArticles = 0
let descompte = 0
let importClient = 0
let importOriginal = 0
let Canvi = 0
do {
    console.log(`=== CAIXA · ${NOM_EMPRESA}===`);
    console.log("1. Afegir producte");
    console.log("2. veure el tiquet");
    console.log("3. Buidar el tiquet");
    console.log("0. Cobrar i sortir");
    opc = Number(prompt("Tria una opció: ", 1));

    switch (opc) {
        case 1:
            producteActual = 0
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
            while ((producteActual < 1 || producteActual > 5) || (producteNum < 1)) {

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
                preuTotal = preuTotal + (preu * producteNum)
                sumaArticles = sumaArticles + producteNum
            }

            break;
        case 2:
            console.log(`Tiquet: ${sumaArticles} · ${preuTotal}`)
            break;
        case 3:
            preuTotal = 0
            sumaArticles = 0
            break;
        case 0:
            break;
        default:
            console.log("Opcio no valida")
    }

} while (opc != 0);

if (preuTotal >= 100) {
    descompte = 10
} else if (preuTotal >= 50 && preuTotal < 100) {
    descompte = 5
}

if (sumaArticles === 0 && preuTotal === 0) {
    console.log("No hi ha cap producte al tiquet.")
} else {
    console.log("=== RESULTATS ===")
    console.log(`Articles: ${sumaArticles}`)
    console.log(`Import: ${preuTotal}`)
    console.log(`Descompte: ${descompte}`)
    console.log(`TOTAL A PAGAR: ${preuTotal - descompte}`)
    importClient = Number(prompt("Import lliurat per el client: "))
    while ((preuTotal - descompte) > importClient) {
        importOriginal = importClient
        console.log(`Import insuficient. falten ${(preuTotal - descompte) - importClient} €`)
        importClient = Number(prompt("Import lliurat per el client: "))

        console.log(`Canvi: ${importOriginal - importClient}`)
    }
    console.log("gracies per la compra!")
}