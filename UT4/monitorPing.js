const prompt = require('prompt-sync')();
const NOMEMPRESA = "NETLLEVANT"
const MES_MIN = 3
const MES_MAX = 10
let m = 0
let numMesura = 0
let pingMesura = -1
let perdut = 0
let perdutSeguit = 0
let barra = ''
let vegades
let numRebut = 0
let minRebut = 1000000000000000
let maxRebut = 0
let mitja = 0
let aturat = 0
let sumPing = 0
let condicio
do {
    console.log(`=== MONITOR DE CONEXIÓ ${NOMEMPRESA} ===`);
    numMesura = Number(prompt(`Indica el nombre de mesures (${MES_MIN} - ${MES_MAX}): `));
    if (numMesura >= MES_MIN && numMesura <= MES_MAX) {
        m = 1;
    } else {
        console.log(`Has d'indicar un nombre entre ${MES_MIN} i ${MES_MAX}`);
    }
} while (m == 0);
console.log();

for (let i = 1; i <= numMesura;) {
    pingMesura = -1
    barra = ''
    let mesuraActual = i
    if (perdutSeguit === 3) {
        aturat = 1
        break;
    }
    while (pingMesura < 0) {
        pingMesura = Number(prompt(`Ping de la mesura ${i} (ms, 0 = perdut): `, 0));
        if (perdutSeguit === 3) {
            break;
        }
        if (pingMesura === 0) {
            console.log(`Mesura ${mesuraActual}: PERDUT`);
            perdut++
            perdutSeguit++
            i++
            continue;
        } else {
            perdutSeguit = 0
        }
        if (pingMesura > 0) {
            numRebut++
            i++
        }
    }
    if ((pingMesura < minRebut) && (pingMesura != 0)) {
        minRebut = pingMesura
    }
    if (pingMesura > maxRebut) {
        maxRebut = pingMesura
    }
    if (pingMesura != 0) {
        vegades = (pingMesura / 10)
        for (let b = 1; b <= vegades; b++) {

            barra = (barra + "#")
        }
        console.log(`Mesura ${mesuraActual}: ${barra} ${pingMesura} ms <-- ${pingMesura} ms ${vegades} vegades 10 ms`)
    }
    sumPing = sumPing + pingMesura

}

let percentatgePerdut = (perdut / numMesura) * 100
mitja = (sumPing / numRebut)

if (aturat === 1) {
    condicio = "SENSE CONDEXIÓ"
} else if (percentatgePerdut > 20){
    condicio = "INESTABLE"
} else if (mitja < 50){
  condicio = "BONA"
} else if (mitja <= 150){
  condicio = "ACCEPTABLE"
} else if (mitja > 150){
  condicio = "DOLENTA"
}
if (aturat === 1) {
    console.log("Prova aturada: 3 paquets perduts seguits.");
}

console.log("=== RESULTATS ===");
console.log(`Paquets enviats: ${numMesura}`);
console.log(`Paquets rebuts: ${numRebut}`);
console.log(`Paquest perduts: ${perdut} ${percentatgePerdut}%`);
console.log(`Ping minim: ${minRebut}`);
console.log(`Ping maxim: ${maxRebut}`);
console.log(`Ping mitjà: ${mitja}`);
console.log(`Qualitat: ${condicio}`);